/**
 * Indicative refinancing model based on the usual Swiss lending rules:
 *  - Loan-to-value: up to 80% of the lending value for an owner-occupied home (often less for second homes,
 *    investment properties or owners living abroad).
 *  - The part above two thirds of the value (second-rank mortgage) is amortised within 15 years, at the latest by
 *    retirement age.
 *  - Affordability: imputed interest of 5% + 1% of the value for maintenance and running costs + amortisation must
 *    not exceed one third of the gross income taken into account by the lender.
 * Each lender applies its own criteria; this is a first indication, not a credit decision.
 */

export type RefinanceInput = {
  value: number;
  mortgage: number;
  currentRatePct: number;
  income: number; // gross yearly income taken into account (e.g. after retirement or relocation)
  maxLtvPct: number;
  newRatePct: number;
  requested: number; // equity the owner would like to release
};

export const IMPUTED_RATE = 0.05;
export const RUNNING_COSTS = 0.01;
export const MAX_BURDEN = 1 / 3;

function amortisation(m: number, value: number) {
  return Math.max(0, m - (2 / 3) * value) / 15;
}
function burden(m: number, value: number) {
  return m * IMPUTED_RATE + value * RUNNING_COSTS + amortisation(m, value);
}

export type RefinanceResult = {
  maxByLtv: number;
  maxByIncome: number;
  maxMortgage: number;
  limitedBy: "value" | "income";
  availableEquity: number; // maxMortgage - mortgage (>= 0)
  released: number;
  newMortgage: number;
  currentInterest: number;
  newInterest: number;
  newAmortisation: number;
  burdenPct: number; // theoretical burden / income
  affordable: boolean;
  ltvPct: number;
  equity: number;
};

export function computeRefinance(i: RefinanceInput): RefinanceResult {
  const V = Math.max(0, i.value);
  const maxByLtv = (V * Math.max(0, Math.min(90, i.maxLtvPct))) / 100;
  // largest M with burden(M) <= income / 3 (burden is increasing in M)
  const cap = Math.max(0, i.income) * MAX_BURDEN - V * RUNNING_COSTS;
  let maxByIncome = 0;
  if (cap > 0) {
    const m1 = cap / IMPUTED_RATE; // without amortisation
    if (m1 <= (2 / 3) * V) maxByIncome = m1;
    else maxByIncome = (cap + ((2 / 3) * V) / 15) / (IMPUTED_RATE + 1 / 15);
  }
  const maxMortgage = Math.min(maxByLtv, maxByIncome);
  const limitedBy = maxByIncome < maxByLtv ? "income" : "value";
  const availableEquity = Math.max(0, maxMortgage - Math.max(0, i.mortgage));
  const released = Math.min(Math.max(0, i.requested), availableEquity);
  const newMortgage = Math.max(0, i.mortgage) + released;
  const burdenPct = i.income > 0 ? (burden(newMortgage, V) / i.income) * 100 : 0;
  return {
    maxByLtv,
    maxByIncome,
    maxMortgage,
    limitedBy,
    availableEquity,
    released,
    newMortgage,
    currentInterest: (Math.max(0, i.mortgage) * i.currentRatePct) / 100,
    newInterest: (newMortgage * i.newRatePct) / 100,
    newAmortisation: amortisation(newMortgage, V),
    burdenPct,
    affordable: i.income > 0 && burdenPct <= 100 * MAX_BURDEN + 0.01,
    ltvPct: V > 0 ? (newMortgage / V) * 100 : 0,
    equity: V - newMortgage,
  };
}

export const REFINANCE_SOURCES = [
  { label: "Swiss Bankers Association – Mortgage market regulation (minimum requirements, amortisation)", url: "https://www.swissbanking.ch/en/topics/regulation-and-compliance/mortgage-market-regulation" },
  { label: "UBS – Affordability of a mortgage (5% imputed rate, 1% running costs, one third of income)", url: "https://www.ubs.com/ch/en/services/guide/mortgages-and-financing/articles/affordability.html" },
  { label: "FINMA – Mortgage risks (2025)", url: "https://www.finma.ch/en/news/2025/05/20250522-mm-hypothekarrisiken/" },
];

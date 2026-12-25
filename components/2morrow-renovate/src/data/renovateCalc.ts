/**
 * Indicative "renovation potential" model: what a renovation costs once contingency, subsidies and tax effects
 * are counted, and what it may bring back in value and rent.
 *
 * Swiss notes (2026):
 *  - Subsidies: the Buildings Programme (Programme Bâtiments / Das Gebäudeprogramm), run with the cantons,
 *    supports insulation of the envelope, heating replacement by renewable systems and energy assessments.
 *    Amounts and conditions vary by canton and must be requested BEFORE the works start.
 *  - Income tax: maintenance and energy-saving works are deductible, value-enhancing works are not.
 *    For an owner-occupied home, the abolition of the imputed rental value (vote of 28 September 2025) applies
 *    from 1 January 2029: maintenance deductions end and federal energy deductions end; cantons may keep
 *    energy deductions. For a rented property, maintenance stays deductible from the rental income.
 *  - Property gains tax: value-enhancing works (not deducted from income) are added to the purchase cost and
 *    reduce the taxable gain when the property is sold.
 *
 * Defaults are assumptions to adjust, not market data.
 */

export type AfterUse = "live" | "rent" | "sell";

export type RenovateInput = {
  value: number; // current estimated value
  necessaryWorks: number; // works the building needs (roof, heating, safety...)
  optionalWorks: number; // improvements by choice (kitchen, layout, finishes)
  contingencyPct: number; // fees, unforeseen costs
  subsidies: number; // expected subsidies (CHF)
  deductiblePct: number; // share of the works that is maintenance / energy (tax deductible)
  marginalTaxPct: number;
  upliftPct: number; // expected value increase after works (% of current value)
  afterUse: AfterUse;
  rentBefore: number; // monthly
  rentAfter: number; // monthly
  worksBefore2029: boolean; // owner-occupied deductions still available
};

export type RenovateResult = {
  works: number;
  contingency: number;
  total: number;
  subsidies: number;
  taxSaving: number;
  netCost: number;
  valueAfter: number;
  valueGain: number;
  balance: number; // valueGain - netCost
  valuePerFranc: number; // valueGain / netCost
  rentGainYear: number;
  paybackYears: number | null;
  rentYieldPct: number | null; // extra rent / net cost
  taxNote: string;
};

export function computeRenovate(i: RenovateInput): RenovateResult {
  const works = Math.max(0, i.necessaryWorks) + Math.max(0, i.optionalWorks);
  const contingency = (works * Math.max(0, i.contingencyPct)) / 100;
  const total = works + contingency;
  const subsidies = Math.min(Math.max(0, i.subsidies), total);
  const deductibleBase = Math.max(0, total - subsidies) * (Math.min(100, Math.max(0, i.deductiblePct)) / 100);

  let taxSaving = 0;
  let taxNote = "";
  if (i.afterUse === "rent") {
    taxSaving = (deductibleBase * Math.max(0, i.marginalTaxPct)) / 100;
    taxNote = "Maintenance and energy works are deducted from the rental income.";
  } else if (i.afterUse === "live") {
    if (i.worksBefore2029) {
      taxSaving = (deductibleBase * Math.max(0, i.marginalTaxPct)) / 100;
      taxNote = "Works paid before 2029: maintenance and energy costs are still deductible for an owner-occupied home.";
    } else {
      taxNote = "From 2029, maintenance costs of an owner-occupied home are no longer deductible; some cantons keep energy deductions.";
    }
  } else {
    taxNote = "If you sell, value-enhancing works reduce the taxable gain; the property gains tax effect is not included here.";
  }

  const netCost = Math.max(0, total - subsidies - taxSaving);
  const valueAfter = Math.max(0, i.value) * (1 + i.upliftPct / 100);
  const valueGain = valueAfter - Math.max(0, i.value);
  const balance = valueGain - netCost;
  const valuePerFranc = netCost > 0 ? valueGain / netCost : 0;

  const rentGainYear = i.afterUse === "rent" ? Math.max(0, i.rentAfter - i.rentBefore) * 12 : 0;
  const paybackYears = rentGainYear > 0 ? netCost / rentGainYear : null;
  const rentYieldPct = rentGainYear > 0 && netCost > 0 ? (rentGainYear / netCost) * 100 : null;

  return { works, contingency, total, subsidies, taxSaving, netCost, valueAfter, valueGain, balance, valuePerFranc, rentGainYear, paybackYears, rentYieldPct, taxNote };
}

export const RENOVATE_SOURCES = [
  { label: "Swiss Buildings Programme (Das Gebäudeprogramm / Programme Bâtiments) – subsidies by canton", url: "https://www.dasgebaeudeprogramm.ch/fr/" },
  { label: "Swiss Confederation – Buildings Programme results 2025", url: "https://www.admin.ch/fr/newnsb/qGTPQ1ZqqKag" },
  { label: "UBS – Abolition of the imputed rental value: impact on renovations (in force 1 January 2029)", url: "https://www.ubs.com/ch/fr/services/guide/mortgages-and-financing/articles/imputed-rental-value-abolition-impact-on-renovations.html" },
  { label: "CECB / GEAK – Cantonal energy certificate for buildings", url: "https://www.cecb.ch/" },
];

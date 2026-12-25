/**
 * Indicative "cost of keeping" model for a property kept in Switzerland while the owner's life evolves
 * (move abroad, second home, family use).
 *
 * Notes:
 *  - The owner remains liable to Swiss tax on the property (wealth tax, imputed rental value or rental income,
 *    communal property tax where it exists), also when living abroad (limited tax liability).
 *  - Abolition of the imputed rental value approved on 28 September 2025: once in force, mortgage interest on
 *    a second home used by the owner is no longer deductible and cantons may levy a special property tax on
 *    second homes. The entry into force is still to be set by the Federal Council.
 *  - Amortisation is not a cost: it converts cash into equity. It is shown separately as cash out.
 *
 * Defaults are assumptions to adjust, not market data.
 */

export type KeepInput = {
  value: number;
  mortgage: number;
  mortgageRatePct: number;
  amortisationPerYear: number;
  maintenancePct: number; // % of value per year
  insurancePerYear: number;
  chargesPerYear: number; // co-ownership charges, utilities, heating while vacant
  managementPerYear: number; // caretaker, checks, key holding
  taxesPerYear: number; // property-related taxes (estimate)
  incomePerYear: number; // contribution from family or occasional rental
  years: number; // horizon
  growthPct: number; // annual value change
  altReturnPct: number; // return on capital if released
};

export type KeepResult = {
  interest: number;
  maintenance: number;
  annualCost: number; // excl. amortisation, net of income
  monthlyCost: number;
  cashOutPerYear: number; // annualCost + amortisation
  equityToday: number;
  valueEnd: number;
  valueGain: number;
  costOverHorizon: number;
  opportunityCost: number; // what the equity could earn elsewhere
  balance: number; // valueGain - costOverHorizon - opportunityCost
  equityEnd: number;
};

export function computeKeep(i: KeepInput): KeepResult {
  const years = Math.max(1, Math.round(i.years));
  const interest = (Math.max(0, i.mortgage) * Math.max(0, i.mortgageRatePct)) / 100;
  const maintenance = (Math.max(0, i.value) * Math.max(0, i.maintenancePct)) / 100;
  const annualCost =
    interest + maintenance + Math.max(0, i.insurancePerYear) + Math.max(0, i.chargesPerYear) +
    Math.max(0, i.managementPerYear) + Math.max(0, i.taxesPerYear) - Math.max(0, i.incomePerYear);
  const equityToday = Math.max(0, i.value - i.mortgage);
  const valueEnd = i.value * Math.pow(1 + i.growthPct / 100, years);
  const valueGain = valueEnd - i.value;
  const costOverHorizon = annualCost * years;
  const opportunityCost = equityToday * (Math.pow(1 + Math.max(0, i.altReturnPct) / 100, years) - 1);
  const mortgageEnd = Math.max(0, i.mortgage - Math.max(0, i.amortisationPerYear) * years);
  return {
    interest,
    maintenance,
    annualCost,
    monthlyCost: annualCost / 12,
    cashOutPerYear: annualCost + Math.max(0, i.amortisationPerYear),
    equityToday,
    valueEnd,
    valueGain,
    costOverHorizon,
    opportunityCost,
    balance: valueGain - costOverHorizon - opportunityCost,
    equityEnd: valueEnd - mortgageEnd,
  };
}

export const KEEP_SOURCES = [
  {
    label: "Federal Department of Finance – Change of system for home ownership taxation (FAQ)",
    url: "https://www.efd.admin.ch/dam/fr/sd-web/gRoLnySZ7tx6/2025081-wohneigentumsbesteuerung-faq-fr.pdf",
  },
  { label: "Swiss Confederation – Cantonal property taxes on second homes", url: "https://www.admin.ch/en/cantonal-property-taxes-on-second-homes" },
];

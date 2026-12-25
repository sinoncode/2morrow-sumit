/**
 * Indicative rental income model for a property in Switzerland.
 *
 * Principles (Swiss federal & cantonal practice):
 *  - Rental income is taxable income (where the property is located, also for owners living abroad).
 *  - For a rented property, maintenance costs, management fees, insurance and mortgage interest are deductible.
 *    This remains the case after the abolition of the imputed rental value approved on 28 September 2025
 *    (interest deduction then limited to the share of wealth tied to rented property; date of entry into force
 *    still to be set by the Federal Council).
 *  - Short-term rental is restricted in several places (e.g. Geneva: whole dwelling max. 90 days a year;
 *    co-ownership rules, communal regulations and the lease, if you are a tenant, also apply).
 *
 * Defaults are assumptions to be adjusted, not market data.
 */

export type RentalType = "long" | "medium" | "short";

export type RentalProfile = {
  id: RentalType;
  label: string;
  description: string;
  occupancyPct: number; // share of the year the property is let
  managementPct: number; // of collected rent
  furnishingPerYear: number; // furniture wear, utilities, cleaning, platforms
};

export const RENTAL_PROFILES: RentalProfile[] = [
  {
    id: "long",
    label: "Long-term",
    description: "Unfurnished lease, usually for several years. Stable income, tenant law applies in full.",
    occupancyPct: 98,
    managementPct: 5,
    furnishingPerYear: 0,
  },
  {
    id: "medium",
    label: "Medium-term",
    description: "Furnished stays of a few months, for relocating professionals or families. More flexibility, more turnover.",
    occupancyPct: 85,
    managementPct: 10,
    furnishingPerYear: 6000,
  },
  {
    id: "short",
    label: "Short-term",
    description: "Holiday or business stays by the night, only where permitted. Highest potential, highest effort and regulatory limits.",
    occupancyPct: 50,
    managementPct: 20,
    furnishingPerYear: 9000,
  },
];

export type RentInput = {
  type: RentalType;
  value: number;
  monthlyRent: number; // long / medium
  nightlyRate: number; // short
  nightsPerYear: number; // short
  occupancyPct: number; // long / medium
  managementPct: number;
  furnishingPerYear: number;
  maintenancePerYear: number; // maintenance reserve + co-ownership charges paid by the owner
  insurancePerYear: number;
  mortgage: number;
  mortgageRatePct: number;
  taxRatePct: number; // marginal income tax rate (federal + cantonal + communal)
};

export type RentResult = {
  potential: number; // gross rent if let all year
  collected: number;
  vacancy: number;
  management: number;
  operating: number; // furnishing + maintenance + insurance
  interest: number;
  taxable: number;
  tax: number;
  netBeforeTax: number;
  netAfterTax: number;
  grossYield: number;
  netYield: number; // after costs and interest, before tax, on property value
};

export function computeRent(i: RentInput): RentResult {
  const potential = i.type === "short" ? i.nightlyRate * 365 : i.monthlyRent * 12;
  const collected =
    i.type === "short" ? i.nightlyRate * Math.min(365, Math.max(0, i.nightsPerYear)) : (potential * Math.min(100, Math.max(0, i.occupancyPct))) / 100;
  const vacancy = Math.max(0, potential - collected);
  const management = (collected * Math.max(0, i.managementPct)) / 100;
  const operating = Math.max(0, i.furnishingPerYear) + Math.max(0, i.maintenancePerYear) + Math.max(0, i.insurancePerYear);
  const interest = (Math.max(0, i.mortgage) * Math.max(0, i.mortgageRatePct)) / 100;
  const netBeforeTax = collected - management - operating - interest;
  const taxable = Math.max(0, netBeforeTax);
  const tax = (taxable * Math.max(0, i.taxRatePct)) / 100;
  const netAfterTax = netBeforeTax - tax;
  return {
    potential,
    collected,
    vacancy,
    management,
    operating,
    interest,
    taxable,
    tax,
    netBeforeTax,
    netAfterTax,
    grossYield: i.value > 0 ? collected / i.value : 0,
    netYield: i.value > 0 ? netBeforeTax / i.value : 0,
  };
}

export const RENT_SOURCES = [
  {
    label: "Federal Department of Finance – Change of system for home ownership taxation (FAQ)",
    url: "https://www.efd.admin.ch/dam/fr/sd-web/gRoLnySZ7tx6/2025081-wohneigentumsbesteuerung-faq-fr.pdf",
  },
  { label: "Canton of Geneva – Renting your home through a platform (Airbnb type)", url: "https://www.ge.ch/node/7974" },
];

/**
 * Swiss property gains tax (impôt sur les gains immobiliers / Grundstückgewinnsteuer)
 * – indicative model for privately held property.
 *
 * Sources (rules as published, see SOURCES below):
 *  - Federal Tax Administration (AFC/ESTV), "Brochures fiscales – Impôt sur les gains immobiliers",
 *    table 3 (rates, exemption thresholds, short-holding surcharges, long-holding reductions).
 *  - AFC/ESTV, "Imposition des gains immobiliers" (Dossier, February 2024).
 *  - Cantonal fact sheets (AFC "Charge fiscale" VS 09/2025, NE 02/2026) and cantonal pages (GE, VD).
 *
 * Only cantons whose tariff is self-contained (no annual multiplier) are modelled here.
 * For the other cantons the user enters an estimated rate ("other").
 *
 * IMPORTANT: illustrative only. Real assessments depend on exact dates (months, not years),
 * the deductible expenses accepted by the tax office, cantonal practice and annual changes.
 */

export type CantonId =
  | "GE" | "VD" | "VS" | "NE" | "FR" | "TI" | "ZH" | "AG" | "TG" | "SZ"
  | "GL" | "UR" | "NW" | "AR" | "AI" | "other";

type Bracket = [size: number, ratePct: number];

export type CantonRule = {
  id: CantonId;
  name: string;
  /** Short human description of the tariff, shown under the calculator. */
  summary: string;
  /** Owner-occupied years count double for the holding period. */
  occupancyCountsDouble?: boolean;
  /** Returns the tax (CHF) on a taxable gain, for a holding period in full years. */
  tax: (gain: number, years: number) => { tax: number; note: string };
};

/** Progressive tax on brackets; the last rate applies to everything above. */
function progressive(gain: number, brackets: Bracket[], topRate: number): number {
  let rest = gain;
  let tax = 0;
  for (const [size, rate] of brackets) {
    const part = Math.min(rest, size);
    tax += (part * rate) / 100;
    rest -= part;
    if (rest <= 0) return tax;
  }
  return tax + (rest * topRate) / 100;
}

const pct = (n: number) => `${Math.round(n * 10) / 10}%`;

/** Applies a surcharge (positive) or reduction (negative) in % of the base tax. */
function adjust(base: number, deltaPct: number) {
  return Math.max(0, base * (1 + deltaPct / 100));
}

function byYears(table: number[], years: number) {
  return table[Math.min(Math.max(0, Math.floor(years)), table.length - 1)];
}

/* ---------- Brackets shared by ZH and AI ---------- */
const ZH_BRACKETS: Bracket[] = [
  [4000, 10],
  [6000, 15],
  [8000, 20],
  [12000, 25],
  [20000, 30],
  [50000, 35],
];

export const CANTONS: CantonRule[] = [
  {
    id: "GE",
    name: "Geneva",
    summary:
      "Flat rate by holding period: 50% under 2 years, 40% (2–4), 30% (4–6), 20% (6–8), 15% (8–10), 10% (10–25), 2% from 25 years (since 1 January 2024).",
    tax: (gain, y) => {
      const rate = y < 2 ? 50 : y < 4 ? 40 : y < 6 ? 30 : y < 8 ? 20 : y < 10 ? 15 : y < 25 ? 10 : 2;
      return { tax: (gain * rate) / 100, note: `Rate ${rate}% for ${y} years of ownership.` };
    },
  },
  {
    id: "VD",
    name: "Vaud",
    occupancyCountsDouble: true,
    summary:
      "Flat rate falling from 30% (under 1 year) to 7% (24 years and more). Years you lived in the property yourself count double. Gains up to CHF 5,000 are not taxed.",
    tax: (gain, y) => {
      if (gain <= 5000) return { tax: 0, note: "Gain below the CHF 5,000 threshold." };
      // index = full years of ownership (0 = less than 1 year)
      const T = [30, 27, 24, 22, 20, 18, 17, 16, 15, 15, 14, 14, 13, 13, 12, 12, 11, 11, 10, 10, 9, 9, 8, 8, 7];
      const rate = byYears(T, y);
      return { tax: (gain * rate) / 100, note: `Rate ${rate}% for ${y} counted years.` };
    },
  },
  {
    id: "VS",
    name: "Valais",
    summary:
      "12% up to CHF 50,000, 18% up to CHF 100,000, 24% above. Higher rates in the first 5 years, then 4% less tax per year from the 6th year; 1% / 2% / 3% beyond 25 years.",
    tax: (gain, y) => {
      if (y > 25) {
        const t = progressive(gain, [[50000, 1], [50000, 2]], 3);
        return { tax: t, note: "Long-holding rates (1% / 2% / 3%) beyond 25 years." };
      }
      const base = progressive(gain, [[50000, 12], [50000, 18]], 24);
      const factor = y < 5 ? [1.6, 1.5, 1.3, 1.2, 1.1][Math.max(0, Math.floor(y))] : 1 - 0.04 * Math.max(0, y - 6);
      const t = base * factor;
      return {
        tax: t < 100 ? 0 : t,
        note:
          factor >= 1
            ? `Short-holding surcharge: +${pct((factor - 1) * 100)}.`
            : `Holding reduction: −${pct((1 - factor) * 100)}.`,
      };
    },
  },
  {
    id: "NE",
    name: "Neuchâtel",
    summary:
      "Progressive 10% to 40% (33% flat on the whole gain above CHF 135,000). Surcharge up to +60% under 4 years; reduction of 6% per year after 5 years, max 60%.",
    tax: (gain, y) => {
      const g = Math.floor(gain / 100) * 100;
      const base =
        g > 135000
          ? g * 0.33
          : progressive(g, [[5000, 10], [5000, 15], [20000, 20], [20000, 25], [25000, 30], [25000, 35]], 40);
      const delta = y < 1 ? 60 : y < 2 ? 45 : y < 3 ? 30 : y < 4 ? 15 : y > 5 ? -Math.min(60, 6 * (y - 5)) : 0;
      const t = adjust(base, delta);
      return { tax: t < 100 ? 0 : t, note: delta ? `Holding adjustment ${delta > 0 ? "+" : ""}${delta}%.` : "No holding adjustment." };
    },
  },
  {
    id: "FR",
    name: "Fribourg",
    summary:
      "Flat rate by holding period: 22% (up to 2 years), 20%, 18%, 16%, 14% (up to 10 years), 12% (up to 15 years), 10% beyond. Gains below CHF 6,000 are not taxed.",
    tax: (gain, y) => {
      if (gain < 6000) return { tax: 0, note: "Gain below the CHF 6,000 threshold." };
      const rate = y <= 2 ? 22 : y <= 4 ? 20 : y <= 6 ? 18 : y <= 8 ? 16 : y <= 10 ? 14 : y <= 15 ? 12 : 10;
      return { tax: (gain * rate) / 100, note: `Rate ${rate}% for ${y} years of ownership.` };
    },
  },
  {
    id: "TI",
    name: "Ticino",
    summary: "Flat rate falling from 31% (first year) to 6% (15–20 years), 5% (20–30 years) and 4% beyond 30 years.",
    tax: (gain, y) => {
      const T = [31, 30, 29, 28, 27, 26, 23, 20, 17, 14, 11, 10, 9, 8, 7];
      const rate = y < 15 ? byYears(T, y) : y < 20 ? 6 : y < 30 ? 5 : 4;
      return { tax: (gain * rate) / 100, note: `Rate ${rate}% for ${y} years of ownership.` };
    },
  },
  {
    id: "ZH",
    name: "Zurich",
    summary:
      "Progressive 10% to 40%. Surcharge +50% under 1 year, +25% under 2 years. Reduction from 5 years (5%), +3% per year, max 50% after 20 years. Gains below CHF 5,000 are not taxed.",
    tax: (gain, y) => {
      if (gain < 5000) return { tax: 0, note: "Gain below the CHF 5,000 threshold." };
      const base = progressive(gain, ZH_BRACKETS, 40);
      const delta = y < 1 ? 50 : y < 2 ? 25 : y >= 5 ? -Math.min(50, 5 + 3 * (y - 5)) : 0;
      return { tax: adjust(base, delta), note: delta ? `Holding adjustment ${delta > 0 ? "+" : ""}${delta}%.` : "No holding adjustment." };
    },
  },
  {
    id: "AG",
    name: "Aargau",
    summary: "Flat rate falling from 40% (first year) by 2% a year to 22% (10th year), then 1% a year down to 5% from 25 years.",
    tax: (gain, y) => {
      const T = [40, 38, 36, 34, 32, 30, 28, 26, 24, 22, 20, 19, 18, 17, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5];
      const rate = byYears(T, y);
      return { tax: (gain * rate) / 100, note: `Rate ${rate}% for ${y} years of ownership.` };
    },
  },
  {
    id: "TG",
    name: "Thurgau",
    summary: "Flat 40%. Surcharge of 1% per month under 3 years; reduction of 4% per year from the 6th year, max 72%.",
    tax: (gain, y) => {
      const delta = y < 3 ? (3 - y) * 12 : y >= 6 ? -Math.min(72, 4 * (y - 5)) : 0;
      return { tax: adjust(gain * 0.4, delta), note: delta ? `Holding adjustment ${delta > 0 ? "+" : ""}${delta}%.` : "No holding adjustment." };
    },
  },
  {
    id: "SZ",
    name: "Schwyz",
    summary:
      "Progressive 8% to 30% after a CHF 2,000 deduction. Surcharge up to +40% under 4 years; reduction from 5 years (10%), +3% per year, max 70%.",
    tax: (gain, y) => {
      const g = Math.max(0, gain - 2000);
      const base = progressive(g, [[3000, 8], [5000, 12], [7000, 16], [10000, 20], [15000, 25]], 30);
      const delta = y < 1 ? 40 : y < 2 ? 30 : y < 3 ? 20 : y < 4 ? 10 : y >= 5 ? -Math.min(70, 10 + 3 * (y - 5)) : 0;
      return { tax: adjust(base, delta), note: delta ? `Holding adjustment ${delta > 0 ? "+" : ""}${delta}%.` : "No holding adjustment." };
    },
  },
  {
    id: "GL",
    name: "Glarus",
    summary:
      "Progressive 10% to 30%. Surcharge up to +30% under 4 years; reduction from 5% (5 years) to 35% (15 years), then +5% per year up to 85% (25 years) and 90% from 30 years.",
    tax: (gain, y) => {
      if (gain < 5000) return { tax: 0, note: "Gain below the CHF 5,000 threshold." };
      const base = progressive(gain, [[5000, 10], [5000, 15], [5000, 20], [5000, 25]], 30);
      let red = 0;
      if (y >= 30) red = 90;
      else if (y >= 25) red = 85;
      else if (y > 15) red = 35 + 5 * (y - 15);
      else if (y >= 5) red = 5 + 3 * (y - 5);
      const delta = y < 1 ? 30 : y < 2 ? 20 : y < 3 ? 15 : y < 4 ? 10 : -red;
      return { tax: adjust(base, delta), note: delta ? `Holding adjustment ${delta > 0 ? "+" : ""}${delta}%.` : "No holding adjustment." };
    },
  },
  {
    id: "UR",
    name: "Uri",
    summary: "Flat rate after a CHF 10,000 deduction: 31% (first year) falling 1% a year to 12% (20 years) and 11% beyond.",
    tax: (gain, y) => {
      const g = Math.max(0, gain - 10000);
      const rate = y >= 20 ? 11 : 31 - Math.floor(y);
      return { tax: (g * rate) / 100, note: `Rate ${rate}% after CHF 10,000 deduction.` };
    },
  },
  {
    id: "NW",
    name: "Nidwalden",
    summary: "Flat rate falling from 36% (first year) to 12% after 30 years.",
    tax: (gain, y) => {
      const T = [36, 33, 31, 29, 28, 27, 26, 25, 24, 23, 22, 21.5, 21, 20.5, 20, 19.5, 19, 18.5, 18, 17.5, 17, 16.5, 16, 15.5, 15, 14.5, 14, 13.5, 13, 12.5, 12];
      const rate = byYears(T, y);
      return { tax: (gain * rate) / 100, note: `Rate ${rate}% for ${y} years of ownership.` };
    },
  },
  {
    id: "AR",
    name: "Appenzell Ausserrhoden",
    summary: "Flat 30%. Surcharge up to +50% under 4 years; reduction of 2.5% per year from 10 years, max 50%. Gains below CHF 3,000 are not taxed.",
    tax: (gain, y) => {
      if (gain < 3000) return { tax: 0, note: "Gain below the CHF 3,000 threshold." };
      const delta = y < 1 ? 35 : y < 2 ? 20 : y < 3 ? 10 : y < 4 ? 5 : y >= 10 ? -Math.min(50, 2.5 * (y - 9)) : 0;
      return { tax: adjust(gain * 0.3, delta), note: delta ? `Holding adjustment ${delta > 0 ? "+" : ""}${delta}%.` : "No holding adjustment." };
    },
  },
  {
    id: "AI",
    name: "Appenzell Innerrhoden",
    summary: "Progressive 10% to 40%. Surcharge of 1% per month under 3 years; reduction from 5 years (5%), +3% per year, max 50%.",
    tax: (gain, y) => {
      if (gain < 4000) return { tax: 0, note: "Gain below the CHF 4,000 threshold." };
      const base = progressive(gain, ZH_BRACKETS, 40);
      const delta = y < 3 ? (3 - y) * 12 : y >= 5 ? -Math.min(50, 5 + 3 * (y - 5)) : 0;
      return { tax: adjust(base, delta), note: delta ? `Holding adjustment ${delta > 0 ? "+" : ""}${delta}%.` : "No holding adjustment." };
    },
  },
];

export const OTHER_CANTONS_NOTE =
  "Bern, Lucerne, Solothurn, St. Gallen, Basel, Graubünden, Schaffhausen, Zug, Obwalden and Jura apply annual cantonal and communal multipliers or special formulas. Select “Other canton” and enter an estimated rate; we will confirm the exact figure with a tax professional.";

export const SOURCES = [
  {
    label: "Federal Tax Administration – Imposition des gains immobiliers (2024)",
    url: "https://www.estv2.admin.ch/stp/ds/d-besteuerung-grundstueckgewinne-fr.pdf",
  },
  {
    label: "Federal Tax Administration – Brochure fiscale: impôt sur les gains immobiliers (table 3)",
    url: "https://www.estv.admin.ch/dam/fr/sd-web/O7sQ2cndcIlD/grundstueckgewinnsteuer-de-fr.pdf",
  },
  { label: "Canton of Geneva – Calculer le montant de l'impôt (IBGI)", url: "https://www.ge.ch/impot-benefices-gains-immobiliers/calculer-montant-impot" },
  { label: "Canton of Vaud – Transferts immobiliers", url: "https://www.vd.ch/etat-droit-finances/impots/impots-pour-les-individus/les-impots-les-differents-types-dimpots/transferts-immobiliers" },
  { label: "Federal Tax Administration – Charge fiscale Valais (2025)", url: "https://www.estv.admin.ch/dam/fr/sd-web/rIGnQxryGJ4a/vs-fr.pdf" },
  { label: "Federal Tax Administration – Charge fiscale Neuchâtel (2026)", url: "https://www.estv2.admin.ch/stp/kb/ne-fr.pdf" },
];

/* ======================================================================= */

export type CalcInput = {
  canton: CantonId;
  otherRatePct: number;
  value: number; // estimated selling price
  mortgage: number;
  purchasePrice: number;
  investments: number; // value-adding works + purchase costs
  years: number; // full years of ownership
  ownerOccupied: boolean;
  commissionPct: number; // agency commission incl. VAT
  otherFees: number; // notary, land registry, mortgage deed release, certificates
  prepaymentPenalty: number; // early repayment of a fixed-rate mortgage
  reinvestInSwissHome: boolean;
  reinvestAmount: number; // price of the replacement home in Switzerland
};

export type CalcResult = {
  commission: number;
  costs: number; // commission + fees + penalty
  gain: number; // taxable gain before deferral
  taxableGain: number; // after deferral (remploi)
  deferredGain: number;
  tax: number;
  effectiveRate: number; // tax / gain
  net: number;
  countedYears: number;
  note: string;
  negative: boolean;
};

export function computeCapital(i: CalcInput): CalcResult {
  const commission = Math.max(0, (i.value * i.commissionPct) / 100);
  const costs = commission + Math.max(0, i.otherFees) + Math.max(0, i.prepaymentPenalty);

  // Taxable gain: sale price – (purchase price + value-adding investments + selling costs).
  // The early-repayment penalty is generally NOT deductible from the gain.
  const gain = Math.max(0, i.value - i.purchasePrice - i.investments - commission - Math.max(0, i.otherFees));

  // Deferral (remploi / Ersatzbeschaffung) – only for a replacement owner-occupied home in Switzerland.
  // "Absorption" method: the part of the proceeds not reinvested is taxed first.
  let taxableGain = gain;
  if (i.ownerOccupied && i.reinvestInSwissHome && i.reinvestAmount > 0) {
    taxableGain = Math.min(gain, Math.max(0, i.value - i.reinvestAmount));
  }
  const deferredGain = gain - taxableGain;

  const rule = CANTONS.find((c) => c.id === i.canton);
  const countedYears = rule?.occupancyCountsDouble && i.ownerOccupied ? i.years * 2 : i.years;

  let tax = 0;
  let note = "";
  if (taxableGain > 0) {
    if (!rule || i.canton === "other") {
      tax = (taxableGain * Math.max(0, i.otherRatePct)) / 100;
      note = `Estimated rate of ${i.otherRatePct}% applied to the gain.`;
    } else {
      const r = rule.tax(taxableGain, countedYears);
      tax = r.tax;
      note = r.note;
    }
  } else {
    note = deferredGain > 0 ? "The whole gain is deferred thanks to the reinvestment." : "No taxable gain.";
  }

  const net = i.value - i.mortgage - costs - tax;
  return {
    commission,
    costs,
    gain,
    taxableGain,
    deferredGain,
    tax,
    effectiveRate: gain > 0 ? tax / gain : 0,
    net,
    countedYears,
    note,
    negative: net < 0,
  };
}

export { chf } from "./format";

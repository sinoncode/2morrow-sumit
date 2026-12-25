/** Swiss franc formatting shared by all calculators: CHF 1'234'567. */
export const chf = (n: number) => "CHF " + Math.round(n).toLocaleString("de-CH").replace(/[’,]/g, "'");

/**
 * Indicative "development potential" model: how much floor area the zoning may still allow on a plot,
 * how many units it could represent, what it could cost and what it could be worth.
 *
 * Swiss notes:
 *  - Building rights are set by the communal zoning plan and its regulations (land-use index such as the IBUS /
 *    floor area ratio, heights, distances, green space). Many cantons use the harmonised definitions of the
 *    intercantonal agreement (AIHC / IVHB). The index used here is a simplification.
 *  - A rezoning or an increase in building rights can trigger a tax on the added value (at least 20%,
 *    Federal Spatial Planning Act, art. 5). Existing rights are not concerned.
 *  - In communes with more than 20% second homes, new second homes are restricted (Second Homes Act).
 *  - Easements, mortgages, protected buildings, natural hazards and polluted sites can limit a project.
 *
 * Defaults are assumptions to adjust, not market data.
 */

export type DevelopExit = "sell" | "rent";

export type DevelopInput = {
  plotArea: number; // m2
  landUseIndex: number; // floor area allowed / plot area
  existingFloorArea: number; // m2 already built (gross)
  efficiencyPct: number; // net usable / gross
  avgUnitSize: number; // m2 net per unit
  buildCostPerM2: number; // CHF per m2 gross
  feesPct: number; // fees, permits, connection charges, financing
  exit: DevelopExit;
  salePricePerM2: number; // CHF per m2 net
  rentPerM2Year: number; // CHF per m2 net per year
};

export type DevelopResult = {
  allowedFloorArea: number;
  remainingFloorArea: number;
  netArea: number;
  units: number;
  buildCost: number;
  fees: number;
  totalCost: number;
  saleValue: number;
  margin: number;
  marginPct: number;
  rentYear: number;
  grossYieldPct: number;
  usedPct: number; // share of rights already used
};

export function computeDevelop(i: DevelopInput): DevelopResult {
  const allowedFloorArea = Math.max(0, i.plotArea) * Math.max(0, i.landUseIndex);
  const remainingFloorArea = Math.max(0, allowedFloorArea - Math.max(0, i.existingFloorArea));
  const netArea = (remainingFloorArea * Math.min(100, Math.max(0, i.efficiencyPct))) / 100;
  const units = i.avgUnitSize > 0 ? Math.floor(netArea / i.avgUnitSize) : 0;
  const buildCost = remainingFloorArea * Math.max(0, i.buildCostPerM2);
  const fees = (buildCost * Math.max(0, i.feesPct)) / 100;
  const totalCost = buildCost + fees;
  const saleValue = netArea * Math.max(0, i.salePricePerM2);
  const margin = saleValue - totalCost;
  const marginPct = totalCost > 0 ? (margin / totalCost) * 100 : 0;
  const rentYear = netArea * Math.max(0, i.rentPerM2Year);
  const grossYieldPct = totalCost > 0 ? (rentYear / totalCost) * 100 : 0;
  const usedPct = allowedFloorArea > 0 ? Math.min(100, (Math.max(0, i.existingFloorArea) / allowedFloorArea) * 100) : 100;
  return { allowedFloorArea, remainingFloorArea, netArea, units, buildCost, fees, totalCost, saleValue, margin, marginPct, rentYear, grossYieldPct, usedPct };
}

export const DEVELOP_SOURCES = [
  { label: "Federal Act on Spatial Planning (LAT / RPG), art. 5: compensation of added value", url: "https://www.fedlex.admin.ch/eli/cc/1979/1573_1573_1573/fr" },
  { label: "Federal Act on Second Homes (LRS / ZWG)", url: "https://www.fedlex.admin.ch/eli/cc/2016/16/fr" },
  { label: "Federal Office for Spatial Development (ARE) – Densification", url: "https://www.are.admin.ch/" },
];

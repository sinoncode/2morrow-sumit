"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MoneyField } from "@/components/options/MoneyField";
import { chf } from "@/data/format";
import { DEVELOP_SOURCES, computeDevelop, type DevelopExit, type DevelopInput } from "@/data/developDensifyCalc";

const DEFAULTS: DevelopInput = {
  plotArea: 1200,
  landUseIndex: 0.5,
  existingFloorArea: 260,
  efficiencyPct: 80,
  avgUnitSize: 100,
  buildCostPerM2: 4800,
  feesPct: 20,
  exit: "sell",
  salePricePerM2: 11000,
  rentPerM2Year: 320,
};

const EXITS: { id: DevelopExit; label: string }[] = [
  { id: "sell", label: "Sell the new space" },
  { id: "rent", label: "Rent the new space" },
];

const m2 = (n: number) => `${Math.round(n).toLocaleString("de-CH").replace(/’/g, "'")} m²`;

function Num({ id, label, value, onChange, step = 1, hint, unit }: { id: string; label: string; value: number; onChange: (n: number) => void; step?: number; hint?: string; unit?: string }) {
  return (
    <div className="cc-field">
      <label htmlFor={id}>
        {label}
        {unit ? ` (${unit})` : ""}
      </label>
      <input id={id} type="number" min={0} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
      {hint && <small>{hint}</small>}
    </div>
  );
}

export function DevelopDensifyCalculator() {
  const [v, setV] = useState<DevelopInput>(DEFAULTS);
  const set = <K extends keyof DevelopInput>(k: K, val: DevelopInput[K]) => setV((p) => ({ ...p, [k]: val }));
  const r = useMemo(() => computeDevelop(v), [v]);

  const parts = [
    { key: "used", label: "Floor area already built", amount: Math.min(v.existingFloorArea, r.allowedFloorArea), cls: "seg-mortgage" },
    { key: "left", label: "Floor area still available", amount: r.remainingFloorArea, cls: "seg-capital" },
  ];
  const total = r.allowedFloorArea || 1;

  return (
    <div className="cc cc-compact">
      <form className="cc-inputs" onSubmit={(e) => e.preventDefault()} aria-label="Indicative development potential calculator">
        <fieldset className="dd-exits">
          <legend>Your idea</legend>
          <div className="opt-segment" role="radiogroup" aria-label="Use of the new space">
            {EXITS.map((x) => (
              <button key={x.id} type="button" role="radio" aria-checked={v.exit === x.id} className={v.exit === x.id ? "on" : undefined} onClick={() => set("exit", x.id)}>
                {x.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Plot and building rights</legend>
          <Num id="dd-plot" label="Plot area" unit="m²" value={v.plotArea} onChange={(n) => set("plotArea", n)} />
          <Num id="dd-index" label="Land-use index" step={0.05} value={v.landUseIndex} onChange={(n) => set("landUseIndex", n)} hint="Floor area allowed per m² of land (e.g. IBUS). See your communal zoning rules." />
          <Num id="dd-exist" label="Floor area already built" unit="m²" value={v.existingFloorArea} onChange={(n) => set("existingFloorArea", n)} />
          <div className="cc-field">
            <label htmlFor="dd-eff">
              Usable share of floor area <output>{v.efficiencyPct}%</output>
            </label>
            <input id="dd-eff" type="range" min={60} max={95} value={v.efficiencyPct} onChange={(e) => set("efficiencyPct", Number(e.target.value))} />
            <small>Walls, stairs and technical rooms take part of the gross area.</small>
          </div>
          <Num id="dd-unit" label="Average size of a unit" unit="m²" value={v.avgUnitSize} onChange={(n) => set("avgUnitSize", n)} />
        </fieldset>

        <fieldset>
          <legend>Cost and value</legend>
          <MoneyField label="Construction cost per m² (CHF)" hint="Varies widely with the type of project and the region." value={v.buildCostPerM2} onChange={(n) => set("buildCostPerM2", n)} />
          <div className="cc-field">
            <label htmlFor="dd-fees">
              Fees, permits and financing <output>{v.feesPct}%</output>
            </label>
            <input id="dd-fees" type="range" min={5} max={35} value={v.feesPct} onChange={(e) => set("feesPct", Number(e.target.value))} />
          </div>
          {v.exit === "sell" ? (
            <MoneyField label="Sale price per m² (CHF)" value={v.salePricePerM2} onChange={(n) => set("salePricePerM2", n)} />
          ) : (
            <MoneyField label="Rent per m² per year (CHF)" value={v.rentPerM2Year} onChange={(n) => set("rentPerM2Year", n)} />
          )}
        </fieldset>
      </form>

      <aside className="cc-result" aria-live="polite">
        <p className="cc-result-label">Floor area that may still be available</p>
        <p className="cc-result-value">{m2(r.remainingFloorArea)}</p>
        <p className="calc-month">
          about <strong>{m2(r.netArea)}</strong> usable · up to <strong>{r.units}</strong> {r.units === 1 ? "unit" : "units"} of{" "}
          {v.avgUnitSize} m²
        </p>

        <div className="cc-bar" role="img" aria-label="Building rights used and available">
          {parts.map((p) => (p.amount > 0 ? <span key={p.key} className={p.cls} style={{ width: `${(p.amount / total) * 100}%` }} /> : null))}
        </div>
        <ul className="cc-legend">
          {parts.map((p) => (
            <li key={p.key}>
              <i className={p.cls} aria-hidden="true" />
              <span>{p.label}</span>
              <strong>{m2(p.amount)}</strong>
            </li>
          ))}
        </ul>

        <dl className="cc-details">
          <div>
            <dt>Floor area allowed in total</dt>
            <dd>{m2(r.allowedFloorArea)}</dd>
          </div>
          <div>
            <dt>Construction cost</dt>
            <dd>{chf(r.buildCost)}</dd>
          </div>
          <div>
            <dt>Fees, permits and financing</dt>
            <dd>{chf(r.fees)}</dd>
          </div>
          <div>
            <dt>Total project cost</dt>
            <dd>{chf(r.totalCost)}</dd>
          </div>
          {v.exit === "sell" ? (
            <>
              <div>
                <dt>Estimated sale value of the new space</dt>
                <dd>{chf(r.saleValue)}</dd>
              </div>
              <div className="dd-balance">
                <dt>Indicative margin before tax</dt>
                <dd className={r.margin < 0 ? "neg" : "pos"}>
                  {(r.margin >= 0 ? "+ " : "− ") + chf(Math.abs(r.margin))} · {r.marginPct.toFixed(0)}%
                </dd>
              </div>
            </>
          ) : (
            <>
              <div>
                <dt>Estimated rent per year</dt>
                <dd>{chf(r.rentYear)}</dd>
              </div>
              <div className="dd-balance">
                <dt>Gross yield on the project cost</dt>
                <dd className={r.grossYieldPct < 3 ? "neg" : "pos"}>{r.grossYieldPct.toFixed(1)}%</dd>
              </div>
            </>
          )}
        </dl>
        <p className="cc-rule">
          This is a theoretical potential. Heights, distances, protected buildings, access, easements and neighbours can
          reduce it, and a rezoning can trigger a tax on the added value.
        </p>

        <p className="cc-disclaimer">
          Illustrative review only. Final suitability depends on your property and the professional advice required.
        </p>
        <p className="calc-compare">
          Compare with the other paths: <Link href="/real-estate/sell#capital">sell</Link> ·{" "}
          <Link href="/real-estate/renovate#potential">renovate</Link>
        </p>
        <details className="cc-sources">
          <summary>How we calculate · sources</summary>
          <p>
            Floor area allowed = plot area × land-use index. Available = allowed − already built. Usable area = available ×
            usable share. Project cost = available × construction cost per m² + fees. Sale value = usable area × price per
            m²; rent = usable area × rent per m². Land value, demolition, property gains tax and VAT on sales are not
            included.
          </p>
          <ul>
            {DEVELOP_SOURCES.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </details>
      </aside>
    </div>
  );
}

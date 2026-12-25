"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MoneyField } from "@/components/options/MoneyField";
import { chf } from "@/data/format";
import { RENOVATE_SOURCES, computeRenovate, type AfterUse, type RenovateInput } from "@/data/renovateCalc";

const DEFAULTS: RenovateInput = {
  value: 1200000,
  necessaryWorks: 90000,
  optionalWorks: 60000,
  contingencyPct: 15,
  subsidies: 15000,
  deductiblePct: 60,
  marginalTaxPct: 30,
  upliftPct: 8,
  afterUse: "rent",
  rentBefore: 3600,
  rentAfter: 4200,
  worksBefore2029: true,
};

const USES: { id: AfterUse; label: string }[] = [
  { id: "live", label: "I live in it" },
  { id: "rent", label: "I rent it out" },
  { id: "sell", label: "I sell it" },
];

export function RenovateCalculator() {
  const [v, setV] = useState<RenovateInput>(DEFAULTS);
  const set = <K extends keyof RenovateInput>(k: K, val: RenovateInput[K]) => setV((p) => ({ ...p, [k]: val }));
  const r = useMemo(() => computeRenovate(v), [v]);

  const parts = [
    { key: "net", label: "Your net cost", amount: r.netCost, cls: "seg-mortgage" },
    { key: "sub", label: "Subsidies", amount: r.subsidies, cls: "seg-capital" },
    { key: "tax", label: "Tax saving (estimate)", amount: r.taxSaving, cls: "seg-costs" },
  ];
  const total = r.total || 1;

  return (
    <div className="cc cc-compact">
      <form className="cc-inputs" onSubmit={(e) => e.preventDefault()} aria-label="Indicative renovation potential calculator">
        <fieldset className="reno-uses">
          <legend>After the works</legend>
          <div className="opt-segment" role="radiogroup" aria-label="Use after the works">
            {USES.map((u) => (
              <button key={u.id} type="button" role="radio" aria-checked={v.afterUse === u.id} className={v.afterUse === u.id ? "on" : undefined} onClick={() => set("afterUse", u.id)}>
                {u.label}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend>Your property and the works</legend>
          <MoneyField label="Estimated value today (CHF)" value={v.value} onChange={(n) => set("value", n)} />
          <MoneyField label="Necessary works (CHF)" hint="Roof, heating, windows, safety: what the building needs." value={v.necessaryWorks} onChange={(n) => set("necessaryWorks", n)} />
          <MoneyField label="Optional improvements (CHF)" hint="Kitchen, bathrooms, layout, finishes: what you choose to add." value={v.optionalWorks} onChange={(n) => set("optionalWorks", n)} />
          <div className="cc-field">
            <label htmlFor="rv-cont">
              Fees and contingency <output>{v.contingencyPct}%</output>
            </label>
            <input id="rv-cont" type="range" min={0} max={30} value={v.contingencyPct} onChange={(e) => set("contingencyPct", Number(e.target.value))} />
            <small>Architect, permits and the unexpected. 10 to 20% is common.</small>
          </div>
        </fieldset>

        <fieldset>
          <legend>Support and tax</legend>
          <MoneyField label="Expected subsidies (CHF)" hint="Buildings Programme and cantonal support for energy works. Apply before work starts." value={v.subsidies} onChange={(n) => set("subsidies", n)} />
          <div className="cc-field">
            <label htmlFor="rv-ded">
              Share that is maintenance or energy <output>{v.deductiblePct}%</output>
            </label>
            <input id="rv-ded" type="range" min={0} max={100} step={5} value={v.deductiblePct} onChange={(e) => set("deductiblePct", Number(e.target.value))} />
            <small>This part is tax deductible. Pure upgrades and extensions are not.</small>
          </div>
          <div className="cc-field">
            <label htmlFor="rv-tax">
              Marginal income tax rate <output>{v.marginalTaxPct}%</output>
            </label>
            <input id="rv-tax" type="range" min={0} max={45} value={v.marginalTaxPct} onChange={(e) => set("marginalTaxPct", Number(e.target.value))} />
          </div>
          {v.afterUse === "live" && (
            <label className="cc-check">
              <input type="checkbox" checked={v.worksBefore2029} onChange={(e) => set("worksBefore2029", e.target.checked)} />
              <span>Works paid before 1 January 2029</span>
            </label>
          )}
        </fieldset>

        <fieldset>
          <legend>Expected effect</legend>
          <div className="cc-field">
            <label htmlFor="rv-up">
              Value increase after works <output>{v.upliftPct.toFixed(1)}%</output>
            </label>
            <input id="rv-up" type="range" min={0} max={25} step={0.5} value={v.upliftPct} onChange={(e) => set("upliftPct", Number(e.target.value))} />
            <small>To be confirmed by a valuation. Necessary works often protect value more than they add to it.</small>
          </div>
          {v.afterUse === "rent" && (
            <>
              <MoneyField label="Monthly rent today (CHF)" value={v.rentBefore} onChange={(n) => set("rentBefore", n)} />
              <MoneyField label="Monthly rent after works (CHF)" value={v.rentAfter} onChange={(n) => set("rentAfter", n)} />
            </>
          )}
        </fieldset>
      </form>

      <aside className="cc-result" aria-live="polite">
        <p className="cc-result-label">Estimated net cost of the renovation</p>
        <p className="cc-result-value">{chf(r.netCost)}</p>
        <p className="calc-month">
          on a total budget of <strong>{chf(r.total)}</strong> including fees and contingency
        </p>

        <div className="cc-bar" role="img" aria-label="How the budget is financed">
          {parts.map((p) => (p.amount > 0 ? <span key={p.key} className={p.cls} style={{ width: `${(p.amount / total) * 100}%` }} /> : null))}
        </div>
        <ul className="cc-legend">
          {parts.map((p) => (
            <li key={p.key}>
              <i className={p.cls} aria-hidden="true" />
              <span>{p.label}</span>
              <strong>{chf(p.amount)}</strong>
            </li>
          ))}
        </ul>

        <dl className="cc-details">
          <div>
            <dt>Works</dt>
            <dd>{chf(r.works)}</dd>
          </div>
          <div>
            <dt>Fees and contingency</dt>
            <dd>{chf(r.contingency)}</dd>
          </div>
          <div>
            <dt>Estimated value after works</dt>
            <dd>{chf(r.valueAfter)}</dd>
          </div>
          <div>
            <dt>Value created</dt>
            <dd>{chf(r.valueGain)}</dd>
          </div>
          {r.rentGainYear > 0 && (
            <>
              <div>
                <dt>Extra rent per year</dt>
                <dd>{chf(r.rentGainYear)}</dd>
              </div>
              <div>
                <dt>Return of the works through rent</dt>
                <dd>
                  {r.rentYieldPct!.toFixed(1)}% · paid back in {Math.round(r.paybackYears!)} years
                </dd>
              </div>
            </>
          )}
          <div className="reno-balance">
            <dt>Value created for each franc spent</dt>
            <dd className={r.balance < 0 ? "neg" : "pos"}>CHF {r.valuePerFranc.toFixed(2)}</dd>
          </div>
        </dl>
        <p className="cc-rule">{r.taxNote}</p>
        <p className="cc-rule">
          Below CHF 1.00, the works cost more than the value they add. They may still be worth doing for comfort, energy
          savings, rent or to protect the building.
        </p>

        <p className="cc-disclaimer">
          Illustrative review only. Final suitability depends on your property and the professional advice required.
        </p>
        <p className="calc-compare">
          Compare with the other paths: <Link href="/real-estate/sell#capital">sell</Link> ·{" "}
          <Link href="/real-estate/renting-out#income">renting out</Link> · <Link href="/real-estate/keep#cost">keep</Link>
        </p>
        <details className="cc-sources">
          <summary>How we calculate · sources</summary>
          <p>
            Total budget = works + fees and contingency. Net cost = total − subsidies − tax saving. Tax saving = deductible
            share of the budget after subsidies × marginal tax rate (rented property, or owner-occupied home for works paid
            before 2029). Value created = value today × expected increase. Energy savings on bills, financing costs and the
            property gains tax effect of value-enhancing works are not included.
          </p>
          <ul>
            {RENOVATE_SOURCES.map((s) => (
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

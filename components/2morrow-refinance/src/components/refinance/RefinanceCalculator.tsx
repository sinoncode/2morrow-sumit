"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MoneyField } from "@/components/options/MoneyField";
import { chf } from "@/data/format";
import { REFINANCE_SOURCES, computeRefinance, type RefinanceInput } from "@/data/refinanceCalc";

const DEFAULTS: RefinanceInput = {
  value: 1400000,
  mortgage: 600000,
  currentRatePct: 1.4,
  income: 200000,
  maxLtvPct: 80,
  newRatePct: 1.6,
  requested: 200000,
};

export function RefinanceCalculator() {
  const [v, setV] = useState<RefinanceInput>(DEFAULTS);
  const set = <K extends keyof RefinanceInput>(k: K, val: RefinanceInput[K]) => setV((p) => ({ ...p, [k]: val }));
  const r = useMemo(() => computeRefinance(v), [v]);

  const V = v.value || 1;
  const parts = [
    { key: "mort", label: "Current mortgage", amount: Math.min(v.mortgage, v.value), cls: "seg-mortgage" },
    { key: "rel", label: "Equity released", amount: r.released, cls: "seg-capital" },
    { key: "avail", label: "Still available", amount: Math.max(0, r.availableEquity - r.released), cls: "seg-costs" },
    { key: "eq", label: "Equity that stays in the property", amount: Math.max(0, v.value - Math.max(r.maxMortgage, v.mortgage)), cls: "seg-taxes" },
  ];

  return (
    <div className="cc cc-compact">
      <form className="cc-inputs" onSubmit={(e) => e.preventDefault()} aria-label="Indicative refinancing calculator">
        <fieldset>
          <legend>Your property and mortgage</legend>
          <MoneyField label="Indicative property value (CHF)" value={v.value} onChange={(n) => set("value", n)} />
          <MoneyField label="Current mortgage (CHF)" value={v.mortgage} onChange={(n) => set("mortgage", n)} />
          <div className="cc-field">
            <label htmlFor="rf-cur">Current interest rate (%)</label>
            <input id="rf-cur" type="number" step={0.05} min={0} value={v.currentRatePct} onChange={(e) => set("currentRatePct", Number(e.target.value))} />
          </div>
          <div className="cc-field">
            <label htmlFor="rf-new">Expected new rate (%)</label>
            <input id="rf-new" type="number" step={0.05} min={0} value={v.newRatePct} onChange={(e) => set("newRatePct", Number(e.target.value))} />
          </div>
        </fieldset>

        <fieldset>
          <legend>Your situation</legend>
          <MoneyField
            label="Gross yearly income (CHF)"
            hint="The income the lender will consider: after retirement or a move, use the future income."
            value={v.income}
            onChange={(n) => set("income", n)}
          />
          <div className="cc-field">
            <label htmlFor="rf-ltv">
              Maximum loan-to-value <output>{v.maxLtvPct}%</output>
            </label>
            <input id="rf-ltv" type="range" min={40} max={80} step={5} value={v.maxLtvPct} onChange={(e) => set("maxLtvPct", Number(e.target.value))} />
            <small>Up to 80% for a home you live in. Often lower for second homes, rentals or owners living abroad.</small>
          </div>
          <MoneyField label="Amount you would like to release (CHF)" value={v.requested} onChange={(n) => set("requested", n)} />
        </fieldset>
      </form>

      <aside className="cc-result" aria-live="polite">
        <p className="cc-result-label">Equity that could be released</p>
        <p className="cc-result-value">{chf(r.availableEquity)}</p>
        <p className="calc-month">
          maximum mortgage about <strong>{chf(r.maxMortgage)}</strong>, limited by {r.limitedBy === "income" ? "your income" : "the property value"}
        </p>

        <div className="cc-bar" role="img" aria-label="Split of the property value">
          {parts.map((p) => (p.amount > 0 ? <span key={p.key} className={p.cls} style={{ width: `${(p.amount / V) * 100}%` }} /> : null))}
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
            <dt>Your request</dt>
            <dd>{chf(r.released)}{r.released < v.requested ? " (capped)" : ""}</dd>
          </div>
          <div>
            <dt>New mortgage · loan-to-value</dt>
            <dd>
              {chf(r.newMortgage)} · {r.ltvPct.toFixed(0)}%
            </dd>
          </div>
          <div>
            <dt>Interest per year: today → after</dt>
            <dd>
              {chf(r.currentInterest)} → {chf(r.newInterest)}
            </dd>
          </div>
          <div>
            <dt>Amortisation required per year</dt>
            <dd>{chf(r.newAmortisation)}</dd>
          </div>
          <div className="rf-status">
            <dt>Affordability (lender test, max 33%)</dt>
            <dd className={r.affordable ? "pos" : "neg"}>{r.burdenPct.toFixed(1)}%</dd>
          </div>
        </dl>
        <p className="cc-rule">
          Lenders test affordability with an imputed rate of 5%, plus 1% of the value for running costs and the required
          amortisation. The total should not exceed a third of your gross income.
        </p>

        <p className="cc-disclaimer">
          Illustrative review only. Final suitability depends on your property and the professional advice required.
        </p>
        <p className="calc-compare">
          Compare with the other paths: <Link href="/real-estate/sell#capital">sell</Link> ·{" "}
          <Link href="/real-estate/keep#cost">keep</Link>
        </p>
        <details className="cc-sources">
          <summary>How we calculate · sources</summary>
          <p>
            Maximum mortgage = the lower of (value × loan-to-value) and the amount your income can carry under the
            affordability test. The part above two thirds of the value is amortised over 15 years. Each lender applies its
            own criteria, notably at retirement or for owners living abroad.
          </p>
          <ul>
            {REFINANCE_SOURCES.map((s) => (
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

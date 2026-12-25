"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MoneyField } from "@/components/options/MoneyField";
import { chf } from "@/data/format";
import { KEEP_SOURCES, computeKeep, type KeepInput } from "@/data/keepCalc";

const DEFAULTS: KeepInput = {
  value: 1200000,
  mortgage: 500000,
  mortgageRatePct: 1.6,
  amortisationPerYear: 0,
  maintenancePct: 1,
  insurancePerYear: 1500,
  chargesPerYear: 4000,
  managementPerYear: 2400,
  taxesPerYear: 4500,
  incomePerYear: 0,
  years: 10,
  growthPct: 1.5,
  altReturnPct: 2.5,
};

export function KeepCalculator() {
  const [v, setV] = useState<KeepInput>(DEFAULTS);
  const set = <K extends keyof KeepInput>(k: K, val: KeepInput[K]) => setV((p) => ({ ...p, [k]: val }));
  const r = useMemo(() => computeKeep(v), [v]);

  const parts = [
    { key: "interest", label: "Mortgage interest", amount: r.interest, cls: "seg-mortgage" },
    { key: "maint", label: "Maintenance reserve", amount: r.maintenance, cls: "seg-costs" },
    { key: "running", label: "Insurance, charges and supervision", amount: v.insurancePerYear + v.chargesPerYear + v.managementPerYear, cls: "seg-capital" },
    { key: "tax", label: "Property-related taxes", amount: v.taxesPerYear, cls: "seg-taxes" },
  ];
  const total = parts.reduce((s, p) => s + Math.max(0, p.amount), 0) || 1;

  return (
    <div className="cc cc-compact">
      <form className="cc-inputs" onSubmit={(e) => e.preventDefault()} aria-label="Indicative cost of keeping calculator">
        <fieldset>
          <legend>Your property</legend>
          <MoneyField label="Estimated property value (CHF)" value={v.value} onChange={(n) => set("value", n)} />
          <MoneyField label="Outstanding mortgage (CHF)" value={v.mortgage} onChange={(n) => set("mortgage", n)} />
          <div className="cc-field">
            <label htmlFor="kc-rate">Mortgage interest rate (%)</label>
            <input id="kc-rate" type="number" step={0.05} min={0} value={v.mortgageRatePct} onChange={(e) => set("mortgageRatePct", Number(e.target.value))} />
          </div>
          <MoneyField
            label="Amortisation per year (CHF)"
            hint="Repayment builds equity: shown as cash out, not as a cost."
            value={v.amortisationPerYear}
            onChange={(n) => set("amortisationPerYear", n)}
          />
        </fieldset>

        <fieldset>
          <legend>Yearly costs of keeping</legend>
          <div className="cc-field">
            <label htmlFor="kc-maint">
              Maintenance reserve <output>{v.maintenancePct.toFixed(1)}% of value</output>
            </label>
            <input id="kc-maint" type="range" min={0} max={3} step={0.1} value={v.maintenancePct} onChange={(e) => set("maintenancePct", Number(e.target.value))} />
            <small>About 1% a year is a common rule of thumb; more for older buildings.</small>
          </div>
          <MoneyField label="Insurance (CHF)" value={v.insurancePerYear} onChange={(n) => set("insurancePerYear", n)} />
          <MoneyField label="Charges, heating and utilities (CHF)" value={v.chargesPerYear} onChange={(n) => set("chargesPerYear", n)} />
          <MoneyField
            label="Supervision and management (CHF)"
            hint="Caretaker, regular checks, key holding while you are away."
            value={v.managementPerYear}
            onChange={(n) => set("managementPerYear", n)}
          />
          <MoneyField
            label="Property-related taxes (CHF)"
            hint="Wealth tax on the property, imputed rental value or second-home tax, communal property tax."
            value={v.taxesPerYear}
            onChange={(n) => set("taxesPerYear", n)}
          />
          <MoneyField
            label="Income from the property (CHF)"
            hint="Contribution from family members or occasional rental."
            value={v.incomePerYear}
            onChange={(n) => set("incomePerYear", n)}
          />
        </fieldset>

        <fieldset>
          <legend>Looking ahead</legend>
          <div className="cc-field">
            <label htmlFor="kc-years">
              Keeping for <output>{v.years} years</output>
            </label>
            <input id="kc-years" type="range" min={1} max={25} value={v.years} onChange={(e) => set("years", Number(e.target.value))} />
          </div>
          <div className="cc-field">
            <label htmlFor="kc-growth">
              Value change per year <output>{v.growthPct.toFixed(1)}%</output>
            </label>
            <input id="kc-growth" type="range" min={-2} max={5} step={0.1} value={v.growthPct} onChange={(e) => set("growthPct", Number(e.target.value))} />
          </div>
          <div className="cc-field">
            <label htmlFor="kc-alt">
              Return if the capital were released <output>{v.altReturnPct.toFixed(1)}%</output>
            </label>
            <input id="kc-alt" type="range" min={0} max={6} step={0.1} value={v.altReturnPct} onChange={(e) => set("altReturnPct", Number(e.target.value))} />
            <small>What your equity could earn if invested elsewhere. Set to 0 to ignore.</small>
          </div>
        </fieldset>
      </form>

      <aside className="cc-result" aria-live="polite">
        <p className="cc-result-label">Estimated cost of keeping</p>
        <p className="cc-result-value">
          {chf(r.annualCost)} <span className="calc-per">/ year</span>
        </p>
        <p className="calc-month">
          about <strong>{chf(r.monthlyCost)}</strong> per month
          {v.amortisationPerYear > 0 ? ` · ${chf(r.cashOutPerYear)} cash out per year with amortisation` : ""}
        </p>

        <div className="cc-bar" role="img" aria-label="Breakdown of the yearly cost">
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
            <dt>Capital tied up in the property today</dt>
            <dd>{chf(r.equityToday)}</dd>
          </div>
          <div>
            <dt>Costs over {v.years} years</dt>
            <dd>{chf(r.costOverHorizon)}</dd>
          </div>
          <div>
            <dt>Estimated value change over {v.years} years</dt>
            <dd>{chf(r.valueGain)}</dd>
          </div>
          {v.altReturnPct > 0 && (
            <div>
              <dt>What the capital could earn elsewhere</dt>
              <dd>{chf(r.opportunityCost)}</dd>
            </div>
          )}
          <div className="keep-balance">
            <dt>Balance of keeping over {v.years} years</dt>
            <dd className={r.balance < 0 ? "neg" : "pos"}>{(r.balance >= 0 ? "+ " : "− ") + chf(Math.abs(r.balance))}</dd>
          </div>
        </dl>
        <p className="cc-rule">
          A negative balance does not mean keeping is wrong: security, family use or a place to return to have a value of
          their own. It shows what that choice costs.
        </p>

        <p className="cc-disclaimer">
          Illustrative review only. Final suitability depends on your property and the professional advice required.
        </p>
        <p className="calc-compare">
          Compare with the other paths: <Link href="/real-estate/sell#capital">sell</Link> ·{" "}
          <Link href="/real-estate/renting-out#income">renting out</Link>
        </p>
        <details className="cc-sources">
          <summary>How we calculate · sources</summary>
          <p>
            Yearly cost = mortgage interest + maintenance reserve + insurance + charges + supervision + property-related
            taxes − income from the property. Balance = value change − costs over the period − return the released capital
            could have earned. Inflation, transaction costs and exchange rates are not included. Once the abolition of the
            imputed rental value applies (1 January 2029), interest on a second home you use yourself
            will no longer be deductible and some cantons may tax second homes separately.
          </p>
          <ul>
            {KEEP_SOURCES.map((s) => (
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

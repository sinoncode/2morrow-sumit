"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { MoneyField } from "@/components/options/MoneyField";
import { chf } from "@/data/format";
import { RENTAL_PROFILES, RENT_SOURCES, computeRent, type RentInput, type RentalType } from "@/data/rentingOutCalc";

const DEFAULTS: RentInput = {
  type: "long",
  value: 1200000,
  monthlyRent: 3600,
  nightlyRate: 260,
  nightsPerYear: 90,
  occupancyPct: 98,
  managementPct: 5,
  furnishingPerYear: 0,
  maintenancePerYear: 7000,
  insurancePerYear: 1200,
  mortgage: 500000,
  mortgageRatePct: 1.6,
  taxRatePct: 28,
};

export function RentingOutCalculator() {
  const [v, setV] = useState<RentInput>(DEFAULTS);
  const set = <K extends keyof RentInput>(k: K, val: RentInput[K]) => setV((p) => ({ ...p, [k]: val }));
  const r = useMemo(() => computeRent(v), [v]);

  function pickType(t: RentalType) {
    const p = RENTAL_PROFILES.find((x) => x.id === t)!;
    setV((prev) => ({
      ...prev,
      type: t,
      occupancyPct: p.occupancyPct,
      managementPct: p.managementPct,
      furnishingPerYear: p.furnishingPerYear,
      monthlyRent: t === "medium" && prev.type === "long" ? Math.round(prev.monthlyRent * 1.3) : prev.type === "medium" && t === "long" ? Math.round(prev.monthlyRent / 1.3) : prev.monthlyRent,
    }));
  }

  const parts = [
    { key: "net", label: "Net income after tax", amount: Math.max(0, r.netAfterTax), cls: "seg-capital" },
    { key: "interest", label: "Mortgage interest", amount: r.interest, cls: "seg-mortgage" },
    { key: "costs", label: "Management and running costs", amount: r.management + r.operating, cls: "seg-costs" },
    { key: "tax", label: "Income tax (estimate)", amount: r.tax, cls: "seg-taxes" },
    { key: "vacancy", label: v.type === "short" ? "Nights not booked" : "Vacancy", amount: r.vacancy, cls: "seg-vacancy" },
  ];
  const total = parts.reduce((s, p) => s + p.amount, 0) || 1;
  const profile = RENTAL_PROFILES.find((p) => p.id === v.type)!;

  return (
    <div className="cc cc-compact">
      <form className="cc-inputs" onSubmit={(e) => e.preventDefault()} aria-label="Indicative rental income calculator">
        <fieldset className="ro-types">
          <legend>Type of rental</legend>
          <div className="opt-segment" role="radiogroup" aria-label="Type of rental">
            {RENTAL_PROFILES.map((p) => (
              <button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={v.type === p.id}
                className={v.type === p.id ? "on" : undefined}
                onClick={() => pickType(p.id)}
              >
                {p.label}
              </button>
            ))}
          </div>
          <small className="cc-note">{profile.description}</small>
        </fieldset>

        <fieldset>
          <legend>Rental income</legend>
          <MoneyField label="Estimated property value (CHF)" value={v.value} onChange={(n) => set("value", n)} />
          {v.type === "short" ? (
            <>
              <MoneyField label="Average nightly rate (CHF)" value={v.nightlyRate} onChange={(n) => set("nightlyRate", n)} />
              <div className="cc-field">
                <label htmlFor="ro-nights">
                  Nights booked per year <output>{v.nightsPerYear}</output>
                </label>
                <input id="ro-nights" type="range" min={0} max={365} value={v.nightsPerYear} onChange={(e) => set("nightsPerYear", Number(e.target.value))} />
                <small>Some places cap short-term rental of a whole home (Geneva: 90 days a year). Check local rules first.</small>
              </div>
            </>
          ) : (
            <>
              <MoneyField label={`Monthly rent${v.type === "medium" ? ", furnished" : ""} (CHF)`} value={v.monthlyRent} onChange={(n) => set("monthlyRent", n)} />
              <div className="cc-field">
                <label htmlFor="ro-occ">
                  Occupancy over the year <output>{v.occupancyPct}%</output>
                </label>
                <input id="ro-occ" type="range" min={50} max={100} value={v.occupancyPct} onChange={(e) => set("occupancyPct", Number(e.target.value))} />
                <small>Allow for empty periods between tenants and for re-letting.</small>
              </div>
            </>
          )}
        </fieldset>

        <fieldset>
          <legend>Costs</legend>
          <div className="cc-field">
            <label htmlFor="ro-mgmt">
              Management fee <output>{v.managementPct}%</output>
            </label>
            <input id="ro-mgmt" type="range" min={0} max={30} value={v.managementPct} onChange={(e) => set("managementPct", Number(e.target.value))} />
            <small>Of the rent collected. Higher for furnished and short stays.</small>
          </div>
          <MoneyField
            label="Maintenance and owner charges per year (CHF)"
            hint="Upkeep reserve, co-ownership charges not passed on to tenants."
            value={v.maintenancePerYear}
            onChange={(n) => set("maintenancePerYear", n)}
          />
          <MoneyField label="Insurance per year (CHF)" value={v.insurancePerYear} onChange={(n) => set("insurancePerYear", n)} />
          {v.type !== "long" && (
            <MoneyField
              label="Furnishing, utilities and cleaning per year (CHF)"
              value={v.furnishingPerYear}
              onChange={(n) => set("furnishingPerYear", n)}
            />
          )}
        </fieldset>

        <fieldset>
          <legend>Mortgage and tax</legend>
          <MoneyField label="Outstanding mortgage (CHF)" value={v.mortgage} onChange={(n) => set("mortgage", n)} />
          <div className="cc-field">
            <label htmlFor="ro-rate">Mortgage interest rate (%)</label>
            <input id="ro-rate" type="number" step={0.05} min={0} value={v.mortgageRatePct} onChange={(e) => set("mortgageRatePct", Number(e.target.value))} />
          </div>
          <div className="cc-field">
            <label htmlFor="ro-tax">
              Marginal income tax rate <output>{v.taxRatePct}%</output>
            </label>
            <input id="ro-tax" type="range" min={0} max={45} value={v.taxRatePct} onChange={(e) => set("taxRatePct", Number(e.target.value))} />
            <small>Federal, cantonal and communal rate on your last franc of income. Rental income is taxed where the property is located, also if you live abroad.</small>
          </div>
        </fieldset>
      </form>

      <aside className="cc-result" aria-live="polite">
        <p className="cc-result-label">Estimated net rental income</p>
        <p className={`cc-result-value${r.netAfterTax < 0 ? " neg" : ""}`}>
          {chf(r.netAfterTax)} <span className="calc-per">/ year</span>
        </p>
        <p className="calc-month">
          about <strong>{chf(r.netAfterTax / 12)}</strong> per month after costs, interest and tax
        </p>

        <div className="cc-bar" role="img" aria-label="Breakdown of the potential rent">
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
            <dt>Rent collected per year</dt>
            <dd>{chf(r.collected)}</dd>
          </div>
          <div>
            <dt>Gross yield on property value</dt>
            <dd>{(r.grossYield * 100).toFixed(1)}%</dd>
          </div>
          <div>
            <dt>Net yield before tax</dt>
            <dd>{(r.netYield * 100).toFixed(1)}%</dd>
          </div>
          <div>
            <dt>Taxable rental income</dt>
            <dd>{chf(r.taxable)}</dd>
          </div>
        </dl>

        <p className="cc-disclaimer">
          Illustrative review only. Final suitability depends on your property and the professional advice required.
        </p>
        <p className="calc-compare">
          Would selling release more for your plans? <Link href="/real-estate/sell#capital">Compare with the sale calculator →</Link>
        </p>
        <details className="cc-sources">
          <summary>How we calculate · sources</summary>
          <p>
            Net income = rent collected − management − maintenance, charges, insurance and furnishing − mortgage interest −
            income tax on the result. In Switzerland, rental income is added to your taxable income; for a rented property
            these costs remain deductible, including after the abolition of the imputed rental value approved in September
            2025. Wealth tax and depreciation of furniture are not included.
          </p>
          <ul>
            {RENT_SOURCES.map((s) => (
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

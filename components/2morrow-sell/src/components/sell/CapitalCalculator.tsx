"use client";

import { useId, useMemo, useState } from "react";
import { MoneyField } from "@/components/options/MoneyField";
import {
  CANTONS,
  OTHER_CANTONS_NOTE,
  SOURCES,
  chf,
  computeCapital,
  type CalcInput,
  type CantonId,
} from "@/data/sellSwissTax";

const DEFAULTS: CalcInput = {
  canton: "VD",
  otherRatePct: 15,
  value: 1500000,
  mortgage: 500000,
  purchasePrice: 900000,
  investments: 80000,
  years: 12,
  ownerOccupied: true,
  commissionPct: 2.5,
  otherFees: 3000,
  prepaymentPenalty: 0,
  reinvestInSwissHome: false,
  reinvestAmount: 0,
};

export function CapitalCalculator({ compact = false }: { compact?: boolean }) {
  const [v, setV] = useState<CalcInput>(DEFAULTS);
  const [penaltyHelper, setPenaltyHelper] = useState({ contract: 1.8, market: 1.2, remaining: 3 });
  const set = <K extends keyof CalcInput>(k: K, val: CalcInput[K]) => setV((p) => ({ ...p, [k]: val }));
  const r = useMemo(() => computeCapital(v), [v]);
  const canton = CANTONS.find((c) => c.id === v.canton);
  const yearsId = useId();

  const parts = [
    { key: "capital", label: "Available capital", amount: Math.max(0, r.net), cls: "seg-capital" },
    { key: "mortgage", label: "Mortgage", amount: Math.min(v.mortgage, v.value), cls: "seg-mortgage" },
    { key: "costs", label: "Costs", amount: r.costs, cls: "seg-costs" },
    { key: "taxes", label: "Taxes", amount: r.tax, cls: "seg-taxes" },
  ];
  const total = parts.reduce((s, p) => s + p.amount, 0) || 1;

  const estimatedPenalty = Math.max(
    0,
    v.mortgage * ((penaltyHelper.contract - penaltyHelper.market) / 100) * penaltyHelper.remaining,
  );

  return (
    <div className={`cc${compact ? " cc-compact" : ""}`}>
      <form className="cc-inputs" onSubmit={(e) => e.preventDefault()} aria-label="Indicative capital release calculator">
        <fieldset>
          <legend>Your property</legend>
          <div className="cc-field">
            <label htmlFor="cc-canton">Canton</label>
            <select id="cc-canton" value={v.canton} onChange={(e) => set("canton", e.target.value as CantonId)}>
              {CANTONS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
              <option value="other">Other canton (enter a rate)</option>
            </select>
          </div>
          {v.canton === "other" && (
            <div className="cc-field">
              <label htmlFor="cc-other">Estimated property gains tax rate (%)</label>
              <input
                id="cc-other"
                type="number"
                min={0}
                max={60}
                step={0.5}
                value={v.otherRatePct}
                onChange={(e) => set("otherRatePct", Number(e.target.value))}
              />
              <small>{OTHER_CANTONS_NOTE}</small>
            </div>
          )}
          <MoneyField label="Estimated property value (CHF)" value={v.value} onChange={(n) => set("value", n)} />
          <MoneyField label="Original purchase price (CHF)" value={v.purchasePrice} onChange={(n) => set("purchasePrice", n)} />
          <MoneyField
            label="Value-adding investments and purchase costs (CHF)"
            hint="Renovations, extensions, notary and registry fees paid when you bought. Ordinary maintenance does not count."
            value={v.investments}
            onChange={(n) => set("investments", n)}
          />
          <div className="cc-field">
            <label htmlFor={yearsId}>
              Years of ownership <output>{v.years} {v.years === 1 ? "year" : "years"}</output>
            </label>
            <input
              id={yearsId}
              type="range"
              min={0}
              max={40}
              value={v.years}
              onChange={(e) => set("years", Number(e.target.value))}
            />
          </div>
          <label className="cc-check">
            <input type="checkbox" checked={v.ownerOccupied} onChange={(e) => set("ownerOccupied", e.target.checked)} />
            <span>This is my principal residence (I live in it)</span>
          </label>
        </fieldset>

        <fieldset>
          <legend>Mortgage</legend>
          <MoneyField label="Outstanding mortgage (CHF)" value={v.mortgage} onChange={(n) => set("mortgage", n)} />
          <MoneyField
            label="Early repayment penalty (CHF)"
            hint="Only if a fixed-rate mortgage ends after the sale. Use the estimate below or ask your bank."
            value={v.prepaymentPenalty}
            onChange={(n) => set("prepaymentPenalty", n)}
          />
          <details className="cc-helper">
            <summary>Estimate the penalty</summary>
            <div className="cc-helper-grid">
              <label>
                Fixed rate (%)
                <input
                  type="number"
                  step={0.05}
                  value={penaltyHelper.contract}
                  onChange={(e) => setPenaltyHelper((p) => ({ ...p, contract: Number(e.target.value) }))}
                />
              </label>
              <label>
                Today&apos;s rate (%)
                <input
                  type="number"
                  step={0.05}
                  value={penaltyHelper.market}
                  onChange={(e) => setPenaltyHelper((p) => ({ ...p, market: Number(e.target.value) }))}
                />
              </label>
              <label>
                Years remaining
                <input
                  type="number"
                  step={0.5}
                  min={0}
                  value={penaltyHelper.remaining}
                  onChange={(e) => setPenaltyHelper((p) => ({ ...p, remaining: Number(e.target.value) }))}
                />
              </label>
            </div>
            <p>
              Approximate penalty: <strong>{chf(estimatedPenalty)}</strong>{" "}
              <button type="button" className="btn btn-outline btn-sm" onClick={() => set("prepaymentPenalty", Math.round(estimatedPenalty))}>
                Use this amount
              </button>
            </p>
          </details>
        </fieldset>

        <fieldset>
          <legend>Selling and other transaction costs</legend>
          <div className="cc-field">
            <label htmlFor="cc-comm">
              Agency commission incl. VAT <output>{v.commissionPct.toFixed(1)}%</output>
            </label>
            <input
              id="cc-comm"
              type="range"
              min={0}
              max={5}
              step={0.1}
              value={v.commissionPct}
              onChange={(e) => set("commissionPct", Number(e.target.value))}
            />
            <small>Usually 2% to 3% of the selling price in Switzerland.</small>
          </div>
          <MoneyField
            label="Notary, land registry and other fees (CHF)"
            hint="Seller's share, mortgage deed release, certificates. Transfer duties are usually paid by the buyer."
            value={v.otherFees}
            onChange={(n) => set("otherFees", n)}
          />
        </fieldset>

        <fieldset>
          <legend>Your next step</legend>
          <label className="cc-check">
            <input
              type="checkbox"
              checked={v.reinvestInSwissHome}
              disabled={!v.ownerOccupied}
              onChange={(e) => set("reinvestInSwissHome", e.target.checked)}
            />
            <span>I will buy a new principal residence in Switzerland (tax deferral)</span>
          </label>
          {v.reinvestInSwissHome && v.ownerOccupied && (
            <MoneyField
              label="Price of the new home (CHF)"
              hint="Within the period set by your canton (usually about 2 years)."
              value={v.reinvestAmount}
              onChange={(n) => set("reinvestAmount", n)}
            />
          )}
          <small className="cc-note">
            Moving abroad or buying a second home does not allow a deferral: the gain is taxed at the time of sale.
          </small>
        </fieldset>
      </form>

      <a href="#cc-result" className="cc-mobile-sum" aria-hidden="true" tabIndex={-1}>
        <span>Estimated net capital</span>
        <strong>{chf(r.net)}</strong>
      </a>

      <aside className="cc-result" id="cc-result" aria-live="polite">
        <p className="cc-result-label">Estimated net capital released</p>
        <p className={`cc-result-value${r.negative ? " neg" : ""}`}>{chf(r.net)}</p>

        <div className="cc-bar" role="img" aria-label="Breakdown of the property value">
          {parts.map((p) =>
            p.amount > 0 ? (
              <span key={p.key} className={p.cls} style={{ width: `${(p.amount / total) * 100}%` }} />
            ) : null,
          )}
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
            <dt>Taxable property gain</dt>
            <dd>{chf(r.gain)}</dd>
          </div>
          {r.deferredGain > 0 && (
            <div>
              <dt>Gain deferred (reinvestment)</dt>
              <dd>{chf(r.deferredGain)}</dd>
            </div>
          )}
          <div>
            <dt>Property gains tax{canton ? ` · ${canton.name}` : ""}</dt>
            <dd>{chf(r.tax)}</dd>
          </div>
          <div>
            <dt>Effective rate on the gain</dt>
            <dd>{(r.effectiveRate * 100).toFixed(1)}%</dd>
          </div>
          {canton?.occupancyCountsDouble && v.ownerOccupied && (
            <div>
              <dt>Years counted (occupancy counts double)</dt>
              <dd>{r.countedYears}</dd>
            </div>
          )}
        </dl>
        <p className="cc-rule">{r.note}</p>
        {canton && <p className="cc-rule">{canton.summary}</p>}

        <p className="cc-disclaimer">
          This simulation is illustrative only. Actual net proceeds depend on your property, mortgage arrangements,
          applicable taxation and professional assessments.
        </p>
        <details className="cc-sources">
          <summary>How we calculate · sources</summary>
          <p>
            Net capital = property value − outstanding mortgage − selling costs − property gains tax. The gain is the
            selling price minus the purchase price, value-adding investments and selling costs. In Switzerland, the sale
            of a private home is not subject to federal tax; the canton (and commune) levy a property gains tax whose rate
            depends on the gain and on how long you have owned the property.
          </p>
          <ul>
            {SOURCES.map((s) => (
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

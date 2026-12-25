"use client";

import { useMemo, useState } from "react";
import { PLANS, SERVICES } from "@/data/digitalOffer";

const fmt = (n: number) => "CHF " + Math.round(n).toLocaleString("de-CH").replace(/,/g, "'");

/** Agency budget estimator: one plan + services ordered in a typical month. */
export function DigitalEstimator() {
  const [plan, setPlan] = useState<(typeof PLANS)[number]["id"]>("professional");
  const [qty, setQty] = useState<Record<string, number>>({ brochure: 2, photo: 20, translation: 1 });
  const planPrice = PLANS.find((p) => p.id === plan)!.price;
  const services = useMemo(() => SERVICES.reduce((s, x) => s + (qty[x.id] ?? 0) * x.price, 0), [qty]);
  const total = planPrice + services;
  const set = (id: string, v: number) => setQty((q) => ({ ...q, [id]: Math.max(0, Math.min(999, Number.isFinite(v) ? v : 0)) }));

  return (
    <div className="pl-est" data-motion>
      <div className="pl-est-form">
        <fieldset className="pl-plans">
          <legend>1. Choose a subscription</legend>
          {PLANS.map((p) => (
            <label key={p.id} className={plan === p.id ? "on" : undefined}>
              <input type="radio" name="plan" value={p.id} checked={plan === p.id} onChange={() => setPlan(p.id)} />
              <span className="pl-plan-name">{p.name}</span>
              <span className="pl-plan-price">
                CHF {p.price}
                <small>/month</small>
              </span>
              <span className="pl-plan-for">{p.for}</span>
            </label>
          ))}
        </fieldset>
        <fieldset className="pl-services">
          <legend>2. Add the services of a typical month</legend>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.id} className={(qty[s.id] ?? 0) > 0 ? "on" : undefined}>
                <span>
                  <strong>{s.name}</strong>
                  <small>
                    CHF {s.price} · {s.unit}
                  </small>
                </span>
                <span className="pl-qty">
                  <button type="button" aria-label={`Less ${s.name}`} onClick={() => set(s.id, (qty[s.id] ?? 0) - 1)}>
                    −
                  </button>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={0}
                    aria-label={`Quantity of ${s.name}`}
                    value={qty[s.id] ?? 0}
                    onChange={(e) => set(s.id, parseInt(e.target.value, 10))}
                  />
                  <button type="button" aria-label={`More ${s.name}`} onClick={() => set(s.id, (qty[s.id] ?? 0) + 1)}>
                    +
                  </button>
                </span>
              </li>
            ))}
          </ul>
        </fieldset>
      </div>
      <aside className="pl-est-out" aria-live="polite">
        <p className="eyebrow">Your indicative monthly budget</p>
        <p className="pl-est-total">{fmt(total)}</p>
        <dl>
          <div>
            <dt>Subscription</dt>
            <dd>{fmt(planPrice)}</dd>
          </div>
          <div>
            <dt>Services</dt>
            <dd>{fmt(services)}</dd>
          </div>
          <div>
            <dt>Per year</dt>
            <dd>{fmt(total * 12)}</dd>
          </div>
        </dl>
        <div className="pl-est-bar" aria-hidden="true">
          <span style={{ width: `${(planPrice / Math.max(total, 1)) * 100}%` }} />
        </div>
        <p className="pl-est-note">
          Proposed prices in CHF, excluding VAT, to be confirmed by scope and quote. Advertising media are not included.
          Services already included in your plan quota are never invoiced twice.
        </p>
        <a href="#contact" className="btn btn-solid btn-lg">
          Request a demo
        </a>
      </aside>
    </div>
  );
}

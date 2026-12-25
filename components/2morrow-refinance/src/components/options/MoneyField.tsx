"use client";

import { useId } from "react";

export const fmt = (n: number) => (Number.isFinite(n) ? Math.round(n).toLocaleString("de-CH").replace(/[’,]/g, "'") : "");
export const parse = (s: string) => {
  const n = Number(s.replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

export function MoneyField({
  label,
  hint,
  value,
  onChange,
}: {
  label: string;
  hint?: string;
  value: number;
  onChange: (n: number) => void;
}) {
  const id = useId();
  return (
    <div className="cc-field">
      <label htmlFor={id}>{label}</label>
      <div className="cc-money">
        <span aria-hidden="true">CHF</span>
        <input id={id} inputMode="numeric" value={fmt(value)} onChange={(e) => onChange(parse(e.target.value))} />
      </div>
      {hint && <small>{hint}</small>}
    </div>
  );
}


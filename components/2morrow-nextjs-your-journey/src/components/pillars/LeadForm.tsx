"use client";

import { useState } from "react";
import Link from "next/link";

/**
 * Generic qualification form for the pillar pages (clients, agencies, Angel candidates).
 * Set PREVIEW_MODE to false once it is connected to the CRM (see README).
 */
export const PREVIEW_MODE = true;

export type LeadField = { name: string; label: string; type?: "text" | "email" | "tel" | "number" | "url"; required?: boolean; span?: boolean; placeholder?: string };

export type LeadFormProps = {
  crm: { leadCategory: string; leadSource: string; pillar: string };
  aboutLegend?: string;
  extraLegend?: string;
  extraFields?: LeadField[];
  profileLabel?: string;
  profiles?: string[];
  chipsLegend?: string;
  chipsQuestion?: string;
  chips: string[];
  messageLabel?: string;
  submitLabel: string;
  confirmTitle: string;
  confirmText: string;
};

type Data = Record<string, string | string[] | boolean>;

export function LeadForm({
  crm,
  aboutLegend = "Tell us about yourself",
  extraLegend,
  extraFields = [],
  profileLabel = "You are",
  profiles,
  chipsLegend = "Your project",
  chipsQuestion = "What would you like to discuss?",
  chips,
  messageLabel = "Additional information",
  submitLabel,
  confirmTitle,
  confirmText,
}: LeadFormProps) {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [picked, setPicked] = useState<string[]>([]);
  const [previewData, setPreviewData] = useState<Data | null>(null);

  function collect(form: HTMLFormElement): Data {
    const fd = new FormData(form);
    const data: Data = {};
    fd.forEach((val, key) => {
      if (key !== "interests") data[key] = String(val);
    });
    data.interests = picked;
    data.consent = fd.get("consent") === "on";
    Object.assign(data, crm);
    return data;
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = collect(form);
    if (!PREVIEW_MODE) {
      setCopyError("This request form is not connected yet. Your information has not been sent.");
      return;
    }
    setPreviewData(data);
    setSent(true);
  }

  async function copyData(data: Data) {
    setCopyError("");
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopyError("Copying is unavailable in this browser. Your information has not been sent.");
    }
  }

  async function copy(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (form) await copyData(collect(form));
  }

  if (sent) {
    return (
      <div className="cf-done" role="status">
        <p className="eyebrow">{PREVIEW_MODE ? "Preview submission" : "Request received"}</p>
        <h3>{PREVIEW_MODE ? "Your request preview is ready." : confirmTitle}</h3>
        <p>{PREVIEW_MODE ? "This interactive preview does not send or save your request." : confirmText}</p>
        {PREVIEW_MODE && (
          <>
            <p className="cf-preview">Your details remain in this browser session. Copy the request below if you want to share it manually.</p>
            <button type="button" className="btn btn-outline btn-md" onClick={() => previewData && copyData(previewData)} disabled={!previewData}>
              {copied ? "Request data copied" : "Copy request data"}
            </button>
          </>
        )}
        {copyError && <p className="cf-preview" role="alert">{copyError}</p>}
        <button type="button" className="btn btn-outline btn-md" onClick={() => setSent(false)}>
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form className="cf" onSubmit={onSubmit}>
      <fieldset>
        <legend>{aboutLegend}</legend>
        <div className="cf-grid">
          <label>
            First name *
            <input name="firstName" required autoComplete="given-name" />
          </label>
          <label>
            Last name *
            <input name="lastName" required autoComplete="family-name" />
          </label>
          <label>
            Email *
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label>
            Telephone
            <input name="phone" type="tel" autoComplete="tel" />
          </label>
          {profiles && (
            <label className="cf-span">
              {profileLabel}
              <select name="profile" defaultValue="">
                <option value="" disabled>
                  Select…
                </option>
                {profiles.map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
          )}
        </div>
      </fieldset>

      {extraFields.length > 0 && (
        <fieldset>
          <legend>{extraLegend}</legend>
          <div className="cf-grid">
            {extraFields.map((f) => (
              <label key={f.name} className={f.span ? "cf-span" : undefined}>
                {f.label}
                {f.required ? " *" : ""}
                <input name={f.name} type={f.type ?? "text"} required={f.required} placeholder={f.placeholder} />
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset>
        <legend>{chipsLegend}</legend>
        <p className="cf-q">{chipsQuestion}</p>
        <div className="cf-chips">
          {chips.map((c) => {
            const on = picked.includes(c);
            return (
              <label key={c} className={`cf-chip${on ? " on" : ""}`}>
                <input type="checkbox" name="interests" value={c} checked={on} onChange={() => setPicked((p) => (on ? p.filter((x) => x !== c) : [...p, c]))} />
                {c}
              </label>
            );
          })}
        </div>
        <div className="cf-grid">
          <label className="cf-span">
            {messageLabel}
            <textarea name="message" rows={4} />
          </label>
        </div>
      </fieldset>

      <label className="cf-consent">
        <input type="checkbox" name="consent" required />
        <span>
          I agree to be contacted regarding my request and acknowledge the <Link href="/privacy">Privacy Policy</Link>.
        </span>
      </label>

      <div className="cf-actions">
        <button type="submit" className="btn btn-solid btn-lg">
          {submitLabel}
        </button>
        {PREVIEW_MODE && (
          <button type="button" className="btn btn-outline btn-md" onClick={copy}>
            {copied ? "Form data copied" : "Preview request — copy form data"}
          </button>
        )}
      </div>
      {PREVIEW_MODE && <p className="cf-preview">Interactive design preview. No information is transmitted to 2Morrow.</p>}
      {copyError && <p className="cf-preview" role="alert">{copyError}</p>}
    </form>
  );
}

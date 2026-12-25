"use client";

import Link from "next/link";
import { useState } from "react";

/**
 * Set to false once the form is connected to a real endpoint (CRM, email API, Server Action…).
 * In preview mode nothing is transmitted: the data can only be copied.
 */
export const PREVIEW_MODE = true;

const PROPERTY_TYPES = [
  "Apartment",
  "House / Villa",
  "Investment property",
  "Land / Development project",
  "Commercial property",
  "Other",
];

const GOALS = [
  "Understand my property's value",
  "Sell my property",
  "Compare selling and renting",
  "Prepare my retirement",
  "Move abroad",
  "Reinvest my capital",
  "Discuss my options with an expert",
];

const TIMING = ["Exploring my options", "Within 6 months", "Within 12 months", "In 1 to 2 years", "Not decided yet"];

type Data = Record<string, string | string[] | boolean>;

export type ContactFormProps = {
  /** CRM fields sent with every request. */
  crm?: { leadCategory: string; leadSource: string; propertyStrategy: string };
  goals?: string[];
  timingLabel?: string;
  timing?: string[];
  submitLabel?: string;
  confirmTitle?: string;
  confirmText?: string;
};

const DEFAULT_CRM = {
  leadCategory: "Property Owner",
  leadSource: "Website – Real Estate – Sell",
  propertyStrategy: "Sell",
};

export function ContactForm({
  crm = DEFAULT_CRM,
  goals: goalOptions = GOALS,
  timingLabel = "When are you considering selling?",
  timing = TIMING,
  submitLabel = "Request my confidential consultation",
  confirmTitle = "Thank you. Your next chapter has begun.",
  confirmText = "We have received your request for a confidential consultation. A 2Morrow advisor will contact you within two working days to understand your situation and prepare a first conversation.",
}: ContactFormProps = {}) {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState("");
  const [submittedData, setSubmittedData] = useState<Data | null>(null);
  const [goals, setGoals] = useState<string[]>([]);

  function collect(form: HTMLFormElement): Data {
    const fd = new FormData(form);
    const data: Data = {};
    fd.forEach((val, key) => {
      if (key === "goals") return;
      data[key] = String(val);
    });
    data.goals = goals;
    data.consent = fd.get("consent") === "on";
    Object.assign(data, crm);
    return data;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.reportValidity()) return;
    const data = collect(form);
    setSubmittedData(data);
    setSent(true);
  }

  async function copyData(data: Data) {
    try {
      await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
      setCopied(true);
      setCopyError("");
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setCopyError("Clipboard access is unavailable. Your details have not been sent.");
    }
  }

  async function copy(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form) return;
    await copyData(collect(form));
  }

  if (sent) {
    return (
      <div className="cf-done" role="status">
        <p className="eyebrow">{PREVIEW_MODE ? "Preview ready" : "Request received"}</p>
        <h3>{PREVIEW_MODE ? "Your request is ready to share." : confirmTitle}</h3>
        <p>
          {PREVIEW_MODE
            ? "This interactive preview does not transmit your details. Copy the request data to share it with 2Morrow."
            : confirmText}
        </p>
        <p className="cf-muted">No obligation. Confidential. Personalised.</p>
        {PREVIEW_MODE && submittedData && (
          <button type="button" className="btn btn-outline btn-md" onClick={() => copyData(submittedData)}>
            {copied ? "Request data copied" : "Copy request data"}
          </button>
        )}
        {copyError && <p className="cf-preview" role="alert">{copyError}</p>}
        <button type="button" className="btn btn-outline btn-md" onClick={() => setSent(false)}>
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form className="cf" onSubmit={onSubmit} noValidate={false}>
      <fieldset>
        <legend>Tell us about yourself</legend>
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
        </div>
      </fieldset>

      <fieldset>
        <legend>Tell us about your property</legend>
        <div className="cf-grid">
          <label>
            Country
            <input name="country" defaultValue="Switzerland" autoComplete="country-name" />
          </label>
          <label>
            City / Postal code
            <input name="city" autoComplete="address-level2" />
          </label>
          <label className="cf-span">
            Property type
            <select name="propertyType" defaultValue="">
              <option value="" disabled>
                Select…
              </option>
              {PROPERTY_TYPES.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
        </div>
      </fieldset>

      <fieldset>
        <legend>Tell us about your future</legend>
        <p className="cf-q">What would you like to achieve?</p>
        <div className="cf-chips">
          {goalOptions.map((g) => {
            const on = goals.includes(g);
            return (
              <label key={g} className={`cf-chip${on ? " on" : ""}`}>
                <input
                  type="checkbox"
                  name="goals"
                  value={g}
                  checked={on}
                  onChange={() => setGoals((p) => (on ? p.filter((x) => x !== g) : [...p, g]))}
                />
                {g}
              </label>
            );
          })}
        </div>
        <div className="cf-grid">
          <label>
            {timingLabel}
            <select name="timing" defaultValue={timing[0]}>
              {timing.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className="cf-span">
            Additional information
            <textarea name="message" rows={4} />
          </label>
        </div>
      </fieldset>

      <label className="cf-consent">
        <input type="checkbox" name="consent" required />
        <span>
          I agree to be contacted regarding my request and acknowledge the{" "}
          <Link href="/privacy">Privacy Policy</Link>.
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
      {copyError && <p className="cf-preview" role="alert">{copyError}</p>}
      {PREVIEW_MODE && <p className="cf-preview">Interactive design preview. No information is transmitted to 2Morrow.</p>}
    </form>
  );
}

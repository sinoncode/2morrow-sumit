"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { JOURNEY_STEPS, PILLARS, type PillarSlug } from "@/data/pillars";

/**
 * The nine-step 2Morrow method. Visitors can highlight the steps led by one pillar.
 * `detailed` shows the longer explanation and the links of each step (used on /your-journey).
 */
export function JourneySteps({ detailed = false, initial = "all" }: { detailed?: boolean; initial?: PillarSlug | "all" }) {
  const [filter, setFilter] = useState<PillarSlug | "all">(initial);
  return (
    <div className="pl-journey" data-motion>
      <div className="pl-filter" role="group" aria-label="Highlight the steps led by a pillar">
        <button type="button" className={filter === "all" ? "on" : undefined} aria-pressed={filter === "all"} onClick={() => setFilter("all")}>
          All steps
        </button>
        {PILLARS.map((p) => (
          <button
            key={p.slug}
            type="button"
            className={`pl-tone-${p.tone}${filter === p.slug ? " on" : ""}`}
            aria-pressed={filter === p.slug}
            onClick={() => setFilter(p.slug)}
          >
            {p.name}
          </button>
        ))}
      </div>
      <ol className={`pl-steps${detailed ? " pl-steps-detailed" : ""}`}>
        {JOURNEY_STEPS.map((s) => {
          const dim = filter !== "all" && !s.pillars.includes(filter);
          return (
            <li key={s.n} className={dim ? "is-dim" : undefined}>
              <div className="pl-step-icon">
                <Image src={s.icon} alt="" width={180} height={120} />
              </div>
              <span className="pl-step-n">{s.n}</span>
              <h3>{s.title}</h3>
              <p>{s.result}</p>
              {detailed && <p className="pl-step-detail">{s.detail}</p>}
              <ul className="pl-step-pillars" aria-label="Lead pillars">
                {s.pillars.map((ps) => {
                  const p = PILLARS.find((x) => x.slug === ps)!;
                  return (
                    <li key={ps} className={`pl-tone-${p.tone}`}>
                      {p.name}
                    </li>
                  );
                })}
              </ul>
              {detailed && s.link && (
                <Link href={s.link.href} className="pl-step-link">
                  {s.link.label} →
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

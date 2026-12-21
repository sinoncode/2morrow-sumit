"use client";

import Link from "next/link";
import { useState } from "react";
import { DESTINATIONS, LIFE_PROJECTS, REGIONS, getDestination } from "../data/destinations";
import { LawsButton } from "./LawsButton";

const MAX = 3;

export function CompareTool({ base, initial = ["portugal", "espagne", "grece"] }: { base: string; initial?: string[] }) {
  const [slugs, setSlugs] = useState<string[]>(initial);
  const picked = slugs.map((s) => getDestination(s)!).filter(Boolean);
  const available = DESTINATIONS.filter((d) => !slugs.includes(d.slug));

  const projectNames = (ids: string[]) =>
    LIFE_PROJECTS.filter((p) => ids.includes(p.id))
      .map((p) => p.title)
      .join(", ");

  const rows: { label: string; value: (d: (typeof picked)[number]) => React.ReactNode }[] = [
    { label: "Région", value: (d) => REGIONS[d.region] },
    { label: "Capitale", value: (d) => d.capital },
    { label: "Monnaie", value: (d) => d.currency },
    { label: "Statut européen", value: (d) => d.euStatus },
    { label: "Régions phares", value: (d) => d.subRegions.map((s) => s.name).join(", ") || "À venir" },
    { label: "Idéal pour", value: (d) => projectNames(d.lifeProjects) },
    { label: "Cadre juridique", value: (d) => <LawsButton destination={d} size="sm" /> },
  ];

  return (
    <div className="compare">
      <div className="compare-controls">
        {picked.map((d) => (
          <span key={d.slug} className="chip on">
            {d.name}
            <button
              type="button"
              aria-label={`Retirer ${d.name}`}
              onClick={() => setSlugs(slugs.filter((s) => s !== d.slug))}
              disabled={slugs.length <= 2}
            >
              ×
            </button>
          </span>
        ))}
        {slugs.length < MAX && (
          <label className="field field-inline">
            <span className="sr-only">Ajouter une destination</span>
            <select value="" onChange={(e) => e.target.value && setSlugs([...slugs, e.target.value])}>
              <option value="">+ Ajouter une destination</option>
              {available.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.name}
                </option>
              ))}
            </select>
          </label>
        )}
      </div>
      <div className="compare-scroll">
        <table className="compare-table">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Critère</span>
              </th>
              {picked.map((d) => (
                <th key={d.slug} scope="col">
                  <Link href={`${base}/${d.slug}`}>{d.name}</Link>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <th scope="row">{r.label}</th>
                {picked.map((d) => (
                  <td key={d.slug}>{r.value(d)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

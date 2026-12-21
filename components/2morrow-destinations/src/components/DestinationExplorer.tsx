"use client";

import { useMemo, useState } from "react";
import { DESTINATIONS, LIFE_PROJECTS, REGIONS, type LifeProjectId, type RegionId } from "../data/destinations";
import { DestinationCard } from "./DestinationCard";

export function DestinationExplorer({ base, layout }: { base: string; layout: "card" | "overlay" | "row" }) {
  const [region, setRegion] = useState<RegionId | "all">("all");
  const [project, setProject] = useState<LifeProjectId | "all">("all");
  const [query, setQuery] = useState("");

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESTINATIONS.filter(
      (d) =>
        (region === "all" || d.region === region) &&
        (project === "all" || d.lifeProjects.includes(project)) &&
        (!q || d.name.toLowerCase().includes(q) || d.subRegions.some((s) => s.name.toLowerCase().includes(q))),
    );
  }, [region, project, query]);

  return (
    <div className="explorer">
      <div className="explorer-filters" role="group" aria-label="Filtrer les destinations">
        <div className="chips">
          <button type="button" className={region === "all" ? "chip on" : "chip"} onClick={() => setRegion("all")}>
            Toutes <span>{DESTINATIONS.length}</span>
          </button>
          {(Object.keys(REGIONS) as RegionId[]).map((r) => (
            <button key={r} type="button" className={region === r ? "chip on" : "chip"} onClick={() => setRegion(r)}>
              {REGIONS[r]} <span>{DESTINATIONS.filter((d) => d.region === r).length}</span>
            </button>
          ))}
        </div>
        <div className="explorer-row">
          <label className="field">
            <span>Projet de vie</span>
            <select value={project} onChange={(e) => setProject(e.target.value as LifeProjectId | "all")}>
              <option value="all">Tous les projets</option>
              {LIFE_PROJECTS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.title}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            <span>Rechercher</span>
            <input
              type="search"
              placeholder="Pays ou région, par ex. Algarve"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>
        </div>
      </div>
      <p className="explorer-count" aria-live="polite">
        {list.length} destination{list.length > 1 ? "s" : ""}
      </p>
      {list.length === 0 ? (
        <p className="explorer-empty">
          Aucune destination ne correspond. Essayez une autre région ou retirez le filtre de projet.
        </p>
      ) : (
        <div className={`grid grid-${layout}`}>
          {list.map((d) => (
            <DestinationCard key={d.slug} d={d} base={base} layout={layout} />
          ))}
        </div>
      )}
    </div>
  );
}

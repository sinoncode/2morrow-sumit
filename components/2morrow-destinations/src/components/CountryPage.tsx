import Image from "next/image";
import Link from "next/link";
import { JOURNEY } from "../data/content";
import { DESTINATIONS, LIFE_PROJECTS, REGIONS, lawsUrl, type Destination } from "../data/destinations";
import { destinationsBase, type VariantId } from "../data/variants";
import { DestinationCard } from "./DestinationCard";
import { ArrowRight, ExternalIcon } from "./Icons";
import { LawsButton } from "./LawsButton";

export function CountryPage({ variant, d }: { variant: VariantId; d: Destination }) {
  const base = destinationsBase(variant);
  const related = DESTINATIONS.filter((x) => x.region === d.region && x.slug !== d.slug).slice(0, 3);
  const projects = LIFE_PROJECTS.filter((p) => d.lifeProjects.includes(p.id));
  const layout = variant === "c" ? "overlay" : "card";

  return (
    <div className="destination-page">
      <nav className="container crumbs" aria-label="Fil d'Ariane">
        <Link href={base}>Destinations</Link> <span aria-hidden="true">/</span> <span>{REGIONS[d.region]}</span>{" "}
        <span aria-hidden="true">/</span> <span aria-current="page">{d.name}</span>
      </nav>

      {/* ---------- HERO ---------- */}
      <section className="hero hero-country">
        <div className="hero-media">
          <Image src={d.image} alt={d.name} fill priority sizes="100vw" style={{ objectPosition: d.focus ?? "center" }} />
        </div>
        <div className="container hero-in">
          <div className="hero-copy">
            <p className="eyebrow">
              {REGIONS[d.region]} · {d.iso}
            </p>
            <h1>{d.name}</h1>
            <p className="lead">{d.tagline}</p>
            <div className="hero-actions">
              <LawsButton destination={d} size="lg" tone="solid" />
              <a href="#regions" className="btn btn-outline btn-lg">
                Découvrir les régions <ArrowRight />
              </a>
            </div>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>Capitale</dt>
              <dd>{d.capital}</dd>
            </div>
            <div>
              <dt>Monnaie</dt>
              <dd>{d.currency}</dd>
            </div>
            <div>
              <dt>Statut européen</dt>
              <dd>{d.euStatus}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ---------- LOIS ---------- */}
      <section className="section">
        <div className="container">
          <div className="laws-panel">
            <div>
              <p className="eyebrow">Cadre juridique</p>
              <h2>Acheter en {d.name} : ce que dit la loi</h2>
              <p>
                {d.lawsSlug
                  ? `Droit d'acquisition des étrangers, fiscalité, frais de notaire, visas et résidence : notre guide « Lois immobilières » détaille, pour ${d.name}, uniquement des informations vérifiées.`
                  : `Le guide « Lois immobilières » de 2morrow réunit les règles d'achat pour ${DESTINATIONS.filter((x) => x.lawsSlug).length} pays. Pour ${d.name}, nos conseillers vous accompagnent directement.`}
              </p>
            </div>
            <div className="laws-panel-cta">
              <LawsButton destination={d} size="lg" tone="solid" showCountry />
              <a className="laws-url" href={lawsUrl(d)} target="_blank" rel="noopener">
                {lawsUrl(d).replace("https://", "")} <ExternalIcon size={12} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- RÉGIONS ---------- */}
      {d.subRegions.length > 0 && (
        <section className="section section-tint" id="regions">
          <div className="container">
            <header className="section-head">
              <p className="eyebrow">Régions phares</p>
              <h2>Où vivre en {d.name} ?</h2>
            </header>
            <div className={`regions regions-${d.subRegions.length}`}>
              {d.subRegions.map((s) => (
                <figure key={s.name} className="region">
                  <div className="region-media">
                    <Image src={s.image} alt={s.name} fill sizes="(max-width: 700px) 100vw, 33vw" />
                  </div>
                  <figcaption>{s.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- PROJETS ---------- */}
      <section className="section" id={d.subRegions.length ? undefined : "regions"}>
        <div className="container split">
          <div>
            <p className="eyebrow">Projets de vie</p>
            <h2>{d.name}, idéal pour…</h2>
            <p className="lead">Les projets pour lesquels nos clients choisissent le plus souvent cette destination.</p>
          </div>
          <div className="support">
            {projects.map((p) => (
              <div key={p.id} className="support-item">
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PARCOURS COMPACT ---------- */}
      <section className="section section-tint">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">Prochaines étapes</p>
            <h2>Votre parcours vers {d.name}</h2>
          </header>
          <ol className="journey journey-compact">
            {JOURNEY.slice(2, 6).map((j) => (
              <li key={j.n} className={j.n === "04" ? "here" : undefined}>
                <span className="journey-n">{j.n}</span>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
                {j.n === "04" && <LawsButton destination={d} size="sm" />}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- AUTRES PAYS ---------- */}
      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <header className="section-head">
              <p className="eyebrow">{REGIONS[d.region]}</p>
              <h2>Autres destinations de la région</h2>
            </header>
            <div className={`grid grid-${layout}`}>
              {related.map((r) => (
                <DestinationCard key={r.slug} d={r} base={base} layout={layout} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ---------- CTA ---------- */}
      <section className="cta">
        <Image src={d.image} alt="" fill sizes="100vw" style={{ objectPosition: d.focus ?? "center" }} />
        <div className="container cta-in">
          <h2>Votre projet en {d.name} commence ici</h2>
          <p>Un conseiller 2morrow vous rappelle pour faire le point, sans engagement.</p>
          <div className="hero-actions">
            <a href="mailto:info@2morrow-re.ch" className="btn btn-solid btn-lg">
              Parler à un conseiller <ArrowRight />
            </a>
            <LawsButton destination={d} size="lg" tone="light" />
          </div>
        </div>
      </section>
    </div>
  );
}

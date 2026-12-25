import Image from "next/image";
import { ASSET_STRATEGY, FAQ, HERO_STEPS, JOURNEY, SUPPORT } from "../data/content";
import { DESTINATIONS, LAWS_INDEX_URL, LIFE_PROJECTS, PRIORITY, REGIONS, type RegionId } from "../data/destinations";
import { destinationsBase, type VariantId } from "../data/variants";
import { CompareTool } from "./CompareTool";
import { DestinationCard } from "./DestinationCard";
import { DestinationExplorer } from "./DestinationExplorer";
import { ArrowRight, ExternalIcon } from "./Icons";
import { LawsButton } from "./LawsButton";

export function HubPage({ variant }: { variant: VariantId }) {
  const base = destinationsBase(variant);
  const layout = variant === "a" ? "card" : variant === "b" ? "row" : "overlay";

  return (
    <div className="destination-page">
      {/* ---------- HERO ---------- */}
      <section className="hero hero-hub">
        <div className="hero-media">
          <Image src="/images/services/12-abroad-country-relocation-new-life.jpg" alt="" fill priority sizes="100vw" />
        </div>
        <div className="container hero-in">
          <div className="hero-copy">
            <p className="eyebrow">Destinations · 2morrow real estate</p>
            <h1>
              La vie d&apos;abord, <em>la destination ensuite.</em>
            </h1>
            <p className="lead">
              {DESTINATIONS.length} pays présentés avec des informations vérifiées : art de vivre, régions phares et cadre
              juridique de l&apos;achat immobilier, pays par pays.
            </p>
            <div className="hero-actions">
              <a href="#explorer" className="btn btn-solid btn-lg">
                Explorer les destinations <ArrowRight />
              </a>
              <a href={LAWS_INDEX_URL} target="_blank" rel="noopener" className="btn btn-outline btn-lg">
                Guide des lois immobilières <ExternalIcon />
              </a>
            </div>
            <ol className="hero-steps" aria-label="Notre approche">
              {HERO_STEPS.map((s, i) => (
                <li key={s} className={i === 2 ? "here" : undefined}>
                  <span>{String(i + 1).padStart(2, "0")}</span> {s}
                </li>
              ))}
            </ol>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>Destinations</dt>
              <dd>{DESTINATIONS.length}</dd>
            </div>
            <div>
              <dt>Régions du monde</dt>
              <dd>{Object.keys(REGIONS).length}</dd>
            </div>
            <div>
              <dt>Guides juridiques</dt>
              <dd>{DESTINATIONS.filter((d) => d.lawsSlug).length}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* ---------- PROJETS DE VIE ---------- */}
      <section className="section">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">01 · Votre projet de vie</p>
            <h2>Quel est votre projet ?</h2>
            <p className="lead">Chaque projet appelle des critères différents. Choisissez le vôtre pour filtrer les pays.</p>
          </header>
          <div className="projects">
            {LIFE_PROJECTS.map((p, i) => (
              <a key={p.id} href="#explorer" className="project">
                <span className="project-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
                <span className="project-go">
                  Voir les destinations <ArrowRight size={14} />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PRIORITAIRES ---------- */}
      <section className="section section-tint">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">02 · Destinations prioritaires</p>
            <h2>Nos destinations phares</h2>
            <p className="lead">Les pays où nos clients s&apos;installent le plus, avec un accompagnement complet sur place.</p>
          </header>
          <div className={`grid grid-${variant === "b" ? "card" : layout} grid-featured`}>
            {PRIORITY.map((d) => (
              <DestinationCard key={d.slug} d={d} base={base} layout={variant === "b" ? "card" : layout} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- EXPLORER ---------- */}
      <section className="section" id="explorer">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">03 · Toutes les destinations</p>
            <h2>Explorer par région</h2>
            <p className="lead">
              Filtrez par région ou par projet de vie. Chaque pays renvoie vers sa page « Lois immobilières ».
            </p>
          </header>
          <DestinationExplorer base={base} layout={layout} />
        </div>
      </section>

      {/* ---------- COMPARER ---------- */}
      <section className="section section-tint">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">04 · Comparer</p>
            <h2>Deux ou trois pays, côte à côte</h2>
            <p className="lead">Ajoutez jusqu&apos;à trois destinations pour comparer l&apos;essentiel en un coup d&apos;œil.</p>
          </header>
          <CompareTool base={base} />
        </div>
      </section>

      {/* ---------- ACCOMPAGNEMENT ---------- */}
      <section className="section">
        <div className="container split">
          <div>
            <p className="eyebrow">05 · Accompagnement</p>
            <h2>Sur place, vous n&apos;êtes jamais seul</h2>
            <p className="lead">
              Deux réseaux complémentaires pour décider avec des informations fiables et un regard humain.
            </p>
          </div>
          <div className="support">
            {SUPPORT.map((s) => (
              <div key={s.title} className="support-item">
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PARCOURS ---------- */}
      <section className="section section-tint">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">06 · Le parcours 2morrow</p>
            <h2>Huit étapes, de l&apos;envie à la nouvelle vie</h2>
          </header>
          <ol className="journey">
            {JOURNEY.map((j) => (
              <li key={j.n} className={j.n === "03" ? "here" : undefined}>
                <span className="journey-n">{j.n}</span>
                <h3>{j.title}</h3>
                <p>{j.text}</p>
                {j.n === "03" && <span className="pill">Vous êtes ici</span>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- STRATÉGIE SUISSE ---------- */}
      <section className="section">
        <div className="container">
          <header className="section-head">
            <p className="eyebrow">07 · Votre bien en Suisse</p>
            <h2>Que faire de votre bien actuel ?</h2>
            <p className="lead">Partir ne signifie pas forcément vendre. Quatre stratégies à étudier avec nous.</p>
          </header>
          <div className="assets">
            {ASSET_STRATEGY.map((a) => (
              <figure key={a.title} className="asset">
                <div className="asset-media">
                  <Image src={a.image} alt="" fill sizes="(max-width: 700px) 100vw, 25vw" />
                </div>
                <figcaption>
                  <h3>{a.title}</h3>
                  <p>{a.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FAQ ---------- */}
      <section className="section section-tint">
        <div className="container split">
          <div>
            <p className="eyebrow">08 · Questions fréquentes</p>
            <h2>Les 2morrow Angels</h2>
            <p className="lead">Tout ce qu&apos;il faut savoir sur nos résidents de confiance.</p>
          </div>
          <div className="faq">
            {FAQ.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="cta">
        <Image src="/images/services/10-abroad-country-flexibility.jpg" alt="" fill sizes="100vw" />
        <div className="container cta-in">
          <h2>Trouvons ensemble votre destination</h2>
          <p>Un premier échange sans engagement avec un conseiller 2morrow, depuis Nyon ou en visio.</p>
          <div className="hero-actions">
            <a href="mailto:info@2morrow-re.ch" className="btn btn-solid btn-lg">
              Trouver ma destination <ArrowRight />
            </a>
            <LawsButton destination={{ lawsSlug: null, name: "toutes les destinations" }} size="lg" tone="light" />
          </div>
        </div>
      </section>
    </div>
  );
}

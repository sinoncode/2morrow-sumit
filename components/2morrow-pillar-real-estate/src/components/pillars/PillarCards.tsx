import Image from "next/image";
import Link from "next/link";
import { PILLARS, type PillarSlug } from "@/data/pillars";

/** The three pillars as cards. `current` marks the page you are on; `compact` hides the offers list. */
export function PillarCards({ current, compact = false }: { current?: PillarSlug; compact?: boolean }) {
  return (
    <div className={`pl-cards${compact ? " pl-cards-compact" : ""}`}>
      {PILLARS.map((p) => (
        <article key={p.slug} className={`pl-card pl-tone-${p.tone}${p.slug === current ? " is-current" : ""}`}>
          <div className="pl-card-icon">
            <Image src={p.icon} alt="" width={180} height={150} />
          </div>
          <Image className="pl-card-logo" src={p.logo.src} alt={`2Morrow ${p.name.toLowerCase()}`} width={p.logo.w} height={p.logo.h} style={{ aspectRatio: `${p.logo.w} / ${p.logo.h}` }} />
          <p className="pl-card-n">
            {p.n} · {p.verb}
          </p>
          <h3>{p.name}</h3>
          {p.slug === "digital" && <Image className="pl-card-estarix" src="/images/pillars/estarix-horizontal.png" alt="Powered by ESTARIX" width={900} height={132} />}
          <p className="pl-card-mission">{p.mission}</p>
          {!compact && (
            <>
              <ul className="pl-tags">
                {p.offers.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </>
          )}
          {p.slug === current ? (
            <span className="pl-card-here">You are here</span>
          ) : (
            <Link href={p.href} className="pl-card-go">
              Discover {p.name} <span aria-hidden="true">→</span>
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}

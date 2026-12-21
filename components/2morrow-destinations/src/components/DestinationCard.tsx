import Image from "next/image";
import Link from "next/link";
import { REGIONS, type Destination } from "../data/destinations";
import { ArrowRight } from "./Icons";
import { LawsButton } from "./LawsButton";

export function DestinationCard({
  d,
  base,
  layout = "card",
}: {
  d: Destination;
  base: string;
  layout?: "card" | "overlay" | "row";
}) {
  const href = `${base}/${d.slug}`;
  return (
    <article className={`dcard dcard-${layout}`}>
      <Link href={href} className="dcard-media" aria-label={`Découvrir ${d.name}`}>
        <Image
          src={d.image}
          alt={d.name}
          fill
          sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
          style={{ objectPosition: d.focus ?? "center" }}
        />
        <span className="dcard-iso">{d.iso}</span>
        <span className="dcard-tag">{REGIONS[d.region]}</span>
      </Link>
      <div className="dcard-body">
        <h3>
          <Link href={href}>{d.name}</Link>
        </h3>
        <p className="dcard-tl">{d.tagline}</p>
        <ul className="dcard-facts">
          <li>
            <b>Capitale</b> {d.capital}
          </li>
          <li>
            <b>Monnaie</b> {d.currency}
          </li>
          <li>
            <b>Statut</b> {d.euStatus}
          </li>
        </ul>
        <div className="dcard-actions">
          <Link href={href} className="btn btn-solid btn-sm">
            Découvrir <ArrowRight size={14} />
          </Link>
          <LawsButton destination={d} size="sm" />
        </div>
      </div>
    </article>
  );
}

import Image from "next/image";
import Link from "next/link";
import { VARIANTS, VARIANT_IDS, destinationsBase } from "@/data/variants";

export default function Home() {
  return (
    <main className="picker">
      <div className="container">
        <Image src="/images/brand/logo-main.png" alt="2morrow real estate" width={180} height={69} priority />
        <h1>Pages destinations : 3 variantes de design</h1>
        <p className="lead">
          Même contenu, mêmes liens « Lois immobilières », trois directions visuelles. Chaque variante comprend la page
          d&apos;ensemble des destinations et une page par pays.
        </p>
        <div className="picker-grid">
          {VARIANT_IDS.map((v) => (
            <article key={v} className={`picker-card picker-${v}`}>
              <div className="picker-swatch" aria-hidden="true">
                <span />
                <span />
                <span />
              </div>
              <h2>
                Variante {v.toUpperCase()} · {VARIANTS[v].name}
              </h2>
              <p>{VARIANTS[v].pitch}</p>
              <div className="picker-links">
                <Link href={destinationsBase(v)} className="btn btn-solid btn-sm">
                  Page destinations
                </Link>
                <Link href={`${destinationsBase(v)}/portugal`} className="btn btn-outline btn-sm">
                  Exemple : Portugal
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}

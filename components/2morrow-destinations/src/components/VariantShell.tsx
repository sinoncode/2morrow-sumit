import Link from "next/link";
import { VARIANTS, VARIANT_IDS, destinationsBase, type VariantId } from "../data/variants";
import { Footer } from "./Footer";
import { Header } from "./Header";

/** Enveloppe d'une variante : applique le thème (data-variant) + barre de comparaison des variantes. */
export function VariantShell({ variant, children, slug }: { variant: VariantId; children: React.ReactNode; slug?: string }) {
  return (
    <div className="theme" data-variant={variant}>
      <div className="variant-bar" role="navigation" aria-label="Variantes de design">
        <span>Variante de design :</span>
        {VARIANT_IDS.map((v) => (
          <Link
            key={v}
            href={`${destinationsBase(v)}${slug ? `/${slug}` : ""}`}
            className={v === variant ? "on" : undefined}
            aria-current={v === variant ? "page" : undefined}
          >
            {v.toUpperCase()} · {VARIANTS[v].name}
          </Link>
        ))}
        <Link href="/">Toutes les variantes</Link>
      </div>
      <Header variant={variant} />
      {children}
      <Footer />
    </div>
  );
}

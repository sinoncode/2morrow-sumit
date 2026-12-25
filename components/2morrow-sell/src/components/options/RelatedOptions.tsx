import Image from "next/image";
import Link from "next/link";
import { PROPERTY_OPTIONS, type OptionSlug } from "@/data/propertyOptions";

/** Cards linking to the other option pages. `current` is highlighted (or left out with `exclude`). */
export function RelatedOptions({ current, exclude = false }: { current?: OptionSlug; exclude?: boolean }) {
  const list = PROPERTY_OPTIONS.filter((o) => !(exclude && o.slug === current));
  return (
    <ul className={`opt-options${list.length === 5 ? " opt-options-5" : ""}`}>
      {list.map((o) => (
        <li key={o.slug} className={o.slug === current ? "is-current" : undefined}>
          <Link href={o.href} aria-current={o.slug === current ? "page" : undefined}>
            <div className="opt-option-media">
              <Image src={o.image} alt="" fill sizes="(max-width: 700px) 50vw, 16vw" />
            </div>
            <div className="opt-option-body">
              <span>Option {o.n}</span>
              <h3>{o.title}</h3>
              <p>{o.tagline}</p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}

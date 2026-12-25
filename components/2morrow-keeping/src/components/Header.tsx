import Image from "next/image";
import Link from "next/link";
import { NAV, SITE } from "@/data/content";
import { LAWS_INDEX_URL } from "@/data/destinations";
import { destinationsBase, type VariantId } from "@/data/variants";

export function Header({ variant, active = "Destinations" }: { variant: VariantId; active?: string }) {
  const dark = variant === "c";
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar-in">
          <span>Born in Switzerland. Built for the world.</span>
          <a href={LAWS_INDEX_URL} target="_blank" rel="noopener">
            Guide des lois immobilières par pays →
          </a>
        </div>
      </div>
      <div className="container nav-in">
        <Link href="/" className="logo" aria-label={`${SITE.name} – accueil`}>
          <Image
            src={dark ? "/images/brand/logo-white.png" : "/images/brand/logo-main.png"}
            alt="2morrow real estate"
            width={dark ? 130 : 136}
            height={dark ? 50 : 52}
            priority
          />
        </Link>
        <nav aria-label="Navigation principale">
          <ul className="nav-list">
            {NAV.map((item) => (
              <li key={item.label}>
                <Link
                  href={item.label === "Destinations" ? destinationsBase(variant) : item.href}
                  className={item.label === active ? "active" : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <a className="btn btn-solid btn-sm nav-cta" href={`mailto:${SITE.email}`}>
          Contact
        </a>
      </div>
    </header>
  );
}

import Image from "next/image";
import { SITE } from "@/data/content";
import { LAWS_INDEX_URL } from "@/data/destinations";

type FooterLink = { label: string; href: string };

/** Footer links. Every page of the site is reachable from here. */
const COLS: { title: string; links: FooterLink[] }[] = [
  {
    title: "Immobilier",
    links: [
      { label: "Aperçu", href: "/real-estate" },
      { label: "Vendre", href: "/real-estate/sell" },
      { label: "Garder", href: "/real-estate/keep" },
      { label: "Louer", href: "/real-estate/renting-out" },
      { label: "Acheter à l'étranger", href: "/destinations" },
    ],
  },
  {
    title: "Les trois piliers",
    links: [
      { label: "2Morrow 360°", href: "/pillars" },
      { label: "Real Estate", href: "/pillars/real-estate" },
      { label: "Digital · ESTARIX", href: "/pillars/digital" },
      { label: "Human Capital", href: "/pillars/human-capital" },
      { label: "Votre parcours", href: "/your-journey" },
    ],
  },
  {
    title: "Communauté",
    links: [
      { label: "Destinations", href: "/destinations" },
      { label: "Votre projet de vie", href: "/projet-de-vie" },
      { label: "2morrow Angels", href: "/angels" },
      { label: "Devenir Angel", href: "/angels#apply" },
    ],
  },
  {
    title: "2morrow",
    links: [
      { label: "À propos", href: "/pillars" },
      { label: "Notre vision", href: "/pillars#method" },
      { label: "Articles", href: "/articles" },
      { label: "Contact", href: `mailto:${SITE.email}` },
    ],
  },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image src="/images/brand/emblem-white.png" alt="" width={56} height={88} />
          <p>Des propriétés pour un avenir plus lumineux.</p>
          <p className="footer-contact">
            <a href={`tel:${SITE.phone.replace(/\s/g, "")}`}>{SITE.phone}</a>
            <br />
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <br />
            {SITE.city}
          </p>
        </div>
        {COLS.map((c) => (
          <div key={c.title}>
            <h4>{c.title}</h4>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}>
                  <a href={l.href}>{l.label}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <h4>Lois immobilières</h4>
          <ul>
            <li>
              <a href={LAWS_INDEX_URL} target="_blank" rel="noopener">
                Guide par pays
              </a>
            </li>
            <li>
              <a href={SITE.mainUrl} target="_blank" rel="noopener">
                Site principal
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 2morrow real estate. Tous droits réservés.</span>
        <span>Confidentialité · Conditions · Cookies</span>
      </div>
    </footer>
  );
}

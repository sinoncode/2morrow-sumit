import Image from "next/image";
import { SITE } from "@/data/content";
import { LAWS_INDEX_URL } from "@/data/destinations";

const COLS = [
  { title: "Immobilier", links: ["Aperçu", "Acheter", "Vendre", "Louer", "Propriétés"] },
  { title: "Communauté", links: ["Destinations", "Votre projet de vie"] },
  { title: "Votre parcours", links: ["2morrow Angels", "Devenir Angel", "Articles"] },
  { title: "2morrow", links: ["À propos", "Notre vision", "Contact"] },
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
                <li key={l}>
                  <a href={l === "Vendre" ? "/real-estate/sell" : l === "Louer" ? "/real-estate/renting-out" : "#"}>{l}</a>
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

import { lawsUrl, type Destination } from "../data/destinations";
import { SITE } from "../data/content";
import { ScaleIcon } from "./Icons";

/**
 * Bouton « Lois immobilières » : ouvre la page du pays sur realestatelaws.2morrow-re.com.
 * À placer partout où un pays est mentionné.
 */
export function LawsButton({
  destination,
  size = "md",
  tone = "outline",
  showCountry = false,
}: {
  destination: Pick<Destination, "lawsSlug" | "name">;
  size?: "sm" | "md" | "lg";
  tone?: "solid" | "outline" | "light";
  showCountry?: boolean;
}) {
  const label = showCountry ? `${SITE.lawsLabel} · ${destination.name}` : SITE.lawsLabel;
  return (
    <a
      className={`btn btn-laws btn-${size} btn-${tone}`}
      href={lawsUrl(destination)}
      target="_blank"
      rel="noopener"
      aria-label={`${SITE.lawsLabel} – ${destination.name} (nouvel onglet)`}
    >
      <ScaleIcon size={size === "sm" ? 14 : 16} />
      <span>{label}</span>
    </a>
  );
}

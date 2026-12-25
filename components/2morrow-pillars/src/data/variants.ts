export type VariantId = "a" | "b" | "c";

export const VARIANTS: Record<VariantId, { name: string; pitch: string }> = {
  a: {
    name: "Clarté",
    pitch: "Clair et aérien. Fond blanc et bleu ciel, cartes arrondies et boutons pilule : le plus proche du site des lois immobilières.",
  },
  b: {
    name: "Éditorial",
    pitch: "Esprit magazine. Fond crème, titres à empattements qui rappellent le logo MORROW, grandes images et filets fins.",
  },
  c: {
    name: "Immersif",
    pitch: "Ambiance premium. Bleu nuit, images plein écran et accents verts, pour une présentation plus émotionnelle.",
  },
};

export const VARIANT_IDS = Object.keys(VARIANTS) as VariantId[];

export function isVariant(v: string): v is VariantId {
  return v in VARIANTS;
}

/** Variante A = URL canonique /destinations ; les autres sous /variantes/<v>/destinations */
export function destinationsBase(v: VariantId): string {
  return v === "a" ? "/destinations" : `/variantes/${v}/destinations`;
}

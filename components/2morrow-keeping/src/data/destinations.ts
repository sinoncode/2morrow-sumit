/**
 * Données des destinations 2morrow.
 * - `lawsSlug` : identifiant de la page pays sur https://realestatelaws.2morrow-re.com/fr/destinations/<lawsSlug>.html
 *   (vérifié depuis l'index du site le 17.12.2026). `null` = pas de page pays → lien vers l'index.
 * - Les textes « tagline », capitale, monnaie et statut proviennent du site des lois immobilières.
 */

export const LAWS_BASE_URL = "https://realestatelaws.2morrow-re.com/fr";
export const LAWS_INDEX_URL = `${LAWS_BASE_URL}/index.html`;

export type RegionId = "europe" | "mena" | "asia" | "americas";

export const REGIONS: Record<RegionId, string> = {
  europe: "Europe",
  mena: "Moyen-Orient & Maghreb",
  asia: "Asie",
  americas: "Amériques & Caraïbes",
};

export interface SubRegion {
  name: string;
  image: string;
}

export interface Destination {
  slug: string;
  name: string;
  iso: string;
  region: RegionId;
  tagline: string;
  capital: string;
  currency: string;
  euStatus: string;
  lawsSlug: string | null;
  image: string;
  /** Position de l'image (object-position) */
  focus?: string;
  subRegions: SubRegion[];
  /** Mise en avant dans « Destinations prioritaires » */
  priority?: boolean;
  lifeProjects: LifeProjectId[];
}

export type LifeProjectId =
  | "installation"
  | "retraite"
  | "residence-secondaire"
  | "investissement"
  | "teletravail"
  | "exploration";

export const LIFE_PROJECTS: { id: LifeProjectId; title: string; text: string }[] = [
  { id: "installation", title: "S'installer durablement", text: "Changer de pays pour de bon, avec un cadre de vie choisi et maîtrisé." },
  { id: "retraite", title: "Prendre sa retraite à l'étranger", text: "Soleil, coût de la vie, santé et fiscalité : les bons critères au bon moment." },
  { id: "residence-secondaire", title: "Une résidence secondaire", text: "Un pied-à-terre pour les saisons, facile à gérer à distance." },
  { id: "investissement", title: "Un investissement de vie", text: "Un bien qui vous ressemble et qui garde sa valeur dans le temps." },
  { id: "teletravail", title: "Travailler à distance", text: "Connexion, fuseau horaire, visas nomades et communauté internationale." },
  { id: "exploration", title: "J'explore encore", text: "Comparer sereinement avant de décider, sans pression." },
];

const img = (file: string) => `/images/countries/${file}`;
const reg = (file: string) => `/images/regions/${file}`;

export const DESTINATIONS: Destination[] = [
  {
    slug: "suisse", name: "Suisse", iso: "CH", region: "europe",
    tagline: "Notre point de départ : qualité, précision et stabilité au cœur de l'Europe.",
    capital: "Berne", currency: "CHF", euStatus: "Hors UE · Schengen", lawsSlug: null,
    image: "/images/services/02-current-country-keep.jpg", priority: true,
    subRegions: [
      { name: "Vendre", image: "/images/services/01-current-country-sell.jpg" },
      { name: "Louer", image: "/images/services/03-current-country-rent.jpg" },
      { name: "Rénover", image: "/images/services/04-current-country-renovate.jpg" },
    ],
    lifeProjects: ["installation", "investissement", "residence-secondaire"],
  },
  {
    slug: "portugal", name: "Portugal", iso: "PT", region: "europe",
    tagline: "La douceur atlantique, entre villes vivantes et littoral apaisé.",
    capital: "Lisbonne", currency: "EUR", euStatus: "UE · Schengen", lawsSlug: "portugal",
    image: img("card-portugal.jpg"), focus: "70% 0%", priority: true,
    subRegions: [
      { name: "Lisbonne", image: reg("pt-lisbonne.jpg") },
      { name: "Algarve", image: reg("pt-algarve.jpg") },
      { name: "Vallée du Douro", image: reg("pt-douro.jpg") },
    ],
    lifeProjects: ["retraite", "installation", "teletravail", "residence-secondaire"],
  },
  {
    slug: "espagne", name: "Espagne", iso: "ES", region: "europe",
    tagline: "Soleil, diversité des régions et vie en extérieur.",
    capital: "Madrid", currency: "EUR", euStatus: "UE · Schengen", lawsSlug: "spain",
    image: img("card-espagne.jpg"), priority: true,
    subRegions: [
      { name: "Andalousie", image: reg("es-andalousie.jpg") },
      { name: "Costa Blanca & Costa del Sol", image: reg("es-costa.jpg") },
      { name: "Îles Canaries", image: reg("es-canaries.jpg") },
    ],
    lifeProjects: ["retraite", "residence-secondaire", "teletravail"],
  },
  {
    slug: "france", name: "France", iso: "FR", region: "europe",
    tagline: "Un art de vivre reconnu, du littoral méditerranéen aux Alpes.",
    capital: "Paris", currency: "EUR", euStatus: "UE · Schengen", lawsSlug: "france",
    image: img("card-france.jpg"), priority: true,
    subRegions: [
      { name: "Provence", image: reg("fr-provence.jpg") },
      { name: "Paris", image: reg("fr-paris.jpg") },
      { name: "Bretagne", image: reg("fr-bretagne.jpg") },
    ],
    lifeProjects: ["residence-secondaire", "installation", "investissement"],
  },
  {
    slug: "italie", name: "Italie", iso: "IT", region: "europe",
    tagline: "Patrimoine, villages de caractère et lacs, mers et collines.",
    capital: "Rome", currency: "EUR", euStatus: "UE · Schengen", lawsSlug: "italy",
    image: img("card-italie.jpg"), priority: true,
    subRegions: [
      { name: "Toscane", image: reg("it-toscane.jpg") },
      { name: "Côte amalfitaine", image: reg("it-amalfi.jpg") },
      { name: "Lacs italiens", image: reg("it-lacs.jpg") },
    ],
    lifeProjects: ["residence-secondaire", "retraite", "investissement"],
  },
  {
    slug: "grece", name: "Grèce", iso: "GR", region: "europe",
    tagline: "Îles, lumière et Méditerranée authentique.",
    capital: "Athènes", currency: "EUR", euStatus: "UE · Schengen", lawsSlug: "greece",
    image: img("card-grece.jpg"), priority: true,
    subRegions: [
      { name: "Cyclades", image: reg("gr-cyclades.jpg") },
      { name: "Crète", image: reg("gr-crete.jpg") },
      { name: "Athènes", image: reg("gr-athenes.jpg") },
    ],
    lifeProjects: ["residence-secondaire", "retraite", "investissement"],
  },
  {
    slug: "croatie", name: "Croatie", iso: "HR", region: "europe",
    tagline: "Côte adriatique, îles et villes historiques.",
    capital: "Zagreb", currency: "EUR", euStatus: "UE · Schengen", lawsSlug: "croatia",
    image: img("card-croatie.jpg"),
    subRegions: [
      { name: "Dubrovnik", image: reg("hr-dubrovnik.jpg") },
      { name: "Istrie", image: reg("hr-istrie.jpg") },
      { name: "Côte dalmate", image: reg("hr-cote.jpg") },
    ],
    lifeProjects: ["residence-secondaire", "investissement"],
  },
  {
    slug: "serbie", name: "Serbie", iso: "RS", region: "europe",
    tagline: "Une capitale vibrante au cœur des Balkans.",
    capital: "Belgrade", currency: "RSD", euStatus: "Hors UE", lawsSlug: "serbia",
    image: img("card-serbie.jpg"),
    subRegions: [
      { name: "Belgrade", image: reg("rs-belgrade.jpg") },
      { name: "Novi Sad", image: reg("rs-novisad.jpg") },
      { name: "Danube", image: reg("rs-danube.jpg") },
    ],
    lifeProjects: ["teletravail", "investissement"],
  },
  {
    slug: "montenegro", name: "Monténégro", iso: "ME", region: "europe",
    tagline: "Montagnes et baie adriatique sur un petit territoire.",
    capital: "Podgorica", currency: "EUR", euStatus: "Hors UE", lawsSlug: "montenegro",
    image: img("card-montenegro.jpg"),
    subRegions: [
      { name: "Baie de Kotor", image: reg("me-kotor.jpg") },
      { name: "Budva", image: reg("me-budva.jpg") },
      { name: "Durmitor", image: reg("me-durmitor.jpg") },
    ],
    lifeProjects: ["residence-secondaire", "investissement"],
  },
  {
    slug: "malte", name: "Malte", iso: "MT", region: "europe",
    tagline: "Petit archipel méditerranéen où l'anglais est langue officielle.",
    capital: "La Valette", currency: "EUR", euStatus: "UE · Schengen", lawsSlug: "malta",
    image: img("card-malte.jpg"),
    subRegions: [
      { name: "La Valette", image: reg("mt-lavalette.jpg") },
      { name: "Mdina", image: reg("mt-mdina.jpg") },
      { name: "Baies maltaises", image: reg("mt-baie.jpg") },
    ],
    lifeProjects: ["installation", "teletravail", "investissement"],
  },
  {
    slug: "chypre", name: "Chypre", iso: "CY", region: "europe",
    tagline: "Île méditerranéenne ensoleillée, fiscalité attractive et anglais courant.",
    capital: "Nicosie", currency: "EUR", euStatus: "UE · hors Schengen", lawsSlug: "cyprus",
    image: img("card-chypre.jpg"),
    subRegions: [
      { name: "Paphos", image: reg("cy-paphos.jpg") },
      { name: "Côte chypriote", image: reg("cy-cote.jpg") },
      { name: "Monts Troodos", image: reg("cy-troodos.jpg") },
    ],
    lifeProjects: ["retraite", "installation", "investissement"],
  },
  {
    slug: "emirats-arabes-unis", name: "Émirats arabes unis", iso: "AE", region: "mena",
    tagline: "Métropoles internationales et infrastructures de pointe.",
    capital: "Abou Dhabi", currency: "AED", euStatus: "Hors UE", lawsSlug: "uae",
    image: img("card-emirats-arabes-unis.jpg"), subRegions: [],
    lifeProjects: ["investissement", "installation", "teletravail"],
  },
  {
    slug: "oman", name: "Oman", iso: "OM", region: "mena",
    tagline: "Un sultanat discret, entre mer, montagnes et désert.",
    capital: "Mascate", currency: "OMR", euStatus: "Hors UE", lawsSlug: "oman",
    image: img("card-oman.jpg"),
    subRegions: [
      { name: "Mascate", image: reg("om-muscat.jpg") },
      { name: "Salalah", image: reg("om-salalah.jpg") },
      { name: "Montagnes d'Oman", image: reg("om-montagnes.jpg") },
    ],
    lifeProjects: ["installation", "investissement"],
  },
  {
    slug: "maroc", name: "Maroc", iso: "MA", region: "mena",
    tagline: "Médinas, océan, montagnes et désert à quelques heures d'Europe.",
    capital: "Rabat", currency: "MAD", euStatus: "Hors UE", lawsSlug: "morocco",
    image: img("card-maroc.jpg"),
    subRegions: [
      { name: "Marrakech", image: reg("ma-marrakech.jpg") },
      { name: "Essaouira", image: reg("ma-essaouira.jpg") },
      { name: "Atlas", image: reg("ma-atlas.jpg") },
    ],
    lifeProjects: ["retraite", "residence-secondaire"],
  },
  {
    slug: "tunisie", name: "Tunisie", iso: "TN", region: "mena",
    tagline: "Méditerranée proche, francophonie et douceur de vivre.",
    capital: "Tunis", currency: "TND", euStatus: "Hors UE", lawsSlug: "tunisia",
    image: img("card-tunisie.jpg"),
    subRegions: [
      { name: "Sidi Bou Saïd", image: reg("tn-sidi.jpg") },
      { name: "Côte tunisienne", image: reg("tn-cote.jpg") },
      { name: "Oasis du Sud", image: reg("tn-oasis.jpg") },
    ],
    lifeProjects: ["retraite", "residence-secondaire"],
  },
  {
    slug: "thailande", name: "Thaïlande", iso: "TH", region: "asia",
    tagline: "Plages, villes animées et art de vivre tropical.",
    capital: "Bangkok", currency: "THB", euStatus: "Hors UE", lawsSlug: "thailand",
    image: img("card-thailande.jpg"), priority: true,
    subRegions: [
      { name: "Bangkok", image: reg("th-bangkok.jpg") },
      { name: "Mer d'Andaman", image: reg("th-andaman.jpg") },
      { name: "Nord de la Thaïlande", image: reg("th-nord.jpg") },
    ],
    lifeProjects: ["retraite", "teletravail", "residence-secondaire"],
  },
  {
    slug: "indonesie", name: "Indonésie", iso: "ID", region: "asia",
    tagline: "Dix îles comparées : Bali, Lombok, Gili, Sumba, Sumbawa, Flores, Java, Sumatra, Sulawesi, Raja Ampat.",
    capital: "Jakarta", currency: "IDR", euStatus: "Hors UE", lawsSlug: "indonesia",
    image: img("card-bali.jpg"), priority: true,
    subRegions: [
      { name: "Bali – Uluwatu", image: reg("ba-uluwatu.jpg") },
      { name: "Bali – Rizières", image: reg("ba-rizieres.jpg") },
      { name: "Lombok", image: reg("isl-lombok-1.jpg") },
      { name: "Raja Ampat", image: reg("isl-raja-ampat-1.jpg") },
    ],
    lifeProjects: ["teletravail", "residence-secondaire", "installation"],
  },
  {
    slug: "philippines", name: "Philippines", iso: "PH", region: "asia",
    tagline: "Un archipel tropical où l'anglais est largement pratiqué.",
    capital: "Manille", currency: "PHP", euStatus: "Hors UE", lawsSlug: "philippines",
    image: img("card-philippines.jpg"),
    subRegions: [
      { name: "Palawan", image: reg("ph-palawan.jpg") },
      { name: "Bohol", image: reg("ph-bohol.jpg") },
      { name: "Manille", image: reg("ph-manille.jpg") },
    ],
    lifeProjects: ["retraite", "teletravail"],
  },
  {
    slug: "cambodge", name: "Cambodge", iso: "KH", region: "asia",
    tagline: "Héritage khmer, fleuve Mékong et côte en développement.",
    capital: "Phnom Penh", currency: "KHR / USD", euStatus: "Hors UE", lawsSlug: "cambodia",
    image: img("card-cambodge.jpg"),
    subRegions: [
      { name: "Phnom Penh", image: reg("kh-phnompenh.jpg") },
      { name: "Angkor", image: reg("kh-angkor.jpg") },
      { name: "Kampot", image: reg("kh-kampot.jpg") },
    ],
    lifeProjects: ["exploration", "teletravail"],
  },
  {
    slug: "malaisie", name: "Malaisie", iso: "MY", region: "asia",
    tagline: "Infrastructures modernes et anglais largement parlé en Asie du Sud-Est.",
    capital: "Kuala Lumpur", currency: "MYR", euStatus: "Hors UE", lawsSlug: "malaysia",
    image: img("card-malaisie.jpg"),
    subRegions: [
      { name: "Kuala Lumpur", image: reg("my-kuala-lumpur.jpg") },
      { name: "Penang", image: reg("my-penang.jpg") },
      { name: "Îles malaisiennes", image: reg("my-iles.jpg") },
    ],
    lifeProjects: ["retraite", "teletravail", "installation"],
  },
  {
    slug: "mexique", name: "Mexique", iso: "MX", region: "americas",
    tagline: "Caraïbes, Pacifique, villes coloniales et capitale culturelle.",
    capital: "Mexico", currency: "MXN", euStatus: "Hors UE", lawsSlug: "mexico",
    image: img("card-mexique.jpg"),
    subRegions: [
      { name: "Yucatán", image: reg("mx-yucatan.jpg") },
      { name: "San Miguel de Allende", image: reg("mx-sanmiguel.jpg") },
      { name: "Los Cabos", image: reg("mx-cabos.jpg") },
    ],
    lifeProjects: ["retraite", "teletravail", "residence-secondaire"],
  },
  {
    slug: "costa-rica", name: "Costa Rica", iso: "CR", region: "americas",
    tagline: "Nature préservée, plages et art de vivre « pura vida ».",
    capital: "San José", currency: "CRC", euStatus: "Hors UE", lawsSlug: "costa-rica",
    image: img("card-costa-rica.jpg"),
    subRegions: [
      { name: "Guanacaste", image: reg("cr-guanacaste.jpg") },
      { name: "Arenal", image: reg("cr-arenal.jpg") },
      { name: "Côtes du Pacifique", image: reg("cr-cotes.jpg") },
    ],
    lifeProjects: ["retraite", "installation", "teletravail"],
  },
  {
    slug: "republique-dominicaine", name: "République dominicaine", iso: "DO", region: "americas",
    tagline: "Soleil des Caraïbes, stations balnéaires et ville coloniale.",
    capital: "Saint-Domingue", currency: "DOP", euStatus: "Hors UE", lawsSlug: "dominican-republic",
    image: img("card-republique-dominicaine.jpg"),
    subRegions: [
      { name: "Côte caraïbe", image: reg("isl-republique-dominicaine-1.jpg") },
      { name: "Villages côtiers", image: reg("isl-republique-dominicaine-2.jpg") },
      { name: "Intérieur des terres", image: reg("isl-republique-dominicaine-3.jpg") },
    ],
    lifeProjects: ["residence-secondaire", "retraite"],
  },
  {
    slug: "panama", name: "Panama", iso: "PA", region: "americas",
    tagline: "Carrefour des Amériques, entre Pacifique et Caraïbes.",
    capital: "Panama", currency: "PAB / USD", euStatus: "Hors UE", lawsSlug: "panama",
    // Pas d'image Panama fournie : visuel générique 2morrow en attendant.
    image: "/images/services/10-abroad-country-flexibility.jpg", subRegions: [],
    lifeProjects: ["retraite", "investissement"],
  },
  {
    slug: "canada", name: "Canada", iso: "CA", region: "americas",
    tagline: "Espace, nature et qualité de vie, du Québec à la Colombie-Britannique.",
    capital: "Ottawa", currency: "CAD", euStatus: "Hors UE", lawsSlug: "canada",
    image: img("card-canada.jpg"),
    subRegions: [
      { name: "Québec", image: reg("ca-quebec.jpg") },
      { name: "Vancouver", image: reg("ca-vancouver.jpg") },
      { name: "Provinces maritimes", image: reg("ca-maritimes.jpg") },
    ],
    lifeProjects: ["installation", "investissement"],
  },
  {
    slug: "saint-kitts-et-nevis", name: "Saint-Kitts-et-Nevis", iso: "KN", region: "americas",
    tagline: "Petite fédération des Caraïbes connue pour son programme de citoyenneté par investissement.",
    capital: "Basseterre", currency: "XCD", euStatus: "Hors UE", lawsSlug: "saint-kitts-and-nevis",
    image: reg("isl-saint-kitts-et-nevis-1.jpg"),
    subRegions: [
      { name: "Saint-Kitts", image: reg("isl-saint-kitts-et-nevis-2.jpg") },
      { name: "Nevis", image: reg("isl-saint-kitts-et-nevis-3.jpg") },
      { name: "Côte caraïbe", image: reg("isl-saint-kitts-et-nevis-4.jpg") },
    ],
    lifeProjects: ["investissement", "residence-secondaire"],
  },
];

export function getDestination(slug: string): Destination | undefined {
  return DESTINATIONS.find((d) => d.slug === slug);
}

/** URL de la page « Lois immobilières » du pays (ou de l'index si le pays n'a pas de page dédiée). */
export function lawsUrl(d: Pick<Destination, "lawsSlug">): string {
  return d.lawsSlug ? `${LAWS_BASE_URL}/destinations/${d.lawsSlug}.html` : LAWS_INDEX_URL;
}

export const PRIORITY = DESTINATIONS.filter((d) => d.priority);

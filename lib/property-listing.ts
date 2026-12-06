export interface Property {
  id: number;
  title: string;
  location: string;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  type: string;
  lifestyle: string[];
  image: string;
  currency?: string;
  verified: boolean;
  available: boolean;
  matchScore: number;
  matchLabel: string;
  features: string[];
  documents: number;
  coordinates: { lat: number; lng: number };
}

export interface ApiProperty {
  id: number;
  classification?: {
    sub_type?: string | null;
    listing_status?: string | null;
  };
  title?: string | null;
  description?: string | null;
  pricing?: {
    price?: number | string | null;
    currency?: string | null;
  };
  location?: {
    address_line_1?: string | null;
    address_line_2?: string | null;
    city?: string | null;
    state?: string | null;
    country?: string | null;
    district?: string | null;
    coordinates?: {
      latitude?: number | string | null;
      longitude?: number | string | null;
    };
  };
  dimensions?: {
    living_area?: number | string | null;
    gross_floor_area?: number | string | null;
    bedrooms?: number | string | null;
    bathrooms?: number | string | null;
  };
  media?: {
    main_photo?: string | null;
  };
  documents?: Record<string, string | null>;
}

const toNumber = (value: number | string | null | undefined, fallback = 0) => {
  const parsed = typeof value === "number" ? value : Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
};

export function mapApiProperty(property: ApiProperty): Property {
  const location = property.location;
  const locationParts = [
    location?.address_line_1,
    location?.city,
    location?.district,
    location?.state,
    location?.country,
  ].filter(Boolean);
  const documentCount = Object.values(property.documents || {}).filter(Boolean).length;

  return {
    id: property.id,
    title: property.title?.trim() || `Property ${property.id}`,
    location: locationParts.join(", ") || "Location not specified",
    price: toNumber(property.pricing?.price),
    area: toNumber(property.dimensions?.living_area) || toNumber(property.dimensions?.gross_floor_area),
    bedrooms: toNumber(property.dimensions?.bedrooms),
    bathrooms: toNumber(property.dimensions?.bathrooms),
    type: property.classification?.sub_type?.trim() || "Property",
    lifestyle: [
      property.location?.city,
      property.location?.district,
      property.classification?.sub_type,
    ].filter((item): item is string => Boolean(item)).slice(0, 3),
    image: property.media?.main_photo || "",
    currency: property.pricing?.currency || "EUR",
    verified: documentCount > 0,
    available: property.classification?.listing_status?.toLowerCase() === "published",
    matchScore: 90,
    matchLabel: "Available property",
    features: property.description
      ? property.description.split(/\n+/).filter(Boolean).slice(0, 3)
      : [
          property.location?.city ? `In ${property.location.city}` : "Great location",
          property.classification?.sub_type || "Residential property",
        ],
    documents: documentCount,
    coordinates: {
      lat: toNumber(location?.coordinates?.latitude, 46.8182),
      lng: toNumber(location?.coordinates?.longitude, 8.2275),
    },
  };
}

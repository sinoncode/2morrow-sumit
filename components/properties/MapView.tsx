"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { Loader2, MapPin } from "lucide-react";

import {
  createPropertyMarkerIcon,
  GOOGLE_MAPS_STYLES,
  type GoogleMapInstance,
  type GoogleMapsGeocoder,
  type GoogleMapsInfoWindow,
  type GoogleMapsLatLng,
  type GoogleMapsMarker,
} from "@/components/common/google-maps";
import type { Property } from "@/lib/property-listing";

interface MapViewProps {
  properties: Property[];
}

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
const DEFAULT_CENTER = { lat: 38.1912, lng: -0.5556 };
const geocodeCache = new Map<string, GoogleMapsLatLng>();
const activeGeocodeRequests = new Map<
  string,
  Promise<GoogleMapsLatLng | null>
>();

interface ResolvedPropertyLocation {
  property: Property;
  position: GoogleMapsLatLng;
  approximate: boolean;
}

function isValidCoordinates(
  coordinates: GoogleMapsLatLng | undefined
): coordinates is GoogleMapsLatLng {
  return Boolean(
    coordinates &&
      Number.isFinite(coordinates.lat) &&
      Number.isFinite(coordinates.lng) &&
      coordinates.lat >= -90 &&
      coordinates.lat <= 90 &&
      coordinates.lng >= -180 &&
      coordinates.lng <= 180 &&
      (coordinates.lat !== 0 || coordinates.lng !== 0)
  );
}

function geocodeKey(property: Property) {
  return `${property.geocodingQuery?.trim().toLocaleLowerCase() ?? ""}|${property.geocodingCountry?.trim().toUpperCase() ?? ""}`;
}

function geocodePropertyLocation(
  geocoder: GoogleMapsGeocoder,
  property: Property
) {
  const query = property.geocodingQuery?.trim();
  if (!query) return Promise.resolve(null);

  const key = geocodeKey(property);
  const cached = geocodeCache.get(key);
  if (cached) return Promise.resolve(cached);

  const activeRequest = activeGeocodeRequests.get(key);
  if (activeRequest) return activeRequest;

  const request = new Promise<GoogleMapsLatLng | null>((resolve) => {
    try {
      geocoder.geocode(
        {
          address: query,
          ...(property.geocodingCountry
            ? {
                componentRestrictions: {
                  country: property.geocodingCountry,
                },
              }
            : {}),
        },
        (results, status) => {
          const location =
            status === "OK" ? results?.[0]?.geometry.location : undefined;
          if (!location) {
            console.warn("Google Maps could not locate a property area:", status);
            resolve(null);
            return;
          }

          const coordinates = {
            lat: location.lat(),
            lng: location.lng(),
          };
          if (!isValidCoordinates(coordinates)) {
            console.warn("Google Maps returned invalid property coordinates.");
            resolve(null);
            return;
          }

          geocodeCache.set(key, coordinates);
          resolve(coordinates);
        }
      );
    } catch (error) {
      console.error("Google Maps geocoding request failed:", error);
      resolve(null);
    }
  });

  activeGeocodeRequests.set(key, request);
  return request.finally(() => activeGeocodeRequests.delete(key));
}

async function resolvePropertyLocations(
  properties: Property[],
  geocoder: GoogleMapsGeocoder
) {
  const uniqueQueries = new Map<string, Property>();
  for (const property of properties) {
    if (isValidCoordinates(property.coordinates) || !property.geocodingQuery) {
      continue;
    }
    uniqueQueries.set(geocodeKey(property), property);
  }

  const queries = [...uniqueQueries.entries()];
  const queryResults = new Map<string, GoogleMapsLatLng | null>();
  let nextQueryIndex = 0;
  const workerCount = Math.min(4, queries.length);

  await Promise.all(
    Array.from({ length: workerCount }, async () => {
      while (nextQueryIndex < queries.length) {
        const query = queries[nextQueryIndex++];
        if (!query) return;
        const [key, property] = query;
        queryResults.set(key, await geocodePropertyLocation(geocoder, property));
      }
    })
  );

  return properties.flatMap((property): ResolvedPropertyLocation[] => {
    if (isValidCoordinates(property.coordinates)) {
      return [{ property, position: property.coordinates, approximate: false }];
    }
    const position = queryResults.get(geocodeKey(property));
    return position
      ? [{ property, position, approximate: true }]
      : [];
  });
}

function formatPrice(property: Property) {
  const formattedPrice = property.price.toLocaleString();
  return property.currency && property.currency !== "EUR"
    ? `${property.currency} ${formattedPrice}`
    : `€${formattedPrice}`;
}

function createPropertyPreview(
  property: Property,
  approximate: boolean
) {
  const card = document.createElement("a");
  card.href = `/property-details?id=${encodeURIComponent(String(property.id))}`;
  card.className =
    "block w-64 rounded-xl bg-white p-3 text-left no-underline shadow-lg transition hover:shadow-xl";
  card.setAttribute("aria-label", `View details for ${property.title}`);

  const title = document.createElement("p");
  title.className = "line-clamp-2 text-sm font-semibold text-slate-900";
  title.textContent = property.title;

  if (approximate) {
    const locationAccuracy = document.createElement("p");
    locationAccuracy.className = "mb-1 text-[11px] font-medium text-amber-700";
    locationAccuracy.textContent = "Approximate area location";
    card.append(locationAccuracy);
  }

  const location = document.createElement("p");
  location.className = "mt-1 flex items-center gap-1 text-xs text-slate-500";
  location.textContent = property.location;

  const price = document.createElement("p");
  price.className = "mt-2 text-base font-bold text-sky-700";
  price.textContent = formatPrice(property);

  const features = document.createElement("p");
  features.className = "mt-1 text-xs text-slate-600";
  features.textContent = [
    property.bedrooms ? `${property.bedrooms} beds` : null,
    property.area ? `${property.area} m²` : null,
    property.type,
  ]
    .filter(Boolean)
    .join(" · ");

  card.append(title, location, price, features);
  return card;
}

function createLocationPreview(locations: ResolvedPropertyLocation[]) {
  const container = document.createElement("div");
  container.className = "max-h-80 w-72 overflow-y-auto p-1";

  if (locations.length > 1) {
    const heading = document.createElement("p");
    heading.className = "mb-2 px-2 text-xs font-semibold text-slate-600";
    heading.textContent = `${locations.length} properties in this area`;
    container.append(heading);
  }

  const cards = document.createElement("div");
  cards.className = "space-y-2";
  locations.forEach(({ property, approximate }) => {
    cards.append(createPropertyPreview(property, approximate));
  });
  container.append(cards);
  return container;
}

export default function MapView({ properties }: MapViewProps) {
  const router = useRouter();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<GoogleMapInstance | null>(null);
  const markersRef = useRef<GoogleMapsMarker[]>([]);
  const markerListenersRef = useRef<Array<{ remove: () => void }>>([]);
  const infoWindowsRef = useRef<GoogleMapsInfoWindow[]>([]);
  const mapListenersRef = useRef<Array<{ remove: () => void }>>([]);
  const activeInfoWindowRef = useRef<GoogleMapsInfoWindow | null>(null);
  const [apiReady, setApiReady] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [locationsReady, setLocationsReady] = useState(false);
  const [mappedCount, setMappedCount] = useState(0);
  const [approximateCount, setApproximateCount] = useState(0);
  const [unlocatedCount, setUnlocatedCount] = useState(0);
  const [mapError, setMapError] = useState(
    GOOGLE_MAPS_API_KEY
      ? null
      : "Google Maps API key is missing. Set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY."
  );

  const handleScriptReady = useCallback(() => {
    if (!window.google?.maps) {
      setMapError("Google Maps could not be initialized.");
      return;
    }

    setApiReady(true);
    setMapError(null);
  }, []);

  useEffect(() => {
    if (!apiReady || !mapContainerRef.current || mapRef.current || !window.google) {
      return;
    }

    const map = new window.google.maps.Map(mapContainerRef.current, {
      center: DEFAULT_CENTER,
      zoom: 12,
      minZoom: 1,
      maxZoom: 18,
      styles: GOOGLE_MAPS_STYLES,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      zoomControl: true,
      clickableIcons: false,
      gestureHandling: "cooperative",
    });

    mapRef.current = map;
    mapListenersRef.current = [
      map.addListener("idle", () => setMapLoaded(true)),
      map.addListener("click", () => {
        activeInfoWindowRef.current?.close();
        activeInfoWindowRef.current = null;
      }),
    ];

    return () => {
      mapListenersRef.current.forEach((listener) => listener.remove());
      markerListenersRef.current.forEach((listener) => listener.remove());
      infoWindowsRef.current.forEach((infoWindow) => infoWindow.close());
      markersRef.current.forEach((marker) => marker.setMap(null));
      mapListenersRef.current = [];
      markerListenersRef.current = [];
      infoWindowsRef.current = [];
      markersRef.current = [];
      activeInfoWindowRef.current = null;
      mapRef.current = null;
    };
  }, [apiReady]);

  useEffect(() => {
    const map = mapRef.current;
    const mapsApi = window.google?.maps;
    if (!map || !mapsApi) return;

    let cancelled = false;
    setLocationsReady(false);
    setMappedCount(0);
    setApproximateCount(0);
    setUnlocatedCount(0);

    markerListenersRef.current.forEach((listener) => listener.remove());
    infoWindowsRef.current.forEach((infoWindow) => infoWindow.close());
    markersRef.current.forEach((marker) => marker.setMap(null));
    markerListenersRef.current = [];
    infoWindowsRef.current = [];
    markersRef.current = [];
    activeInfoWindowRef.current = null;

    const renderResolvedLocations = (
      locations: ResolvedPropertyLocation[]
    ) => {
      if (cancelled) return;

      setMappedCount(locations.length);
      setApproximateCount(
        locations.filter((location) => location.approximate).length
      );
      setUnlocatedCount(properties.length - locations.length);

      const locationGroups = new Map<string, ResolvedPropertyLocation[]>();
      locations.forEach((location) => {
        const key = `${location.position.lat.toFixed(5)},${location.position.lng.toFixed(5)}`;
        const group = locationGroups.get(key) ?? [];
        group.push(location);
        locationGroups.set(key, group);
      });

      const groups = [...locationGroups.values()];
      if (groups.length === 0) {
        map.setCenter(DEFAULT_CENTER);
        map.setZoom(5);
        setLocationsReady(true);
        return;
      }

      const bounds = new mapsApi.LatLngBounds();
      groups.forEach((group) => {
        const position = group[0].position;
        bounds.extend(position);

        const marker = new mapsApi.Marker({
          map,
          position,
          title:
            group.length === 1
              ? `${group[0].property.title}. Click to view details.`
              : `${group.length} properties in this area. Hover to preview listings.`,
          icon: createPropertyMarkerIcon(mapsApi, group.length),
        });
        const infoWindow = new mapsApi.InfoWindow({
          content: createLocationPreview(group),
          disableAutoPan: true,
        });

        markerListenersRef.current.push(
          marker.addListener("mouseover", () => {
            activeInfoWindowRef.current?.close();
            activeInfoWindowRef.current = infoWindow;
            infoWindow.open({ map, anchor: marker });
          }),
          marker.addListener("click", () => {
            if (group.length === 1) {
              router.push(
                `/property-details?id=${encodeURIComponent(String(group[0].property.id))}`
              );
              return;
            }

            activeInfoWindowRef.current?.close();
            activeInfoWindowRef.current = infoWindow;
            infoWindow.open({ map, anchor: marker });
          })
        );
        markersRef.current.push(marker);
        infoWindowsRef.current.push(infoWindow);
      });

      if (groups.length === 1) {
        map.setCenter(groups[0][0].position);
        map.setZoom(groups[0][0].approximate ? 11 : 14);
      } else {
        map.fitBounds(bounds, 56);
      }
      setLocationsReady(true);
    };

    const geocoder = new mapsApi.Geocoder();
    void resolvePropertyLocations(properties, geocoder)
      .then(renderResolvedLocations)
      .catch((error: unknown) => {
        if (cancelled) return;
        console.error("Unable to resolve property map locations:", error);
        setUnlocatedCount(properties.length);
        setLocationsReady(true);
      });

    return () => {
      cancelled = true;
    };
  }, [apiReady, properties, router]);

  return (
    <div className="relative h-[360px] min-w-0 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm sm:h-[480px] lg:h-[calc(100vh-9rem)] lg:min-h-[500px] lg:max-h-[760px]">
      {GOOGLE_MAPS_API_KEY && (
        <Script
          id="google-maps-api"
          src={`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_MAPS_API_KEY)}&v=weekly`}
          strategy="afterInteractive"
          onReady={handleScriptReady}
          onError={() =>
            setMapError(
              "Google Maps failed to load. Check the API key and Maps JavaScript API settings."
            )
          }
        />
      )}

      <div
        ref={mapContainerRef}
        className="absolute inset-0"
        role="region"
        aria-label="Map of matching properties"
      />

      {(!mapLoaded || !locationsReady) && !mapError && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white/90 text-sm text-slate-600">
          <Loader2 className="h-6 w-6 animate-spin text-sky-600" />
          Loading map and property locations...
        </div>
      )}

      {mapLoaded && locationsReady && !mapError && (
        <div className="pointer-events-none absolute left-4 top-4 z-10 max-w-[calc(100%-5rem)] rounded-lg border border-slate-200 bg-white/95 px-3 py-2 shadow-sm">
          <p className="text-xs font-semibold text-slate-800">
            {mappedCount} {mappedCount === 1 ? "property" : "properties"} on map
          </p>
          {approximateCount > 0 && (
            <p className="mt-1 text-[11px] text-amber-700">
              {approximateCount} shown at approximate area centers
            </p>
          )}
          {unlocatedCount > 0 && (
            <p className="mt-1 text-[11px] text-slate-500">
              {unlocatedCount} {unlocatedCount === 1 ? "property" : "properties"} could not be located
            </p>
          )}
        </div>
      )}

      {mapError && (
        <div
          className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-slate-50 px-6 text-center text-sm text-slate-600"
          role="alert"
        >
          <MapPin className="h-6 w-6 text-sky-600" />
          <span>{mapError}</span>
        </div>
      )}
    </div>
  );
}

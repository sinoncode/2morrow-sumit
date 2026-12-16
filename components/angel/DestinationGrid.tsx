"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Script from "next/script";
import { Loader2, MapPin } from "lucide-react";
import Reveal from "./Reveal";
import {
  GOOGLE_MAPS_STYLES,
  type GoogleMapInstance,
  type GoogleMapsLatLng,
  type GoogleMapsMarker,
} from "@/components/common/google-maps";

type Status = "available" | "request" | "development";
type Destination = {
  name: string;
  desc: string;
  status: Status;
  img: string;
  coordinates?: GoogleMapsLatLng;
};

const destinations: Destination[] = [
  { name: "Spain", desc: "Relaxed cities, coastal living and a relaxed lifestyle.", status: "available", img: "photo-1558642084-fd07fae5282e", coordinates: { lat: 40.4168, lng: -3.7038 } },
  { name: "Portugal", desc: "Authentic communities and exceptional quality of life.", status: "available", img: "photo-1555881400-74d7acaacd8b", coordinates: { lat: 38.7223, lng: -9.1393 } },
  { name: "Greece", desc: "Island culture and a unique way of life.", status: "request", img: "photo-1533105079780-92b9be482077", coordinates: { lat: 37.9838, lng: 23.7275 } },
  { name: "France", desc: "Iconic locations and diverse lifestyles.", status: "available", img: "photo-1502602898657-3e91760cbb34", coordinates: { lat: 48.8566, lng: 2.3522 } },
  { name: "Italy", desc: "History, culinary and a strong sense of belonging.", status: "request", img: "photo-1514890547357-a9ee288728e0", coordinates: { lat: 41.9028, lng: 12.4964 } },
  { name: "Other destinations", desc: "Our network is expanding across europe. New destinations joining soon.", status: "development", img: "" },
];
const mappedDestinations = destinations.filter(
  (destination): destination is Destination & { coordinates: GoogleMapsLatLng } =>
    destination.coordinates !== undefined
);
const filters: { key: Status | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "available", label: "Local support available" },
  { key: "request", label: "Available by request" },
  { key: "development", label: "Network in development" },
];
const badge: Record<Status, [string, string]> = {
  available: ["badge--ok", "LOCAL SUPPORT AVAILABLE"],
  request: ["badge--req", "AVAILABLE BY REQUEST"],
  development: ["badge--dev", "NETWORK IN DEVELOPMENT"],
};

export default function DestinationGrid() {
  const [status, setStatus] = useState<Status | "all">("all");
  const [q, setQ] = useState("");
  const list = useMemo(
    () => destinations.filter((d) =>
      (status === "all" || d.status === status) &&
      d.name.toLowerCase().includes(q.trim().toLowerCase())),
    [status, q]
  );
  const handleMapPick = useCallback((name: string) => {
    setQ((current) => (current === name ? "" : name));
  }, []);

  return (
    <section className="section" id="destinations" style={{backgroundColor: "#f8fafc", paddingTop: "6rem", paddingBottom: "6rem"}}>
      <div className="container max-w-[1180px]">
        <Reveal><p className="eyebrow mb-4 uppercase tracking-[0.18em]">Local support, wherever you are headed</p></Reveal>
        <Reveal delay={0.05}><h2 className="h2 max-w-[760px] !text-[clamp(2.2rem,4vw,3.8rem)] !leading-[1.05] text-[#12314f]">Find local support in your destination</h2></Reveal>
        <Reveal delay={0.08}>
          <p className="lead" style={{ marginTop: "0.5rem" }}>Explore our current locations. More destinations are joining soon.</p>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="filterbar" role="group" aria-label="Filter destinations">
            {filters.map((f) => (
              <button key={f.key} className={`chip ${status === f.key ? "active" : ""}`}
                onClick={() => setStatus(f.key)} aria-pressed={status === f.key}>
                {f.label}
              </button>
            ))}
            <input className="search" placeholder="Search a destination…" value={q}
              onChange={(e) => setQ(e.target.value)} aria-label="Search destinations" />
          </div>
        </Reveal>

        <div className="dest-grid">
          <Reveal className="dest dest__map" delay={0.1}>
            <DestinationGoogleMap
              pins={mappedDestinations}
              onPick={handleMapPick}
              active={q}
            />
          </Reveal>
          {list.map((d, i) => (
            <article className="card dest" key={d.name} style={{ animationDelay: `${i * 0.06}s` }}>
              {d.img && <div className="dest__img" style={{ backgroundImage: `url(https://images.unsplash.com/${d.img}?auto=format&fit=crop&w=700&q=60)` }} />}
              <div className="dest__body">
                <h4>{d.name}</h4>
                <p>{d.desc}</p>
                <span className={`badge ${badge[d.status][0]}`}>{badge[d.status][1]}</span>
              </div>
            </article>
          ))}
          {list.length === 0 && <div className="empty">No destinations match your filter. Try clearing the search.</div>}
        </div>
      </div>
    </section>
  );
}

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

function DestinationGoogleMap({
  pins,
  onPick,
  active,
}: {
  pins: (Destination & { coordinates: GoogleMapsLatLng })[];
  onPick: (name: string) => void;
  active: string;
}) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<GoogleMapInstance | null>(null);
  const markersRef = useRef<GoogleMapsMarker[]>([]);
  const onPickRef = useRef(onPick);
  const [apiReady, setApiReady] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState(
    GOOGLE_MAPS_API_KEY
      ? null
      : "Google Maps API key is missing. Set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY."
  );

  useEffect(() => {
    onPickRef.current = onPick;
  }, [onPick]);

  const handleScriptReady = useCallback(() => {
    if (!window.google?.maps) {
      setMapError("Google Maps could not be initialized.");
      return;
    }

    setMapError(null);
    setApiReady(true);
  }, []);

  useEffect(() => {
    if (!apiReady || !mapContainerRef.current || !window.google?.maps) return;

    const maps = window.google.maps;
    const map = new maps.Map(mapContainerRef.current, {
      center: { lat: 43.5, lng: 7.5 },
      zoom: 4,
      minZoom: 3,
      maxZoom: 12,
      styles: [
        ...GOOGLE_MAPS_STYLES,
        {
          featureType: "administrative.country",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
        {
          featureType: "administrative.locality",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
      ],
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: true,
      clickableIcons: false,
      gestureHandling: "cooperative",
    });
    const bounds = new maps.LatLngBounds();

    mapRef.current = map;
    markersRef.current = pins.map((destination) => {
      bounds.extend(destination.coordinates);
      const marker = new maps.Marker({
        map,
        position: destination.coordinates,
        title: destination.name,
        label: {
          text: destination.name,
          color: "#12314f",
          fontSize: "12px",
          fontWeight: "600",
        },
      });
      marker.addListener("click", () => onPickRef.current(destination.name));
      return marker;
    });
    const idleListener = map.addListener("idle", () => setMapLoaded(true));
    map.fitBounds(bounds, 48);

    return () => {
      idleListener.remove();
      markersRef.current.forEach((marker) => marker.setMap(null));
      markersRef.current = [];
      mapRef.current = null;
    };
  }, [apiReady, pins]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || !mapLoaded) return;

    const selected = pins.find(
      (destination) =>
        destination.name.toLowerCase() === active.trim().toLowerCase()
    );
    if (selected) {
      map.setCenter(selected.coordinates);
      map.setZoom(5);
      return;
    }

    const maps = window.google?.maps;
    if (!maps) return;

    const bounds = new maps.LatLngBounds();
    pins.forEach((destination) => bounds.extend(destination.coordinates));
    map.fitBounds(bounds, 48);
  }, [active, mapLoaded, pins]);

  return (
    <div className="destination-grid-map">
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
        className="destination-grid-map__canvas"
        role="region"
        aria-label="Interactive Google map showing all available destinations in Europe"
      />

      {!mapLoaded && !mapError && (
        <div className="destination-grid-map__message" role="status">
          <Loader2 className="animate-spin" size={28} />
          <span>Loading destination map...</span>
        </div>
      )}

      {mapError && (
        <div className="destination-grid-map__message" role="alert">
          <MapPin size={28} />
          <span>{mapError}</span>
        </div>
      )}
    </div>
  );
}

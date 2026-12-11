"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ComponentType } from "react";
import Script from "next/script";
import { motion } from "framer-motion";
import { ArrowRight, House, Loader2 } from "lucide-react";

import {
  createPropertyMarkerIcon,
  GOOGLE_MAPS_STYLES,
  type GoogleMapInstance,
  type GoogleMapsMarker,
} from "@/components/common/google-maps";

interface Place {
  name: string;
  distance: string;
  icon: ComponentType<{ className?: string }>;
}

interface Category {
  category: string;
  places: Place[];
}

interface LifeAroundPropertyProps {
  nearbyPlaces: Category[];
  coordinates: { lat: number; lng: number };
}

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

export default function LifeAroundProperty({
  nearbyPlaces,
  coordinates,
}: LifeAroundPropertyProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<GoogleMapInstance | null>(null);
  const markerRef = useRef<GoogleMapsMarker | null>(null);
  const idleListenerRef = useRef<{ remove: () => void } | null>(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState(
    GOOGLE_MAPS_API_KEY
      ? null
      : "Google Maps API key is missing. Set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY."
  );

  const handleMapReady = useCallback(() => {
    if (mapRef.current) return;
    if (!window.google?.maps || !mapContainerRef.current) {
      setMapError("Google Maps could not be initialized.");
      return;
    }

    const map = new window.google.maps.Map(mapContainerRef.current, {
      center: coordinates,
      zoom: 15,
      minZoom: 2,
      maxZoom: 20,
      styles: GOOGLE_MAPS_STYLES,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      zoomControl: true,
      clickableIcons: false,
      gestureHandling: "cooperative",
    });

    mapRef.current = map;
    markerRef.current = new window.google.maps.Marker({
      map,
      position: coordinates,
      title: "Property location",
      icon: createPropertyMarkerIcon(window.google.maps),
    });

    idleListenerRef.current = map.addListener("idle", () => setMapLoaded(true));
    setMapError(null);
  }, [coordinates]);

  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;
    if (!map || !marker) return;

    marker.setPosition(coordinates);
    map.panTo(coordinates);
  }, [coordinates]);

  useEffect(
    () => () => {
      idleListenerRef.current?.remove();
      markerRef.current?.setMap(null);
      idleListenerRef.current = null;
      markerRef.current = null;
      mapRef.current = null;
    },
    []
  );

  const locationQuery = `${coordinates.lat},${coordinates.lng}`;
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(locationQuery)}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="rounded-2xl bg-white p-6 shadow-sm"
    >
      <h3 className="mb-2 text-xl font-bold text-gray-900">
        Life around the property
      </h3>
      <p className="mb-6 text-sm text-gray-600">
        Everything you need, close by.
      </p>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {nearbyPlaces.map((category, catIndex) => (
          <motion.div
            key={category.category}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: catIndex * 0.1 }}
          >
            <h4 className="mb-3 flex items-center gap-2 font-semibold text-gray-900">
              {category.places[0] &&
                (() => {
                  const CategoryIcon = category.places[0].icon;
                  return <CategoryIcon className="h-4 w-4 text-sky-500" />;
                })()}
              {category.category}
            </h4>
            <ul className="space-y-2">
              {category.places.map((place) => (
                <li
                  key={place.name}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="text-gray-600">{place.name}</span>
                  <span className="shrink-0 font-medium text-sky-600">
                    {place.distance}
                  </span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>

      <div className="relative mt-6 h-64 overflow-hidden rounded-xl border border-slate-200 bg-slate-100 shadow-sm sm:h-72">
        {GOOGLE_MAPS_API_KEY && (
          <Script
            id="google-maps-api"
            src={`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_MAPS_API_KEY)}&v=weekly`}
            strategy="afterInteractive"
            onReady={handleMapReady}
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
          aria-label="Map showing the property location"
        />

        {!mapLoaded && !mapError && (
          <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-white/90 text-sm text-slate-600">
            <Loader2 className="h-6 w-6 animate-spin text-sky-600" />
            Loading map...
          </div>
        )}

        {mapError && (
          <div
            className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-slate-50 px-6 text-center text-sm text-slate-600"
            role="alert"
          >
            <House className="h-6 w-6 text-emerald-500" />
            <span>{mapError}</span>
          </div>
        )}

        <a
          href={googleMapsUrl}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-4 right-4 z-20 inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-md transition-colors hover:bg-slate-50"
        >
          View in Google Maps
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </motion.div>
  );
}

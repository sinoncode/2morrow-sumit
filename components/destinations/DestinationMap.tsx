"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import Script from "next/script";
import { motion } from "framer-motion";
import { Download, Loader2, MapPin, Minus, Plus, RotateCcw } from "lucide-react";

import {
  GOOGLE_MAPS_STYLES,
  type GoogleMapInstance,
  type GoogleMapsMarker,
} from "@/components/common/google-maps";
import "./destinationmap.css";

export interface Destination {
  id: string;
  name: string;
  center: [number, number];
  zoom: number;
  ebook: string;
}

interface DestinationMapProps {
  destination: Destination;
}

const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;

export default function DestinationMap({
  destination,
}: DestinationMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<GoogleMapInstance | null>(null);
  const markerRef = useRef<GoogleMapsMarker | null>(null);
  const [apiReady, setApiReady] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState(
    GOOGLE_MAPS_API_KEY
      ? null
      : "Google Maps API key is missing. Set NEXT_PUBLIC_GOOGLE_MAPS_API_KEY."
  );
  const [isMoving, setIsMoving] = useState(false);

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

    const position = {
      lat: destination.center[1],
      lng: destination.center[0],
    };
    const map = new window.google.maps.Map(mapContainerRef.current, {
      center: position,
      zoom: destination.zoom,
      minZoom: 2,
      maxZoom: 16,
      styles: GOOGLE_MAPS_STYLES,
      mapTypeControl: false,
      streetViewControl: false,
      fullscreenControl: false,
      clickableIcons: false,
      gestureHandling: "cooperative",
    });

    mapRef.current = map;
    markerRef.current = new window.google.maps.Marker({
      map,
      position,
      title: destination.name,
    });

    const idleListener = map.addListener("idle", () => {
      setMapLoaded(true);
      setIsMoving(false);
    });

    return () => {
      idleListener.remove();
      markerRef.current?.setMap(null);
      markerRef.current = null;
      mapRef.current = null;
    };
    // The map is initialized once; later destination changes are handled below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [apiReady]);

  useEffect(() => {
    const map = mapRef.current;
    const marker = markerRef.current;

    if (!map || !marker || !mapLoaded) return;

    const position = {
      lat: destination.center[1],
      lng: destination.center[0],
    };

    setIsMoving(true);
    marker.setPosition(position);
    marker.setTitle(destination.name);
    map.setZoom(destination.zoom);
    map.panTo(position);
  }, [destination, mapLoaded]);

  const handleZoomIn = useCallback(() => {
    const map = mapRef.current;
    if (map) map.setZoom((map.getZoom() ?? 2) + 1);
  }, []);

  const handleZoomOut = useCallback(() => {
    const map = mapRef.current;
    if (map) map.setZoom((map.getZoom() ?? 2) - 1);
  }, []);

  const handleReset = useCallback(() => {
    const map = mapRef.current;
    if (!map) return;

    const position = {
      lat: destination.center[1],
      lng: destination.center[0],
    };
    setIsMoving(true);
    map.setZoom(destination.zoom);
    map.panTo(position);
  }, [destination]);

  return (
    <div className="destination-map">
      {GOOGLE_MAPS_API_KEY && (
        <Script
          id="google-maps-api"
          src={`https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(GOOGLE_MAPS_API_KEY)}&v=weekly`}
          strategy="afterInteractive"
          onReady={handleScriptReady}
          onError={() => setMapError("Google Maps failed to load. Check the API key and Maps JavaScript API settings.")}
        />
      )}

      <div
        ref={mapContainerRef}
        className="destination-map__canvas"
        role="region"
        aria-label={`Map showing ${destination.name}`}
      />

      {!mapLoaded && !mapError && (
        <div className="destination-map__loading">
          <Loader2 className="animate-spin" size={30} />
          <span>Loading destination map...</span>
        </div>
      )}

      {mapError && (
        <div className="destination-map__error" role="status">
          <MapPin size={28} />
          <p>{mapError}</p>
        </div>
      )}

      {mapLoaded && (
        <>
          <motion.div
            key={destination.id}
            initial={{ opacity: 0, y: 25, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="destination-map__hero"
          >
            <h2>{destination.name}</h2>
          </motion.div>

          <motion.a
            key={`ebook-${destination.id}`}
            href={destination.ebook}
            download
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2 }}
            whileHover={{ scale: 1.06, y: -4 }}
            whileTap={{ scale: 0.96 }}
            className="destination-map__download"
          >
            <span>Download E-Book</span>
            <Download size={16} />
          </motion.a>

          <div className="destination-map__controls">
            <button type="button" onClick={handleZoomIn} aria-label="Zoom in">
              <Plus size={19} />
            </button>
            <button type="button" onClick={handleZoomOut} aria-label="Zoom out">
              <Minus size={19} />
            </button>
            <div className="destination-map__control-divider" />
            <button type="button" onClick={handleReset} aria-label="Reset map">
              <RotateCcw size={17} />
            </button>
          </div>

          <div
            className={`destination-map__moving ${isMoving ? "is-visible" : ""}`}
            aria-live="polite"
          >
            <Loader2 size={14} className="animate-spin" />
            Exploring {destination.name}
          </div>
        </>
      )}
    </div>
  );
}

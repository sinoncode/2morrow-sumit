"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import "./destinationmap.css";
import { motion } from "framer-motion";

import { Download, MapPin, Plus, Minus, RotateCcw, Loader2 } from "lucide-react";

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

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;

export default function DestinationMap({
  destination,
}: DestinationMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<mapboxgl.Map | null>(null);

  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapError, setMapError] = useState<string | null>(
    MAPBOX_TOKEN ? null : "Mapbox access token is missing."
  );
  const [isMoving, setIsMoving] = useState(false);

  /*
   * Initialize the map only once.
   */
  useEffect(() => {
     if (!mapContainerRef.current || mapRef.current || !MAPBOX_TOKEN) return;

    mapboxgl.accessToken = MAPBOX_TOKEN;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,

      style: "mapbox://styles/mapbox/dark-v11",

      center: destination.center,
      zoom: destination.zoom,

      minZoom: 2,
      maxZoom: 16,

      pitch: 0,
      bearing: 0,

      attributionControl: true,

      antialias: true,
    });

    mapRef.current = map;

    map.addControl(
      new mapboxgl.NavigationControl({
        showCompass: true,
        showZoom: false,
        visualizePitch: false,
      }),
      "top-right"
    );

    map.on("load", () => {
      setMapLoaded(true);
      setMapError(null);
    });

    map.on("movestart", () => {
      setIsMoving(true);
    });

    map.on("moveend", () => {
      setIsMoving(false);
    });

    map.on("error", (event) => {
      console.error("Mapbox error:", event.error);
    });

    return () => {
      map.remove();
      mapRef.current = null;
    };

    // Map initialization should happen only once.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /*
   * Move the existing map when the selected destination changes.
   */
  useEffect(() => {
    const map = mapRef.current;

    if (!map || !mapLoaded) return;

    map.flyTo({
      center: destination.center,
      zoom: destination.zoom,
      bearing: 0,
      pitch: 0,
      duration: 2200,
      essential: true,
      curve: 1.4,
      speed: 0.8,
    });
  }, [destination, mapLoaded]);

  /*
   * Zoom controls.
   */
  const handleZoomIn = useCallback(() => {
    mapRef.current?.zoomIn({ duration: 400 });
  }, []);

  const handleZoomOut = useCallback(() => {
    mapRef.current?.zoomOut({ duration: 400 });
  }, []);

  /*
   * Reset map to selected country.
   */
  const handleReset = useCallback(() => {
    if (!mapRef.current) return;

    mapRef.current.flyTo({
      center: destination.center,
      zoom: destination.zoom,
      bearing: 0,
      pitch: 0,
      duration: 1200,
      essential: true,
    });
  }, [destination]);

  return (
    <div className="destination-map">

      {/* Map container */}
      <div
        ref={mapContainerRef}
        className="destination-map__canvas"
      />

      {/* Loading state */}
      {!mapLoaded && !mapError && (
        <div className="destination-map__loading">
          <Loader2 className="animate-spin" size={30} />

          <span>Loading destination map...</span>
        </div>
      )}

      {/* Error state */}
      {mapError && (
        <div className="destination-map__error">
          <MapPin size={28} />

          <p>{mapError}</p>
        </div>
      )}

      {/* Map overlay */}
      {/* Destination overlay */}
{mapLoaded && (
  <>
    {/* Large destination heading */}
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

    {/* Download button */}
    <motion.a
      key={`ebook-${destination.id}`}
      href={destination.ebook}
      download
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.2 }}
      whileHover={{
        scale: 1.06,
        y: -4,
      }}
      whileTap={{ scale: 0.96 }}
      className="destination-map__download"
    >
      <span>Download E-Book</span>

      <Download size={16} />
    </motion.a>

    {/* Map controls */}
    <div className="destination-map__controls">
      <button
        type="button"
        onClick={handleZoomIn}
        aria-label="Zoom in"
      >
        <Plus size={19} />
      </button>

      <button
        type="button"
        onClick={handleZoomOut}
        aria-label="Zoom out"
      >
        <Minus size={19} />
      </button>

      <div className="destination-map__control-divider" />

      <button
        type="button"
        onClick={handleReset}
        aria-label="Reset map"
      >
        <RotateCcw size={17} />
      </button>
    </div>

    {/* Map movement indicator */}
    <div
      className={`destination-map__moving ${
        isMoving ? "is-visible" : ""
      }`}
    >
      <Loader2 size={14} className="animate-spin" />
      Exploring {destination.name}
    </div>
  </>
)}

    </div>
  );
}
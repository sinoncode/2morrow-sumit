export interface GoogleMapsLatLng {
  lat: number;
  lng: number;
}

export interface GoogleMapInstance {
  addListener(event: string, handler: () => void): { remove: () => void };
  panTo(position: GoogleMapsLatLng): void;
  setCenter(position: GoogleMapsLatLng): void;
  setZoom(zoom: number): void;
  getZoom(): number | undefined;
  fitBounds(bounds: GoogleMapsBounds, padding?: number): void;
}

export interface GoogleMapsBounds {
  extend(position: GoogleMapsLatLng): void;
}

export interface GoogleMapsGeocoderLocation {
  lat(): number;
  lng(): number;
}

export interface GoogleMapsGeocoderResult {
  geometry: {
    location: GoogleMapsGeocoderLocation;
  };
}

export interface GoogleMapsGeocoder {
  geocode(
    request: {
      address: string;
      componentRestrictions?: { country: string };
    },
    callback: (
      results: GoogleMapsGeocoderResult[] | null,
      status: string
    ) => void
  ): void;
}

export interface GoogleMapsMarker {
  addListener(event: string, handler: () => void): { remove: () => void };
  setMap(map: GoogleMapInstance | null): void;
  setPosition(position: GoogleMapsLatLng): void;
  setTitle(title: string): void;
}

export interface GoogleMapsInfoWindow {
  open(options: {
    map: GoogleMapInstance;
    anchor: GoogleMapsMarker;
  }): void;
  close(): void;
}

export interface GoogleMapsSize {
  width: number;
  height: number;
}

export interface GoogleMapsPoint {
  x: number;
  y: number;
}

export interface GoogleMapsApi {
  maps: {
    Map: new (
      element: HTMLElement,
      options: Record<string, unknown>
    ) => GoogleMapInstance;
    Geocoder: new () => GoogleMapsGeocoder;
    LatLngBounds: new () => GoogleMapsBounds;
    InfoWindow: new (options: {
      content: HTMLElement;
      disableAutoPan: boolean;
    }) => GoogleMapsInfoWindow;
    Size: new (width: number, height: number) => GoogleMapsSize;
    Point: new (x: number, y: number) => GoogleMapsPoint;
    Marker: new (options: {
      map: GoogleMapInstance;
      position: GoogleMapsLatLng;
      title: string;
      label?: {
        text: string;
        color?: string;
        fontSize?: string;
        fontWeight?: string;
      };
      icon?: {
        url: string;
        scaledSize: GoogleMapsSize;
        anchor: GoogleMapsPoint;
      };
    }) => GoogleMapsMarker;
  };
}

export function createPropertyMarkerIcon(
  maps: GoogleMapsApi["maps"],
  count = 1
) {
  const countBadge =
    count > 1
      ? `<circle cx="51" cy="13" r="11" fill="#22c55e" stroke="#ffffff" stroke-width="2"/><text x="51" y="17" text-anchor="middle" fill="#ffffff" font-family="Arial,sans-serif" font-size="10" font-weight="700">${count > 99 ? "99+" : count}</text>`
      : "";
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
      <defs>
        <filter id="shadow" x="-30%" y="-20%" width="160%" height="160%">
          <feDropShadow dx="0" dy="2" stdDeviation="3" flood-color="#18334d" flood-opacity=".24"/>
        </filter>
      </defs>
      <circle cx="32" cy="32" r="28" fill="#ffffff" stroke="#168bd2" stroke-width="3" filter="url(#shadow)"/>
      <path d="m17 30 15-13 15 13" fill="none" stroke="#22c55e" stroke-linecap="round" stroke-linejoin="round" stroke-width="4.5"/>
      <path d="M21 29 32 20l11 9v17H21V29Z" fill="#eaf7ff" stroke="#168bd2" stroke-linejoin="round" stroke-width="2.5"/>
      <rect x="28" y="36" width="8" height="10" rx="1.5" fill="#22c55e"/>
      <rect x="23.5" y="32" width="4.5" height="5" rx="1" fill="#168bd2"/>
      <rect x="36" y="32" width="4.5" height="5" rx="1" fill="#168bd2"/>
      ${countBadge}
    </svg>
  `;

  return {
    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`,
    scaledSize: new maps.Size(56, 56),
    anchor: new maps.Point(28, 28),
  };
}

declare global {
  interface Window {
    google?: GoogleMapsApi;
  }
}

export const GOOGLE_MAPS_STYLES = [
  {
    featureType: "all",
    elementType: "labels.text.fill",
    stylers: [{ color: "#526273" }],
  },
  {
    featureType: "administrative.country",
    elementType: "geometry.stroke",
    stylers: [{ color: "#8b9aa8" }, { weight: 1.4 }],
  },
  {
    featureType: "administrative.country",
    elementType: "labels.text.fill",
    stylers: [{ color: "#263b52" }],
  },
  {
    featureType: "landscape",
    elementType: "geometry.fill",
    stylers: [{ color: "#f4f7f5" }],
  },
  {
    featureType: "landscape.natural",
    elementType: "geometry.fill",
    stylers: [{ color: "#eaf0e9" }],
  },
  {
    featureType: "poi.park",
    elementType: "geometry.fill",
    stylers: [{ color: "#dcebdd" }],
  },
  {
    featureType: "road",
    elementType: "geometry.fill",
    stylers: [{ color: "#ffffff" }],
  },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#d8dfe5" }, { weight: 1 }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.fill",
    stylers: [{ color: "#f4dfc7" }],
  },
  {
    featureType: "water",
    elementType: "geometry.fill",
    stylers: [{ color: "#dceaf2" }],
  },
];

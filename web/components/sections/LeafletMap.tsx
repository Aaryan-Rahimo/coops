"use client";

import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Polygon,
  Marker,
  Popup,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { MAP_CONFIG, SERVICE_AREA } from "@/lib/constants";

const pinIcon = L.divIcon({
  className: "",
  html: `<div style="transform:translate(-50%,-100%);">
    <svg width="36" height="48" viewBox="0 0 36 48" xmlns="http://www.w3.org/2000/svg">
      <path d="M18 0C8 0 0 8 0 18c0 12 18 30 18 30s18-18 18-30C36 8 28 0 18 0z" fill="#FEDB55" stroke="#074DA5" stroke-width="2"/>
      <circle cx="18" cy="18" r="7" fill="#074DA5"/>
    </svg>
  </div>`,
  iconSize: [36, 48],
  iconAnchor: [0, 0],
});

function FitServiceArea() {
  const map = useMap();

  useEffect(() => {
    map.fitBounds(SERVICE_AREA, { padding: [24, 24] });
  }, [map]);

  return null;
}

export default function LeafletMap() {
  const [lat, lng] = MAP_CONFIG.center;

  return (
    <MapContainer
      center={[lat, lng]}
      zoom={MAP_CONFIG.zoom}
      scrollWheelZoom={false}
      dragging={true}
      style={{ height: "100%", width: "100%" }}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      <FitServiceArea />
      <Polygon
        positions={SERVICE_AREA}
        pathOptions={{
          color: "#FEDB55",
          weight: 2,
          fillColor: "#074DA5",
          fillOpacity: 0.2,
        }}
      />
      <Marker position={MAP_CONFIG.businessLocation} icon={pinIcon}>
        <Popup>
          Coop&apos;s Pro Window Cleaning — Eastern GTA &amp; Durham Region
        </Popup>
      </Marker>
    </MapContainer>
  );
}

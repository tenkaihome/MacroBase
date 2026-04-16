"use client";

import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix leaflet default icon
const icon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface MapComponentProps {
  lat: number;
  lng: number;
  popupText?: string;
}

export default function MapComponent({ lat, lng, popupText }: MapComponentProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markerRef = useRef<L.Marker | null>(null);

  // Handle map creation and updates
  useEffect(() => {
    if (!mapContainerRef.current) return;

    if (!mapInstanceRef.current) {
      // Map initialization - runs only once
      mapInstanceRef.current = L.map(mapContainerRef.current, {
         zoomControl: false // Optional: disable default zoom to make it look cleaner
      }).setView([lat, lng], 13);
      
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
      }).addTo(mapInstanceRef.current);

      L.control.zoom({ position: 'topright' }).addTo(mapInstanceRef.current);
    }

    // Smoothly fly to the new location when lat/lng changes
    mapInstanceRef.current.flyTo([lat, lng], 13, { duration: 1.5 });

    // Update marker
    if (markerRef.current) {
      markerRef.current.remove();
    }
    markerRef.current = L.marker([lat, lng], { icon }).addTo(mapInstanceRef.current);
    
    // Bind tooltip/popup
    if (popupText) {
      const popupContent = `<div class="macrobase-popup" style="font-family: inherit; font-weight: 500;">${popupText}</div>`;
      markerRef.current.bindPopup(popupContent).openPopup();
    }
    
  }, [lat, lng, popupText]);

  // Handle map instance cleanup independently on component unmount
  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div 
      className="z-0 relative"
      style={{ height: "100%", width: "100%", borderRadius: "1rem", overflow: 'hidden' }}
    >
      <div ref={mapContainerRef} style={{ width: "100%", height: "100%", zIndex: 10 }} />
      
      {/* Overlays for cyberpunk aesthetic */}
      <div className="absolute inset-0 pointer-events-none border-2 border-cyan-500/20 rounded-2xl z-[400] shadow-[inset_0_0_50px_rgba(6,182,212,0.1)]"></div>
    </div>
  );
}

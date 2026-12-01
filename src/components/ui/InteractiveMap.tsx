'use client';

import { useEffect, useRef } from 'react';
import 'leaflet/dist/leaflet.css';

export interface MapMarker {
  name: string;
  category?: string;
  description?: string;
  lat: number;
  lng: number;
}

interface InteractiveMapProps {
  center: { lat: number; lng: number };
  zoom?: number;
  markers: MapMarker[];
  heightClass?: string;
}

export function InteractiveMap({
  center,
  zoom = 9,
  markers,
  heightClass = 'h-[420px]',
}: InteractiveMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let mapInstance: import('leaflet').Map | null = null;
    let mounted = true;

    async function initMap() {
      const L = (await import('leaflet')).default;
      if (!mounted || !containerRef.current) return;

      mapInstance = L.map(containerRef.current, {
        center: [center.lat, center.lng],
        zoom,
        scrollWheelZoom: false,
      });

      L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
        attribution: '&copy; OpenStreetMap &copy; CARTO',
        maxZoom: 18,
      }).addTo(mapInstance);

      markers.forEach((m, index) => {
        const icon = L.divIcon({
          className: 'ridepal-map-pin',
          html: `<div style="width:32px;height:32px;border-radius:9999px;background:#F26B4F;color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;border:2px solid #fff;box-shadow:0 6px 18px rgba(6,17,31,0.35);">${index + 1}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
        });

        const popupHtml = `
          <div style="font-family:sans-serif;min-width:160px;">
            ${m.category ? `<div style="font-size:10px;text-transform:uppercase;letter-spacing:0.15em;color:#0EA5E9;font-weight:700;">${m.category}</div>` : ''}
            <div style="font-size:14px;font-weight:700;color:#06111F;margin-top:2px;">${m.name}</div>
            ${m.description ? `<div style="font-size:12px;color:#4A5B70;margin-top:4px;line-height:1.4;">${m.description}</div>` : ''}
          </div>
        `;

        L.marker([m.lat, m.lng], { icon })
          .addTo(mapInstance!)
          .bindPopup(popupHtml);
      });
    }

    initMap();

    return () => {
      mounted = false;
      if (mapInstance) {
        mapInstance.remove();
      }
    };
  }, [center.lat, center.lng, zoom, markers]);

  return (
    <div className={`relative w-full overflow-hidden rounded-2xl border border-[#14301F]/14 bg-[#EDE4D3] shadow-sm ${heightClass}`}>
      {/* Subtle Cartographic Grid Underlay while tiles load or if offline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(20,48,31,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,48,31,0.12) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div
        ref={containerRef}
        aria-label="Interactive location map"
        className="relative z-10 h-full w-full"
      />
    </div>
  );
}

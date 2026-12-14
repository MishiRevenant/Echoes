'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { destinations } from '@/data/destinations';

const BRAND = '#854E3D';

function makeIcon(isActive: boolean) {
    const size = isActive ? 44 : 34;
    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 44 44">
      <circle cx="22" cy="22" r="${isActive ? 18 : 15}" fill="${BRAND}" fill-opacity="0.22"/>
      <circle cx="22" cy="22" r="${isActive ? 11 : 9}" fill="${isActive ? '#B466A3' : BRAND}" stroke="white" stroke-width="2"/>
      <circle cx="22" cy="22" r="${isActive ? 5 : 4}" fill="white"/>
    </svg>`;
    return L.divIcon({
        className: '',
        html: svg,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        popupAnchor: [0, -(size / 2 + 4)],
    });
}

/* Fit the map to the official destinations (Lima → Puno / Puerto Maldonado) */
function FitDestinations() {
    const map = useMap();
    useEffect(() => {
        const bounds = L.latLngBounds(destinations.map((d) => d.coordinates));
        const fit = () => {
            map.invalidateSize();
            const { x } = map.getSize();
            const pad = x < 640 ? 28 : 56;
            map.fitBounds(bounds, { padding: [pad, pad], maxZoom: 7 });
        };
        fit();
        window.addEventListener('resize', fit);
        return () => window.removeEventListener('resize', fit);
    }, [map]);
    return null;
}

interface PeruLeafletMapProps {
    activeId: string | null;
    onSelect: (slug: string) => void;
}

export default function PeruLeafletMap({ activeId, onSelect }: PeruLeafletMapProps) {
    return (
        <MapContainer
            center={[-13.5, -73.5]}
            zoom={6}
            scrollWheelZoom={false}
            zoomControl={false}
            style={{ width: '100%', height: '100%', background: '#e8e3d9' }}
            className="rounded-none"
        >
            <TileLayer
                attribution='&copy; <a href="https://carto.com">CARTO</a>'
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
            />
            <FitDestinations />

            {destinations.map((dest) => (
                <Marker
                    key={dest.slug}
                    position={dest.coordinates}
                    icon={makeIcon(activeId === dest.slug)}
                    eventHandlers={{ click: () => onSelect(dest.slug) }}
                >
                    <Popup offset={[0, -10]}>
                        <div style={{ minWidth: 150 }}>
                            <p style={{ fontSize: 9, letterSpacing: '0.2em', textTransform: 'uppercase', color: BRAND, margin: '0 0 4px' }}>
                                {dest.region}
                            </p>
                            <p style={{ fontSize: 15, fontWeight: 600, color: '#483331', margin: 0, lineHeight: 1.2 }}>{dest.name}</p>
                        </div>
                    </Popup>
                </Marker>
            ))}
        </MapContainer>
    );
}

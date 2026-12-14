'use client';

import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Tooltip, Polyline, ZoomControl, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import type { Destination } from '@/data/destinations';

export type BaseLayer = 'topo' | 'satellite';

const TILES: Record<BaseLayer, { url: string; attribution: string; maxZoom: number }> = {
    topo: {
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
        attribution: 'Tiles &copy; Esri &mdash; Esri, DeLorme, NAVTEQ, USGS, NPS',
        maxZoom: 16,
    },
    satellite: {
        url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
        attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics',
        maxZoom: 17,
    },
};

function makeIcon(isActive: boolean, stepNumber?: number) {
    const size = isActive ? 48 : 36;
    const label = stepNumber !== undefined ? String(stepNumber) : '';
    const html = `
      <div class="echoes-pin ${isActive ? 'echoes-pin--active' : ''}" style="width:${size}px;height:${size}px">
        ${isActive ? '<span class="echoes-pin__pulse"></span><span class="echoes-pin__pulse echoes-pin__pulse--delay"></span>' : ''}
        <span class="echoes-pin__dot">${label}</span>
      </div>`;
    return L.divIcon({
        className: 'echoes-pin-wrap',
        html,
        iconSize: [size, size],
        iconAnchor: [size / 2, size / 2],
        tooltipAnchor: [0, -(size / 2) + 4],
    });
}

/* Fits bounds smoothly when visible destinations change; flies to destination when explicitly selected */
function MapController({
    visible,
    active,
    flyTrigger,
}: {
    visible: Destination[];
    active: Destination | undefined;
    flyTrigger: number;
}) {
    const map = useMap();
    const visibleKey = visible.map((d) => d.slug).join('|');

    useEffect(() => {
        const fit = (animate: boolean) => {
            map.invalidateSize();
            if (visible.length === 0) return;
            const pad = map.getSize().x < 640 ? 42 : 76;
            const maxZoom = visible.length <= 2 ? 8 : 7;
            map.fitBounds(
                L.latLngBounds(visible.map((d) => d.coordinates)),
                {
                    padding: [pad, pad],
                    maxZoom,
                    animate,
                    duration: animate ? 1.0 : undefined,
                }
            );
        };
        fit(true);
        const onResize = () => fit(false);
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [map, visibleKey]);

    useEffect(() => {
        if (flyTrigger === 0 || !active) return;
        map.flyTo(active.coordinates, 8, { duration: 1.2 });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [map, flyTrigger]);

    return null;
}

export interface PeruLeafletMapProps {
    destinations: Destination[];
    routeSlugs: string[];
    activeId: string | null;
    flyTrigger: number;
    onSelect: (slug: string) => void;
    baseLayer: BaseLayer;
}

export default function PeruLeafletMap({
    destinations,
    routeSlugs,
    activeId,
    flyTrigger,
    onSelect,
    baseLayer,
}: PeruLeafletMapProps) {
    const tile = TILES[baseLayer];
    const active = destinations.find((d) => d.slug === activeId);
    const routePoints = routeSlugs
        .map((s) => destinations.find((d) => d.slug === s)?.coordinates)
        .filter((c): c is [number, number] => Boolean(c));

    return (
        <MapContainer
            center={[-13.5, -73.5]}
            zoom={6}
            scrollWheelZoom={false}
            zoomControl={false}
            style={{ width: '100%', height: '100%', background: '#dfd7c8' }}
            className={`echoes-map ${baseLayer === 'topo' ? 'echoes-map--topo' : 'echoes-map--sat'}`}
        >
            <TileLayer key={baseLayer} url={tile.url} attribution={tile.attribution} maxZoom={tile.maxZoom} />
            <ZoomControl position="bottomright" />
            <MapController visible={destinations} active={active} flyTrigger={flyTrigger} />

            {routePoints.length > 1 && (
                <>
                    {/* Subtle halo under the animated dashed route */}
                    <Polyline
                        positions={routePoints}
                        pathOptions={{
                            color: baseLayer === 'topo' ? '#F5EDE0' : '#2d3020',
                            weight: 6,
                            opacity: 0.65,
                        }}
                    />
                    <Polyline
                        positions={routePoints}
                        pathOptions={{
                            color: baseLayer === 'topo' ? '#854E3D' : '#CEAB83',
                            weight: 3.5,
                            opacity: 0.98,
                            dashArray: '9 10',
                            className: 'echoes-route',
                        }}
                    />
                </>
            )}

            {destinations.map((dest) => {
                const stepIdx = routeSlugs.indexOf(dest.slug);
                const stepNumber = stepIdx >= 0 ? stepIdx + 1 : undefined;
                const shortAltitude = dest.altitude.split('(')[0].trim();

                return (
                    <Marker
                        key={`${dest.slug}-${stepNumber ?? 'all'}`}
                        position={dest.coordinates}
                        icon={makeIcon(activeId === dest.slug, stepNumber)}
                        eventHandlers={{ click: () => onSelect(dest.slug) }}
                        zIndexOffset={activeId === dest.slug ? 1000 : 0}
                    >
                        <Tooltip direction="top" className="echoes-tooltip" opacity={1}>
                            <strong>
                                {stepNumber ? `${stepNumber}. ` : ''}
                                {dest.name}
                            </strong>
                            <span>Alt. {shortAltitude}</span>
                        </Tooltip>
                    </Marker>
                );
            })}
        </MapContainer>
    );
}

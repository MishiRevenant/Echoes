'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useState, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { destinations, getTripsByDestination } from '@/data/destinations';
import { trips } from '@/data/trips';
import type { BaseLayer } from './PeruLeafletMap';
import SafeImage from '@/components/SafeImage';
import { ArrowRight, Mountain, Layers, Globe2, Route } from 'lucide-react';

/* Dynamically import the Leaflet map with no SSR for static export compatibility */
const PeruLeafletMap = dynamic(() => import('./PeruLeafletMap'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex items-center justify-center bg-cream-dark animate-pulse">
            <p className="text-[10px] tracking-[0.2em] text-arcilla uppercase">Loading map…</p>
        </div>
    ),
});

export default function PeruMapSection() {
    const [selectedTripSlug, setSelectedTripSlug] = useState<string>(
        'the-one-and-only-adventure-trip-of-a-lifetime'
    );
    const [activeSlug, setActiveSlug] = useState<string>(destinations[0].slug);
    const [flyTrigger, setFlyTrigger] = useState<number>(0);
    const [baseLayer, setBaseLayer] = useState<BaseLayer>('topo');
    const cardRef = useRef<HTMLDivElement>(null);

    const orderedTrips = useMemo(
        () => [...trips].sort((a, b) => b.durationDays - a.durationDays),
        []
    );

    const selectedTrip = useMemo(
        () => (selectedTripSlug === 'all' ? undefined : trips.find((t) => t.slug === selectedTripSlug)),
        [selectedTripSlug]
    );

    const routeSlugs = useMemo(
        () => (selectedTrip ? selectedTrip.destinationSlugs : []),
        [selectedTrip]
    );

    const visibleDestinations = useMemo(() => {
        if (!selectedTrip) return destinations;
        return selectedTrip.destinationSlugs
            .map((slug) => destinations.find((d) => d.slug === slug))
            .filter((d): d is (typeof destinations)[number] => Boolean(d));
    }, [selectedTrip]);

    const active = destinations.find((d) => d.slug === activeSlug) ?? destinations[0];
    const tripCount = getTripsByDestination(active.slug).length;

    const handleSelectTrip = useCallback((tripSlug: string) => {
        setSelectedTripSlug(tripSlug);
        if (tripSlug !== 'all') {
            const trip = trips.find((t) => t.slug === tripSlug);
            if (trip && !trip.destinationSlugs.includes(activeSlug)) {
                setActiveSlug(trip.destinationSlugs[0]);
            }
        }
    }, [activeSlug]);

    const handleSelectDestination = useCallback(
        (slug: string) => {
            if (selectedTrip && !selectedTrip.destinationSlugs.includes(slug)) {
                setSelectedTripSlug('all');
            }
            setActiveSlug(slug);
            setFlyTrigger((n) => n + 1);
            setTimeout(() => {
                cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 80);
        },
        [selectedTrip]
    );

    return (
        <section id="map-section" className="pt-16 pb-0 overflow-hidden" style={{ backgroundColor: '#41452B' }}>
            {/* ── Section Header ── */}
            <div className="text-center mb-8 px-6">
                <p className="text-[10px] tracking-[0.3em] uppercase text-ocaso mb-3">Explore Peru</p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-wider text-white">
                    JOURNEY THROUGH THE ANDES
                </h2>
                <div className="mt-4 h-px w-16 bg-ocaso mx-auto" />
                <p className="mt-5 text-sm text-white/65 font-light max-w-2xl mx-auto leading-relaxed">
                    Filter by any official journey to trace its route across Peru, or select a destination pin to explore its altitude, highlights, and tours.
                </p>
            </div>

            {/* ── Official Trip Filter Bar ── */}
            <div className="max-w-[1280px] mx-auto px-4 md:px-8 mb-6">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                    <button
                        type="button"
                        onClick={() => handleSelectTrip('all')}
                        aria-pressed={selectedTripSlug === 'all'}
                        className={`inline-flex items-center gap-2 px-4 py-2 text-[10px] tracking-[0.18em] uppercase border transition-all duration-300 ${
                            selectedTripSlug === 'all'
                                ? 'bg-ocaso text-tierra border-ocaso font-semibold shadow-sm'
                                : 'bg-white/5 text-white/75 border-white/15 hover:bg-white/10 hover:text-white'
                        }`}
                    >
                        <span>All Destinations ({destinations.length})</span>
                    </button>

                    {orderedTrips.map((trip) => {
                        const isSelected = selectedTripSlug === trip.slug;
                        return (
                            <button
                                key={trip.slug}
                                type="button"
                                onClick={() => handleSelectTrip(trip.slug)}
                                aria-pressed={isSelected}
                                className={`inline-flex items-center gap-2 px-3.5 py-2 text-[10px] tracking-[0.15em] uppercase border transition-all duration-300 ${
                                    isSelected
                                        ? 'bg-arcilla text-white border-arcilla font-semibold shadow-sm'
                                        : 'bg-white/5 text-white/70 border-white/15 hover:bg-white/10 hover:text-white'
                                }`}
                            >
                                <Route size={11} strokeWidth={1.6} className={isSelected ? 'text-ocaso' : 'text-ocaso/60'} />
                                <span>{trip.title}</span>
                                <span className={`px-1.5 py-0.5 text-[9px] ${isSelected ? 'bg-black/25 text-ocaso' : 'bg-white/10 text-white/60'}`}>
                                    {trip.durationDays}D
                                </span>
                            </button>
                        );
                    })}
                </div>

                {/* Selected trip summary banner */}
                <AnimatePresence>
                    {selectedTrip && (
                        <motion.div
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            transition={{ duration: 0.25 }}
                            className="mt-2 bg-bosque-dark/80 border border-ocaso/25 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3"
                        >
                            <p className="text-xs text-white/80 font-light">
                                <span className="text-[10px] tracking-[0.2em] uppercase text-ocaso mr-2">Active Route:</span>
                                <strong className="font-medium text-white">{selectedTrip.title}</strong>
                                <span className="mx-2 text-white/30">·</span>
                                <span>
                                    {visibleDestinations.map((d) => d.name).join(' → ')}
                                </span>
                            </p>
                            <div className="flex items-center gap-4">
                                <Link
                                    href={`/packages/${selectedTrip.slug}`}
                                    className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-ocaso hover:text-white transition-colors"
                                >
                                    View Full Itinerary <ArrowRight size={11} strokeWidth={1.5} />
                                </Link>
                                <button
                                    type="button"
                                    onClick={() => handleSelectTrip('all')}
                                    className="text-[10px] tracking-[0.18em] uppercase text-white/45 hover:text-white transition-colors"
                                >
                                    Reset
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* ── Map + Sidebar Layout ── */}
            <div className="relative flex flex-col lg:flex-row border-t border-white/10">
                {/* MAP */}
                <div className="w-full lg:flex-1 h-[440px] md:h-[560px] lg:h-[760px] relative">
                    <PeruLeafletMap
                        destinations={visibleDestinations}
                        routeSlugs={routeSlugs}
                        activeId={activeSlug}
                        flyTrigger={flyTrigger}
                        onSelect={handleSelectDestination}
                        baseLayer={baseLayer}
                    />

                    {/* Discreet Top-Right Map View Switcher */}
                    <div
                        className="absolute top-3.5 right-3.5 z-[1000] inline-flex bg-[#2d3020]/90 backdrop-blur-md border border-ocaso/30 shadow-lg"
                        role="group"
                        aria-label="Map layer view"
                    >
                        <button
                            type="button"
                            onClick={() => setBaseLayer('topo')}
                            aria-pressed={baseLayer === 'topo'}
                            className={`inline-flex items-center gap-1.5 px-3 py-2 text-[9px] tracking-[0.18em] uppercase transition-colors ${
                                baseLayer === 'topo'
                                    ? 'bg-arcilla text-white font-semibold'
                                    : 'text-white/70 hover:text-white'
                            }`}
                        >
                            <Layers size={11} strokeWidth={1.6} />
                            <span>Topographic View</span>
                        </button>
                        <button
                            type="button"
                            onClick={() => setBaseLayer('satellite')}
                            aria-pressed={baseLayer === 'satellite'}
                            className={`inline-flex items-center gap-1.5 px-3 py-2 text-[9px] tracking-[0.18em] uppercase border-l border-white/10 transition-colors ${
                                baseLayer === 'satellite'
                                    ? 'bg-arcilla text-white font-semibold'
                                    : 'text-white/70 hover:text-white'
                            }`}
                        >
                            <Globe2 size={11} strokeWidth={1.6} />
                            <span>Satellite View</span>
                        </button>
                    </div>
                </div>

                {/* SIDEBAR PANEL — Sized so all 5 destinations (including Lima) fit completely without clipping */}
                <div
                    className="w-full lg:w-[390px] xl:w-[430px] flex-shrink-0 lg:h-[760px] flex flex-col justify-between"
                    style={{ backgroundColor: '#2d3020' }}
                >
                    {/* Destination selector (all 5 visible cleanly) */}
                    <div className="lg:overflow-y-auto">
                        <div className="px-5 py-3 border-b border-white/10 flex items-center justify-between">
                            <p className="text-[9px] tracking-[0.25em] uppercase text-ocaso/70">
                                {destinations.length} Official Destinations
                            </p>
                            {selectedTrip && (
                                <span className="text-[9px] tracking-[0.18em] uppercase text-ocaso">
                                    {routeSlugs.length} in selected tour
                                </span>
                            )}
                        </div>
                        <ul>
                            {destinations.map((dest, i) => {
                                const isActive = dest.slug === activeSlug;
                                const stepIdx = routeSlugs.indexOf(dest.slug);
                                const inRoute = !selectedTrip || stepIdx >= 0;
                                const destTours = getTripsByDestination(dest.slug).length;

                                return (
                                    <li key={dest.slug}>
                                        <button
                                            type="button"
                                            onClick={() => handleSelectDestination(dest.slug)}
                                            aria-pressed={isActive}
                                            className={`w-full flex items-center gap-3.5 px-5 py-2.5 text-left border-b border-white/5 transition-all duration-300 group ${
                                                isActive
                                                    ? 'bg-white/12 border-l-2 border-l-ocaso'
                                                    : inRoute
                                                      ? 'hover:bg-white/5'
                                                      : 'opacity-45 hover:opacity-85 hover:bg-white/5'
                                            }`}
                                        >
                                            <span
                                                className={`text-[11px] font-light flex-shrink-0 w-5 ${
                                                    isActive ? 'text-ocaso font-semibold' : 'text-white/30'
                                                }`}
                                            >
                                                {String(i + 1).padStart(2, '0')}
                                            </span>
                                            <div className="flex-1 min-w-0">
                                                <p
                                                    className={`text-xs tracking-[0.1em] uppercase truncate ${
                                                        isActive
                                                            ? 'text-white font-medium'
                                                            : 'text-white/70 font-light group-hover:text-white'
                                                    }`}
                                                >
                                                    {dest.name}
                                                </p>
                                                <p className="text-[9px] text-white/35 truncate">{dest.region}</p>
                                            </div>
                                            {selectedTrip && stepIdx >= 0 ? (
                                                <span className="text-[8px] tracking-[0.16em] uppercase px-2 py-0.5 bg-arcilla text-white flex-shrink-0">
                                                    Stop {stepIdx + 1}
                                                </span>
                                            ) : (
                                                <span className="text-[9px] text-ocaso/75 flex-shrink-0">
                                                    {destTours} {destTours === 1 ? 'tour' : 'tours'}
                                                </span>
                                            )}
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Active destination preview card */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            ref={cardRef}
                            key={active.slug}
                            initial={{ opacity: 0, y: 12 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 6 }}
                            transition={{ duration: 0.28, ease: 'easeOut' }}
                            className="flex-shrink-0 bg-[#26291b] border-t border-white/10"
                        >
                            <div className="relative h-40 overflow-hidden">
                                <SafeImage
                                    src={active.heroImage}
                                    alt={active.name}
                                    className="absolute inset-0 w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent pointer-events-none" />
                                <p className="absolute bottom-3 left-5 text-[9px] tracking-[0.2em] uppercase text-ocaso">
                                    {active.region}
                                </p>
                            </div>
                            <div className="p-5">
                                <h3 className="font-display text-xl text-white font-semibold leading-tight">
                                    {active.name}
                                </h3>
                                <p className="mt-1 flex items-center gap-1.5 text-[11px] text-ocaso/85">
                                    <Mountain size={11} strokeWidth={1.5} className="shrink-0" />
                                    <span className="truncate">{active.altitude}</span>
                                </p>
                                <p className="mt-2.5 text-[13px] text-white/70 font-light leading-relaxed line-clamp-3">
                                    {active.description}
                                </p>
                                <div className="mt-4 pt-3.5 border-t border-white/10 flex items-center justify-between gap-3">
                                    <p className="text-[10px] tracking-[0.16em] uppercase text-ocaso">
                                        {tripCount} official {tripCount === 1 ? 'tour' : 'tours'}
                                    </p>
                                    <Link
                                        href={`/destinations/${active.slug}`}
                                        className="inline-flex items-center gap-2 bg-arcilla hover:bg-arcilla-light text-white text-[10px] tracking-[0.2em] uppercase px-4 py-2.5 transition-colors duration-300 shrink-0"
                                    >
                                        EXPLORE DESTINATION
                                        <ArrowRight size={12} strokeWidth={1.5} />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}

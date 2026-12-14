'use client';

import dynamic from 'next/dynamic';
import Link from 'next/link';
import { useState, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { destinations, getTripsByDestination } from '@/data/destinations';
import SafeImage from '@/components/SafeImage';
import { ArrowRight, Mountain } from 'lucide-react';

/* Dynamically import the Leaflet map with no SSR */
const PeruLeafletMap = dynamic(() => import('./PeruLeafletMap'), {
    ssr: false,
    loading: () => (
        <div className="w-full h-full flex items-center justify-center bg-cream-dark animate-pulse">
            <p className="text-[10px] tracking-[0.2em] text-arcilla uppercase">Loading map…</p>
        </div>
    ),
});

export default function PeruMapSection() {
    const [activeSlug, setActiveSlug] = useState<string>(destinations[0].slug);
    const cardRef = useRef<HTMLDivElement>(null);

    const active = destinations.find((d) => d.slug === activeSlug) ?? destinations[0];
    const tripCount = getTripsByDestination(active.slug).length;

    const handleSelect = useCallback((slug: string) => {
        setActiveSlug(slug);
        // On mobile: bring the info card into view
        setTimeout(() => {
            cardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 80);
    }, []);

    return (
        <section id="map-section" className="pt-16 pb-0 overflow-hidden" style={{ backgroundColor: '#41452B' }}>
            {/* ── Section Header ── */}
            <div className="text-center mb-10 px-6">
                <p className="text-[10px] tracking-[0.3em] uppercase text-ocaso mb-3">Explore Peru</p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold tracking-wider text-white">
                    JOURNEY THROUGH THE ANDES
                </h2>
                <div className="mt-4 h-px w-16 bg-ocaso mx-auto" />
                <p className="mt-5 text-sm text-white/60 font-light max-w-xl mx-auto leading-relaxed">
                    Five destinations, six official journeys. Select a point on the map to explore the region and its tours.
                </p>
            </div>

            {/* ── Map + Sidebar Layout ── */}
            <div className="relative flex flex-col lg:flex-row">
                {/* MAP */}
                <div className="w-full lg:flex-1 h-[420px] md:h-[560px] lg:h-[700px] relative">
                    <PeruLeafletMap activeId={activeSlug} onSelect={handleSelect} />
                </div>

                {/* SIDEBAR PANEL */}
                <div className="w-full lg:w-[380px] xl:w-[420px] flex-shrink-0 lg:h-[700px] flex flex-col" style={{ backgroundColor: '#2d3020' }}>
                    {/* Destination selector */}
                    <div className="lg:flex-1 lg:overflow-y-auto">
                        <div className="p-5 border-b border-white/10">
                            <p className="text-[9px] tracking-[0.25em] uppercase text-ocaso/60">{destinations.length} Destinations</p>
                        </div>
                        <ul>
                            {destinations.map((dest, i) => {
                                const isActive = dest.slug === activeSlug;
                                return (
                                    <li key={dest.slug}>
                                        <button
                                            type="button"
                                            onClick={() => handleSelect(dest.slug)}
                                            aria-pressed={isActive}
                                            className={`w-full flex items-center gap-4 px-5 py-3.5 text-left border-b border-white/5 transition-all duration-300 group ${isActive ? 'bg-white/10' : 'hover:bg-white/5'}`}
                                        >
                                            <span className={`text-[11px] font-light flex-shrink-0 w-6 ${isActive ? 'text-ocaso' : 'text-white/25'}`}>
                                                {String(i + 1).padStart(2, '0')}
                                            </span>
                                            <div className="flex-1 min-w-0">
                                                <p className={`text-xs tracking-[0.1em] uppercase font-light truncate ${isActive ? 'text-white' : 'text-white/55 group-hover:text-white/80'}`}>
                                                    {dest.name}
                                                </p>
                                                <p className="text-[9px] text-white/30 truncate mt-0.5">{dest.region}</p>
                                            </div>
                                            <span className="text-[9px] text-ocaso/70 flex-shrink-0">{getTripsByDestination(dest.slug).length} tours</span>
                                        </button>
                                    </li>
                                );
                            })}
                        </ul>
                    </div>

                    {/* Active destination card */}
                    <AnimatePresence mode="wait">
                        <motion.div
                            ref={cardRef}
                            key={active.slug}
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 8 }}
                            transition={{ duration: 0.3, ease: 'easeOut' }}
                            className="flex-shrink-0 bg-[#2d3020] border-t border-white/10"
                        >
                            <div className="relative h-36 overflow-hidden">
                                <SafeImage src={active.heroImage} alt={active.name} className="absolute inset-0 w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent pointer-events-none" />
                                <p className="absolute bottom-3 left-5 text-[9px] tracking-[0.2em] uppercase text-ocaso">{active.region}</p>
                            </div>
                            <div className="p-5">
                                <h3 className="font-display text-xl text-white font-semibold leading-tight">{active.name}</h3>
                                <p className="mt-1 flex items-center gap-1.5 text-[11px] text-ocaso/80">
                                    <Mountain size={11} strokeWidth={1.5} /> {active.altitude}
                                </p>
                                <p className="mt-3 text-[13px] text-white/65 font-light leading-relaxed line-clamp-3">{active.description}</p>
                                <p className="mt-3 text-[10px] tracking-[0.2em] uppercase text-ocaso">
                                    Available in {tripCount} official {tripCount === 1 ? 'tour' : 'tours'}
                                </p>
                                <Link
                                    href={`/destinations/${active.slug}`}
                                    className="mt-4 inline-flex items-center gap-2 bg-arcilla hover:bg-arcilla-light text-white text-[10px] tracking-[0.2em] uppercase px-5 py-3 transition-colors duration-300"
                                >
                                    Explore Destination
                                    <ArrowRight size={12} strokeWidth={1.5} />
                                </Link>
                            </div>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}

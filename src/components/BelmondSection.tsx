'use client';

import { useState, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Mountain, CalendarDays, Compass } from 'lucide-react';
import { destinations, getTripsByDestination } from '@/data/destinations';
import SafeImage from './SafeImage';

const fmt = (n: number) => n.toLocaleString('en-US');

export default function BelmondSection() {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState<1 | -1>(1);

    const go = useCallback(
        (idx: number) => {
            setDirection(idx > current ? 1 : -1);
            setCurrent(idx);
        },
        [current]
    );

    const prev = () => go((current - 1 + destinations.length) % destinations.length);
    const next = () => go((current + 1 + destinations.length) % destinations.length);

    const dest = destinations[current];
    const linkedTrips = getTripsByDestination(dest.slug);
    const lowestPrice = linkedTrips.length > 0 ? Math.min(...linkedTrips.map((t) => t.priceUsd)) : null;
    const featuredTrip = linkedTrips[0];

    const variants = {
        enter: (d: number) => ({ x: d > 0 ? '6%' : '-6%', opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (d: number) => ({ x: d > 0 ? '-6%' : '6%', opacity: 0 }),
    };

    return (
        <section
            id="belmond-section"
            className="relative py-20 md:py-28 overflow-hidden border-t border-[#2c221e]/10"
            style={{ backgroundColor: '#EAD9C4' }}
        >
            {/* Subtle woven geometric background pattern */}
            <div
                className="absolute inset-0 opacity-[0.28] pointer-events-none"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%238b4c39' fill-opacity='0.07'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}
            />

            <div className="relative z-10 max-w-[1200px] mx-auto px-6 md:px-8">
                {/* ── Section Header + Destination Tabs ── */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <p className="text-[10px] tracking-[0.32em] uppercase text-[#8b4c39] mb-2">
                            Five Iconic Regions
                        </p>
                        <h2 className="font-display text-3xl md:text-5xl font-semibold tracking-wide text-[#2c221e] leading-tight">
                            SIGNATURE DESTINATIONS
                        </h2>
                        <div className="mt-4 h-px w-16 bg-[#8b4c39]" />
                    </div>

                    {/* Quick destination selector pills */}
                    <div className="flex flex-wrap gap-2">
                        {destinations.map((d, idx) => {
                            const active = idx === current;
                            return (
                                <button
                                    key={d.slug}
                                    type="button"
                                    onClick={() => go(idx)}
                                    aria-pressed={active}
                                    className={`text-[10px] tracking-[0.2em] uppercase px-3.5 py-2 border transition-all duration-300 ${
                                        active
                                            ? 'bg-[#2c221e] text-[#F5EDE0] border-[#2c221e]'
                                            : 'bg-[#F5EDE0]/70 text-[#2c221e]/75 border-[#2c221e]/20 hover:border-[#2c221e]'
                                    }`}
                                >
                                    {d.name.split('&')[0].trim()}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* ── Editorial Split Showcase ── */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center bg-[#F5EDE0] border border-[#2c221e]/12 shadow-sm p-5 md:p-8">
                    {/* LEFT: Destination Photograph */}
                    <div className="lg:col-span-7 relative">
                        <div className="relative aspect-[16/11] overflow-hidden bg-[#2c221e]">
                            <AnimatePresence custom={direction} mode="wait">
                                <motion.div
                                    key={dest.slug}
                                    custom={direction}
                                    variants={variants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{ duration: 0.45, ease: 'easeOut' }}
                                    className="absolute inset-0"
                                >
                                    <SafeImage
                                        src={dest.heroImage}
                                        alt={dest.name}
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-[#2c221e]/75 via-transparent to-black/15 pointer-events-none" />
                                </motion.div>
                            </AnimatePresence>

                            {/* Region + Tour Count Overlay Badges */}
                            <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-2">
                                <span className="bg-[#8b4c39] text-white text-[9px] tracking-[0.22em] uppercase px-3 py-1">
                                    {dest.region}
                                </span>
                                <span className="bg-[#2c221e]/85 backdrop-blur-sm text-[#CEAB83] text-[9px] tracking-[0.2em] uppercase px-3 py-1 border border-white/15">
                                    {linkedTrips.length} {linkedTrips.length === 1 ? 'Official Journey' : 'Official Journeys'}
                                </span>
                            </div>

                            {/* Bottom Metadata inside photo */}
                            <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-wrap items-center justify-between gap-2 text-white/90 text-xs">
                                <span className="inline-flex items-center gap-1.5 bg-black/35 backdrop-blur-sm px-3 py-1">
                                    <Mountain size={12} strokeWidth={1.5} className="text-[#CEAB83]" />
                                    {dest.altitude.split('(')[0].trim()}
                                </span>
                                <span className="inline-flex items-center gap-1.5 bg-black/35 backdrop-blur-sm px-3 py-1">
                                    <CalendarDays size={12} strokeWidth={1.5} className="text-[#CEAB83]" />
                                    {dest.bestTimeToVisit.split('(')[0].trim()}
                                </span>
                            </div>

                            {/* Prev / Next Arrows */}
                            <button
                                type="button"
                                onClick={prev}
                                aria-label="Previous destination"
                                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[#2c221e]/70 hover:bg-[#8b4c39] text-white flex items-center justify-center transition-colors duration-300"
                            >
                                <ChevronLeft size={16} strokeWidth={1.5} />
                            </button>
                            <button
                                type="button"
                                onClick={next}
                                aria-label="Next destination"
                                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-[#2c221e]/70 hover:bg-[#8b4c39] text-white flex items-center justify-center transition-colors duration-300"
                            >
                                <ChevronRight size={16} strokeWidth={1.5} />
                            </button>
                        </div>
                    </div>

                    {/* RIGHT: Editorial Details & Real Linked Package */}
                    <div className="lg:col-span-5 flex flex-col justify-between">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={dest.slug}
                                initial={{ opacity: 0, y: 14 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -8 }}
                                transition={{ duration: 0.35, ease: 'easeOut' }}
                            >
                                <p className="text-[10px] tracking-[0.28em] uppercase text-[#8b4c39]">
                                    Destination 0{current + 1} / 0{destinations.length}
                                </p>
                                <h3 className="mt-2 font-display text-3xl md:text-4xl font-semibold text-[#2c221e] leading-tight">
                                    {dest.name}
                                </h3>
                                <p className="mt-1.5 text-xs tracking-[0.14em] uppercase text-[#4a5335] font-medium">
                                    {dest.tagline}
                                </p>

                                <div className="my-4 h-px w-12 bg-[#8b4c39]/60" />

                                <p className="text-[#483331]/85 text-[15px] leading-relaxed font-light">
                                    {dest.description}
                                </p>

                                {/* Real site highlights */}
                                <ul className="mt-5 space-y-1.5">
                                    {dest.highlights.slice(0, 4).map((h) => (
                                        <li key={h} className="flex items-center gap-2.5 text-xs text-[#2c221e]/80 tracking-wide">
                                            <span className="text-[#8b4c39] text-[8px]">◆</span>
                                            <span>{h}</span>
                                        </li>
                                    ))}
                                </ul>

                                {/* Featured Official Trip Box */}
                                {featuredTrip && (
                                    <div className="mt-6 p-4 bg-white border border-[#2c221e]/10 flex items-center justify-between gap-4">
                                        <div className="min-w-0">
                                            <p className="text-[9px] tracking-[0.22em] uppercase text-[#4a5335] flex items-center gap-1.5">
                                                <Compass size={11} strokeWidth={1.5} />
                                                Featured Journey ({featuredTrip.durationDays} Days)
                                            </p>
                                            <Link
                                                href={`/packages/${featuredTrip.slug}`}
                                                className="mt-0.5 block font-display text-lg font-semibold text-[#2c221e] hover:text-[#8b4c39] transition-colors truncate"
                                            >
                                                {featuredTrip.title}
                                            </Link>
                                            {lowestPrice !== null && (
                                                <p className="text-xs text-[#8b4c39] font-medium">
                                                    Tours from ${fmt(lowestPrice)} USD
                                                </p>
                                            )}
                                        </div>
                                        <Link
                                            href={`/packages/${featuredTrip.slug}`}
                                            className="shrink-0 text-[10px] tracking-[0.2em] uppercase border border-[#2c221e]/30 hover:border-[#2c221e] hover:bg-[#2c221e] text-[#2c221e] hover:text-white px-3.5 py-2 transition-colors"
                                        >
                                            Itinerary
                                        </Link>
                                    </div>
                                )}

                                {/* Primary Destination Link */}
                                <div className="mt-7 flex items-center justify-between gap-4">
                                    <Link
                                        href={`/destinations/${dest.slug}`}
                                        className="inline-flex items-center gap-2.5 bg-[#2c221e] hover:bg-[#8b4c39] text-white text-[10px] tracking-[0.25em] uppercase px-6 py-3.5 transition-colors duration-300"
                                    >
                                        <span>Explore {dest.name.split('&')[0].trim()}</span>
                                        <ArrowRight size={12} strokeWidth={1.5} />
                                    </Link>

                                    <Link href="/destinations" className="cta-link !text-[10px]">
                                        All Destinations
                                    </Link>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}

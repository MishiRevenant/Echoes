'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { trips, type TripDifficulty } from '@/data/trips';
import { destinations } from '@/data/destinations';
import SafeImage from '@/components/SafeImage';

type DifficultyFilter = 'All' | TripDifficulty;
type DurationFilter = 'any' | 'short' | 'medium' | 'long';

const difficultyOptions: DifficultyFilter[] = ['All', 'Easy', 'Moderate', 'Active', 'Challenging'];
const durationOptions: { key: DurationFilter; label: string }[] = [
    { key: 'any', label: 'Any length' },
    { key: 'short', label: '2–5 days' },
    { key: 'medium', label: '6–7 days' },
    { key: 'long', label: '8+ days' },
];

function matchesDuration(days: number, f: DurationFilter) {
    if (f === 'short') return days <= 5;
    if (f === 'medium') return days >= 6 && days <= 7;
    if (f === 'long') return days >= 8;
    return true;
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
    return (
        <button
            type="button"
            onClick={onClick}
            aria-pressed={active}
            className={`text-[10px] tracking-[0.2em] uppercase px-4 py-2 border transition-all duration-300 ${
                active ? 'bg-tierra text-white border-tierra' : 'border-tierra/30 text-tierra/70 hover:border-tierra hover:text-tierra'
            }`}
        >
            {children}
        </button>
    );
}

export default function PackagesCatalog() {
    const [difficulty, setDifficulty] = useState<DifficultyFilter>('All');
    const [destination, setDestination] = useState<string>('all');
    const [duration, setDuration] = useState<DurationFilter>('any');

    const filtered = useMemo(
        () =>
            trips.filter(
                (t) =>
                    (difficulty === 'All' || t.difficulty === difficulty) &&
                    (destination === 'all' || t.destinationSlugs.includes(destination)) &&
                    matchesDuration(t.durationDays, duration)
            ),
        [difficulty, destination, duration]
    );

    const reset = () => {
        setDifficulty('All');
        setDestination('all');
        setDuration('any');
    };

    return (
        <section className="bg-crema py-12 md:py-20">
            <div className="max-w-[1200px] mx-auto px-6 md:px-8">
                {/* Filters */}
                <div className="bg-white shadow-sm p-5 md:p-7 mb-10 space-y-5">
                    <div className="flex flex-col md:flex-row md:items-center gap-3">
                        <span className="text-[10px] tracking-[0.3em] uppercase text-arcilla md:w-28 shrink-0">Difficulty</span>
                        <div className="flex flex-wrap gap-2">
                            {difficultyOptions.map((d) => (
                                <Chip key={d} active={difficulty === d} onClick={() => setDifficulty(d)}>
                                    {d}
                                </Chip>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center gap-3">
                        <span className="text-[10px] tracking-[0.3em] uppercase text-arcilla md:w-28 shrink-0">Destination</span>
                        <div className="flex flex-wrap gap-2">
                            <Chip active={destination === 'all'} onClick={() => setDestination('all')}>
                                All
                            </Chip>
                            {destinations.map((d) => (
                                <Chip key={d.slug} active={destination === d.slug} onClick={() => setDestination(d.slug)}>
                                    {d.name}
                                </Chip>
                            ))}
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row md:items-center gap-3">
                        <span className="text-[10px] tracking-[0.3em] uppercase text-arcilla md:w-28 shrink-0">Duration</span>
                        <div className="flex flex-wrap gap-2">
                            {durationOptions.map((o) => (
                                <Chip key={o.key} active={duration === o.key} onClick={() => setDuration(o.key)}>
                                    {o.label}
                                </Chip>
                            ))}
                        </div>
                    </div>
                </div>

                <p className="text-[11px] tracking-[0.2em] uppercase text-tierra/60 mb-6" aria-live="polite">
                    Showing {filtered.length} of {trips.length} journeys
                </p>

                {filtered.length === 0 ? (
                    <div className="bg-white p-12 text-center">
                        <p className="font-display text-2xl text-tierra">No journeys match these filters</p>
                        <button type="button" onClick={reset} className="cta-link mt-5">
                            Reset filters
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
                        {filtered.map((trip) => {
                            const names = trip.destinationSlugs
                                .map((s) => destinations.find((d) => d.slug === s)?.name)
                                .filter((n): n is string => Boolean(n));
                            return (
                                <article key={trip.slug} className="group bg-white shadow-sm hover:shadow-lg transition-shadow duration-500 flex flex-col">
                                    <Link href={`/packages/${trip.slug}`} className="relative block aspect-[16/10] overflow-hidden" aria-label={trip.title}>
                                        <SafeImage
                                            src={trip.heroImage}
                                            alt={trip.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                                        <div className="absolute top-4 left-4 flex gap-2">
                                            <span className="text-[9px] tracking-[0.2em] uppercase text-white bg-arcilla px-3 py-1">{trip.durationDays} Days</span>
                                            <span className="text-[9px] tracking-[0.2em] uppercase text-white bg-tierra/80 px-3 py-1">{trip.difficulty}</span>
                                        </div>
                                    </Link>

                                    <div className="p-6 md:p-7 flex flex-col flex-1">
                                        <h2 className="font-display text-2xl font-semibold text-tierra leading-tight">{trip.title}</h2>
                                        <p className="mt-2 text-[11px] tracking-[0.12em] uppercase text-tierra/60">{names.join(' · ')}</p>

                                        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] tracking-[0.12em] uppercase text-tierra/60">
                                            <span>
                                                Max altitude {trip.maxAltitudeMeters.toLocaleString('en-US')} m / {trip.maxAltitudeFeet.toLocaleString('en-US')} ft
                                            </span>
                                        </div>

                                        <ul className="mt-5 space-y-1.5 mb-6">
                                            {trip.highlights.slice(0, 3).map((h) => (
                                                <li key={h} className="flex items-start gap-2 text-[12px] text-tierra/70 tracking-wide">
                                                    <span className="text-arcilla text-[8px] mt-1">◆</span>
                                                    <span className="line-clamp-1">{h}</span>
                                                </li>
                                            ))}
                                        </ul>

                                        <div className="mt-auto flex items-center justify-between gap-4 pt-5 border-t border-tierra/10">
                                            <p className="text-arcilla font-medium text-lg leading-tight">
                                                From ${trip.priceUsd.toLocaleString('en-US')} USD
                                                <span className="block text-[10px] tracking-[0.15em] uppercase text-tierra/50 font-normal">{trip.priceNote}</span>
                                            </p>
                                            <Link
                                                href={`/packages/${trip.slug}`}
                                                className="inline-block border border-tierra text-tierra text-[10px] tracking-[0.25em] uppercase px-5 py-2.5 hover:bg-tierra hover:text-white transition-all duration-400 text-center"
                                            >
                                                View Full Itinerary
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </div>
        </section>
    );
}

'use client';

import { useState } from 'react';
import type { TripDay } from '@/data/trips';
import SafeImage from './SafeImage';

function Meta({ label, value }: { label: string; value?: string }) {
    if (!value) return null;
    return (
        <div className="min-w-[120px]">
            <dt className="text-[9px] tracking-[0.25em] uppercase text-arcilla">{label}</dt>
            <dd className="mt-0.5 text-sm text-tierra">{value}</dd>
        </div>
    );
}

export default function ItineraryAccordion({ days }: { days: TripDay[] }) {
    const [open, setOpen] = useState<Set<number>>(() => new Set(days.length > 0 ? [days[0].day] : []));
    const allOpen = open.size === days.length;

    const toggle = (day: number) =>
        setOpen((prev) => {
            const next = new Set(prev);
            if (next.has(day)) next.delete(day);
            else next.add(day);
            return next;
        });

    return (
        <div>
            <div className="flex justify-end mb-4">
                <button
                    type="button"
                    onClick={() => setOpen(allOpen ? new Set() : new Set(days.map((d) => d.day)))}
                    className="cta-link"
                >
                    {allOpen ? 'Collapse All' : 'Expand All'}
                </button>
            </div>

            <ol className="relative border-l border-arcilla/30 ml-4 md:ml-5 space-y-4">
                {days.map((d) => {
                    const isOpen = open.has(d.day);
                    const panelId = `day-panel-${d.day}`;
                    return (
                        <li key={d.day} className="relative pl-8 md:pl-10">
                            <span
                                className={`absolute -left-[18px] md:-left-5 top-3 w-9 h-9 md:w-10 md:h-10 flex items-center justify-center font-display text-lg font-semibold transition-colors duration-300 ${
                                    isOpen ? 'bg-arcilla text-white' : 'bg-crema border border-arcilla text-arcilla'
                                }`}
                                aria-hidden="true"
                            >
                                {d.day}
                            </span>
                            <div className="bg-white shadow-sm">
                                <button
                                    type="button"
                                    onClick={() => toggle(d.day)}
                                    aria-expanded={isOpen}
                                    aria-controls={panelId}
                                    className="w-full flex items-center justify-between gap-4 text-left px-5 py-4"
                                >
                                    <span>
                                        <span className="block text-[10px] tracking-[0.3em] uppercase text-arcilla">Day {d.day}</span>
                                        <span className="block font-display text-lg md:text-xl font-semibold text-tierra leading-tight mt-0.5">{d.title}</span>
                                    </span>
                                    <svg
                                        viewBox="0 0 24 24"
                                        className={`w-5 h-5 shrink-0 text-tierra transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        aria-hidden="true"
                                    >
                                        <path d="m6 9 6 6 6-6" />
                                    </svg>
                                </button>

                                {isOpen && (
                                    <div id={panelId} className="px-5 pb-6">
                                        <p className="text-tierra-light text-[15px] leading-relaxed font-light">{d.description}</p>

                                        {d.image && (
                                            <SafeImage
                                                src={d.image}
                                                alt={`Day ${d.day}: ${d.title}`}
                                                className="mt-5 w-full aspect-[16/8] object-cover"
                                            />
                                        )}

                                        <dl className="mt-5 pt-4 border-t border-tierra/10 flex flex-wrap gap-x-8 gap-y-3">
                                            <Meta label="Hotel" value={d.hotel} />
                                            <Meta label="Meals" value={d.meals} />
                                            <Meta label="Distance" value={d.distance} />
                                            <Meta label="Max Altitude" value={d.maxAltitude} />
                                        </dl>
                                    </div>
                                )}
                            </div>
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

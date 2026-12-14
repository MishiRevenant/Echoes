import Link from 'next/link';
import { ArrowRight, Mountain, Users, Compass, ShieldCheck } from 'lucide-react';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import BelmondSection from '@/components/BelmondSection';
import PeruMapSection from '@/components/PeruMapSection';
import Footer from '@/components/Footer';
import SafeImage from '@/components/SafeImage';
import { trips } from '@/data/trips';
import { destinations } from '@/data/destinations';

const fmt = (n: number) => n.toLocaleString('en-US');

const pillars = [
    {
        icon: Compass,
        title: '6 Official Journeys',
        detail: 'From 2-day Inca Trail treks to our 12-day Peru expedition',
    },
    {
        icon: Mountain,
        title: '5 Iconic Regions',
        detail: 'Cusco, Machu Picchu, Amazon, Lake Titicaca & Lima',
    },
    {
        icon: Users,
        title: 'Min. 2 Guests',
        detail: 'Intimate departures led by devoted local Peruvian guides',
    },
    {
        icon: ShieldCheck,
        title: 'Permits & Logistics',
        detail: 'Official Inca Trail permits, scenic trains & boutique hotels',
    },
];

export default function Home() {
    return (
        <main className="bg-[#F5EDE0] text-[#2c221e]">
            <Header />
            <HeroSection />

            {/* ── Boutique Pillars Strip (Dark Earth #2c221e) ── */}
            <section className="bg-[#2c221e] border-b border-white/10 py-10 md:py-12">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {pillars.map(({ icon: Icon, title, detail }) => (
                        <div key={title} className="flex items-start gap-4">
                            <div className="w-10 h-10 border border-[#CEAB83]/35 bg-white/5 flex items-center justify-center shrink-0">
                                <Icon size={17} strokeWidth={1.5} className="text-[#CEAB83]" />
                            </div>
                            <div>
                                <h2 className="font-display text-lg font-semibold tracking-wider text-white uppercase">
                                    {title}
                                </h2>
                                <p className="mt-1 text-xs text-white/60 font-light leading-relaxed">{detail}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── Curated Official Journeys (Real Data from trips.ts) ── */}
            <section id="curated-journeys" className="bg-[#F5EDE0] py-20 md:py-28">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
                        <div>
                            <p className="text-[10px] tracking-[0.32em] uppercase text-[#8b4c39] mb-2">
                                Handcrafted Itineraries
                            </p>
                            <h2 className="font-display text-4xl md:text-5xl font-semibold tracking-wide text-[#2c221e] leading-tight">
                                OFFICIAL PERU JOURNEYS
                            </h2>
                            <div className="mt-4 h-px w-16 bg-[#8b4c39]" />
                        </div>
                        <div className="max-w-md">
                            <p className="text-sm text-[#483331]/80 font-light leading-relaxed mb-3">
                                Every journey includes private transfers, handpicked 3-star hotels or supported trail camps, official entry tickets, and expert English-speaking local guides.
                            </p>
                            <Link
                                href="/packages"
                                className="inline-flex items-center gap-2 text-[11px] tracking-[0.24em] uppercase text-[#8b4c39] border-b border-[#8b4c39] pb-0.5 hover:text-[#2c221e] hover:border-[#2c221e] transition-colors"
                            >
                                <span>Compare &amp; Filter All Packages</span>
                                <ArrowRight size={12} strokeWidth={1.6} />
                            </Link>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {trips.map((trip) => {
                            const regionNames = trip.destinationSlugs
                                .map((slug) => destinations.find((d) => d.slug === slug)?.name.split('&')[0].trim())
                                .filter((n): n is string => Boolean(n));

                            return (
                                <article
                                    key={trip.slug}
                                    className="group bg-white border border-[#2c221e]/10 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
                                >
                                    <Link
                                        href={`/packages/${trip.slug}`}
                                        className="relative block aspect-[16/10] overflow-hidden bg-[#2c221e]"
                                        aria-label={trip.title}
                                    >
                                        <SafeImage
                                            src={trip.heroImage}
                                            alt={trip.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-[#2c221e]/75 via-transparent to-black/15 pointer-events-none" />
                                        <div className="absolute top-3.5 left-3.5 flex gap-2">
                                            <span className="bg-[#8b4c39] text-white text-[9px] tracking-[0.2em] uppercase px-3 py-1">
                                                {trip.durationDays} Days
                                            </span>
                                            <span className="bg-[#2c221e]/85 text-[#F5EDE0] text-[9px] tracking-[0.2em] uppercase px-3 py-1 border border-white/15">
                                                {trip.difficulty}
                                            </span>
                                        </div>
                                        <p className="absolute bottom-3 left-4 right-4 text-[10px] tracking-[0.16em] uppercase text-[#CEAB83] truncate">
                                            {regionNames.join(' · ')}
                                        </p>
                                    </Link>

                                    <div className="p-6 flex flex-col flex-1">
                                        <h3 className="font-display text-2xl font-semibold text-[#2c221e] leading-snug group-hover:text-[#8b4c39] transition-colors">
                                            <Link href={`/packages/${trip.slug}`}>{trip.title}</Link>
                                        </h3>

                                        <p className="mt-2.5 text-sm text-[#483331]/80 font-light leading-relaxed line-clamp-3">
                                            {trip.subtitle}
                                        </p>

                                        <p className="mt-4 text-[11px] tracking-[0.14em] uppercase text-[#4a5335] font-medium">
                                            Max Alt. {fmt(trip.maxAltitudeMeters)} m / {fmt(trip.maxAltitudeFeet)} ft
                                        </p>

                                        <div className="mt-auto pt-5 border-t border-[#2c221e]/10 flex items-end justify-between gap-3">
                                            <div>
                                                <span className="block text-[9px] tracking-[0.22em] uppercase text-[#2c221e]/50">
                                                    From
                                                </span>
                                                <span className="font-display text-2xl font-semibold text-[#8b4c39] leading-none">
                                                    ${fmt(trip.priceUsd)} <span className="text-xs text-[#2c221e]/60">USD</span>
                                                </span>
                                                <span className="block text-[10px] text-[#2c221e]/50">{trip.priceNote}</span>
                                            </div>
                                            <Link
                                                href={`/packages/${trip.slug}`}
                                                className="inline-flex items-center gap-1.5 border border-[#2c221e] text-[#2c221e] hover:bg-[#2c221e] hover:text-white text-[10px] tracking-[0.22em] uppercase px-4 py-2.5 transition-colors duration-300"
                                            >
                                                <span>Itinerary</span>
                                                <ArrowRight size={11} strokeWidth={1.6} />
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── Interactive 5-Destination Editorial Showcase ── */}
            <BelmondSection />

            {/* ── Interactive Route & Topographic Map (Olive #4a5335) ── */}
            <PeruMapSection />

            {/* ── Editorial Closing Banner (Olive & Dark Earth) ── */}
            <section className="relative bg-[#4a5335] border-t border-white/10 py-20 text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-[#2c221e]/35 to-[#2c221e]/65 pointer-events-none" />
                <div className="relative z-10 max-w-2xl mx-auto px-6">
                    <p className="text-[10px] tracking-[0.32em] uppercase text-[#CEAB83] mb-3">
                        Begin Your Expedition
                    </p>
                    <h2 className="font-display text-3xl md:text-5xl font-semibold text-white tracking-wider">
                        CRAFTED BY LOCAL ANDEAN EXPERTS
                    </h2>
                    <div className="mt-4 h-px w-16 bg-[#8b4c39] mx-auto" />
                    <p className="mt-5 text-white/75 text-sm md:text-base font-light leading-relaxed">
                        Browse our six complete day-by-day itineraries or speak directly with our Peru specialists to tailor dates, accommodations, and private extensions.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/packages"
                            className="w-full sm:w-auto bg-[#8b4c39] hover:bg-[#a35b46] text-white text-[10px] tracking-[0.25em] uppercase px-8 py-4 transition-colors duration-300"
                        >
                            Browse All 6 Packages
                        </Link>
                        <Link
                            href="/destinations"
                            className="w-full sm:w-auto border border-white/50 hover:bg-white text-white hover:text-[#2c221e] text-[10px] tracking-[0.25em] uppercase px-8 py-4 transition-colors duration-300"
                        >
                            Explore 5 Destinations
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

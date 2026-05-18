import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { destinations } from '@/data/destinations';
import { MapPin, ArrowRight } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
    title: 'Destinations | Echoes of the Andes',
    description: 'Explore Peru\'s most extraordinary destinations — from Machu Picchu and the Sacred Valley to the Amazon rainforest and Lake Titicaca.',
};

const categoryColors: Record<string, { label: string; bg: string; text: string }> = {
    citadel: { label: 'Citadel', bg: 'bg-red-900', text: 'text-white' },
    city:    { label: 'City',    bg: 'bg-bosque',  text: 'text-white' },
    nature:  { label: 'Nature',  bg: 'bg-bosque',  text: 'text-white' },
    amazon:  { label: 'Amazon',  bg: 'bg-bosque/80', text: 'text-white' },
    culture: { label: 'Culture', bg: 'bg-arcilla', text: 'text-white' },
};

export default function DestinationsPage() {
    const featured = destinations.slice(0, 2);
    const rest = destinations.slice(2);

    return (
        <main>
            <Header />

            {/* ── Hero ── */}
            <section className="relative h-[50vh] min-h-[360px] overflow-hidden flex items-end" style={{ background: '#41452B' }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&w=1400"
                    alt="Peru destinations"
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bosque via-bosque/60 to-transparent" />
                <div className="relative z-10 max-w-[1200px] mx-auto px-8 pb-16 w-full">
                    <p className="text-ocaso text-[10px] tracking-[0.3em] uppercase mb-3">Discover Peru</p>
                    <h1 className="font-display text-5xl md:text-7xl font-semibold text-white tracking-wider">
                        DESTINATIONS
                    </h1>
                    <div className="mt-4 h-px w-16 bg-ocaso" />
                    <p className="mt-4 text-white/60 text-sm font-light max-w-lg">
                        From ancient citadels to the depths of the Amazon — Peru holds more wonders per kilometre than almost anywhere on Earth.
                    </p>
                </div>
            </section>

            {/* ── Featured Destinations ── */}
            <section style={{ backgroundColor: '#41452B' }} className="pt-16 pb-10">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-ocaso mb-8">Featured</p>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {featured.map((dest) => {
                            const cat = categoryColors[dest.category];
                            return (
                                <Link
                                    key={dest.id}
                                    href={`/destinations/${dest.slug}`}
                                    className="group relative h-[380px] overflow-hidden block"
                                >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={dest.image}
                                        alt={dest.name}
                                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                                    <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                        <span className={`text-[8px] tracking-[0.2em] uppercase px-2.5 py-1 w-fit mb-3 ${cat.bg} ${cat.text}`}>
                                            {cat.label}
                                        </span>
                                        <h2 className="font-display text-3xl font-semibold text-white tracking-wide mb-2">
                                            {dest.name.toUpperCase()}
                                        </h2>
                                        <p className="text-white/60 text-xs font-light mb-4">{dest.tagline}</p>
                                        <span className="inline-flex items-center gap-2 text-[9px] tracking-[0.2em] uppercase text-ocaso border-b border-ocaso/50 pb-0.5 group-hover:border-ocaso transition-colors w-fit">
                                            Explore <ArrowRight size={10} strokeWidth={1.5} />
                                        </span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── All Destinations Grid ── */}
            <section style={{ backgroundColor: '#41452B' }} className="pb-24 pt-8">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-ocaso mb-8">All Destinations</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
                        {rest.map((dest) => {
                            const cat = categoryColors[dest.category];
                            return (
                                <Link
                                    key={dest.id}
                                    href={`/destinations/${dest.slug}`}
                                    className="group block"
                                >
                                    <div className="relative h-56 overflow-hidden mb-4">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={dest.image}
                                            alt={dest.name}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                        <span className={`absolute top-3 left-3 text-[7px] tracking-[0.15em] uppercase px-2 py-0.5 ${cat.bg} ${cat.text}`}>
                                            {cat.label}
                                        </span>
                                    </div>
                                    <div className="px-1">
                                        <div className="flex items-start gap-1.5 mb-1">
                                            <MapPin size={10} strokeWidth={1.5} className="text-ocaso mt-0.5 flex-shrink-0" />
                                            <p className="text-ocaso/60 text-[9px] tracking-[0.1em] uppercase">{dest.region}</p>
                                        </div>
                                        <h3 className="font-display text-lg font-semibold text-white tracking-wide group-hover:text-ocaso transition-colors duration-300">
                                            {dest.name.toUpperCase()}
                                        </h3>
                                        <p className="text-white/50 text-xs font-light mt-1 line-clamp-2">{dest.tagline}</p>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="bg-tierra py-16 text-center">
                <p className="text-[10px] tracking-[0.3em] uppercase text-arcilla-light mb-4">Plan Your Journey</p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wider mb-6">
                    READY TO EXPLORE PERU?
                </h2>
                <div className="flex items-center justify-center gap-6">
                    <Link href="/packages" className="border border-white/50 text-white text-[10px] tracking-[0.2em] uppercase px-8 py-3 hover:bg-white hover:text-tierra transition-all duration-300">
                        VIEW PACKAGES
                    </Link>
                    <Link href="/contact" className="border border-arcilla text-arcilla text-[10px] tracking-[0.2em] uppercase px-8 py-3 hover:bg-arcilla hover:text-white transition-all duration-300">
                        CONTACT US
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}

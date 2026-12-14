import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin, Mountain } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SafeImage from '@/components/SafeImage';
import { destinations, getTripsByDestination } from '@/data/destinations';

export const metadata: Metadata = {
    title: 'Destinations | Echoes of the Andes',
    description:
        'Explore the five destinations of our official journeys: Cusco & the Sacred Valley, Machu Picchu & the Inca Trail, the Amazon rainforest, Lake Titicaca and Lima.',
};

export default function DestinationsPage() {
    return (
        <main>
            <Header />

            {/* ── Hero ── */}
            <section className="relative h-[50vh] min-h-[360px] overflow-hidden flex items-end bg-bosque">
                <SafeImage src={destinations[0].heroImage} alt="Peru destinations" loading="eager" className="absolute inset-0 w-full h-full object-cover opacity-40" />
                <div className="absolute inset-0 bg-gradient-to-t from-bosque via-bosque/60 to-transparent pointer-events-none" />
                <div className="relative z-10 max-w-[1200px] mx-auto px-8 pb-16 w-full">
                    <p className="text-ocaso text-[10px] tracking-[0.3em] uppercase mb-3">Discover Peru</p>
                    <h1 className="font-display text-5xl md:text-7xl font-semibold text-white tracking-wider">DESTINATIONS</h1>
                    <div className="mt-4 h-px w-16 bg-ocaso" />
                    <p className="mt-4 text-white/60 text-sm font-light max-w-lg">
                        From Inca citadels and the Sacred Valley to the Amazon rainforest and Lake Titicaca — the places our official journeys take you.
                    </p>
                </div>
            </section>

            {/* ── Destinations Grid ── */}
            <section className="bg-bosque py-16 md:py-24">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {destinations.map((dest) => {
                        const count = getTripsByDestination(dest.slug).length;
                        return (
                            <Link key={dest.slug} href={`/destinations/${dest.slug}`} className="group block bg-bosque-dark hover:bg-black/30 transition-colors duration-500">
                                <div className="relative aspect-[4/3] overflow-hidden">
                                    <SafeImage
                                        src={dest.heroImage}
                                        alt={dest.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                                    <span className="absolute top-3 left-3 text-[9px] tracking-[0.15em] uppercase px-3 py-1 bg-arcilla text-white">
                                        {count} {count === 1 ? 'tour' : 'tours'}
                                    </span>
                                </div>
                                <div className="p-6">
                                    <div className="flex items-center gap-1.5 mb-2">
                                        <MapPin size={11} strokeWidth={1.5} className="text-ocaso flex-shrink-0" />
                                        <p className="text-ocaso/70 text-[10px] tracking-[0.12em] uppercase">{dest.region}</p>
                                    </div>
                                    <h2 className="font-display text-2xl font-semibold text-white tracking-wide group-hover:text-ocaso transition-colors duration-300">
                                        {dest.name}
                                    </h2>
                                    <p className="mt-2 flex items-center gap-1.5 text-[11px] text-white/50">
                                        <Mountain size={11} strokeWidth={1.5} /> {dest.altitude}
                                    </p>
                                    <p className="mt-3 text-white/60 text-sm font-light leading-relaxed line-clamp-3">{dest.description}</p>
                                    <span className="mt-5 inline-flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-ocaso border-b border-ocaso/50 pb-0.5 group-hover:border-ocaso transition-colors">
                                        Explore Destination <ArrowRight size={11} strokeWidth={1.5} />
                                    </span>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="bg-tierra py-16 text-center">
                <p className="text-[10px] tracking-[0.3em] uppercase text-arcilla-light mb-4">Plan Your Journey</p>
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-white tracking-wider mb-6">READY TO EXPLORE PERU?</h2>
                <Link
                    href="/packages"
                    className="inline-block border border-white/50 text-white text-[10px] tracking-[0.2em] uppercase px-8 py-3 hover:bg-white hover:text-tierra transition-all duration-300"
                >
                    View Packages
                </Link>
            </section>

            <Footer />
        </main>
    );
}

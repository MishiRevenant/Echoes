import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MapPin, Mountain, CalendarDays, Star } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SafeImage from '@/components/SafeImage';
import PhotoCarousel from '@/components/PhotoCarousel';
import { destinations, getDestinationBySlug, getTripsByDestination } from '@/data/destinations';

interface PageProps {
    params: { slug: string };
}

export const dynamicParams = false;

export async function generateStaticParams() {
    return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const dest = getDestinationBySlug(params.slug);
    if (!dest) return { title: 'Destination | Echoes of the Andes' };
    const title = `${dest.name} | Echoes of the Andes`;
    return {
        title,
        description: dest.description,
        openGraph: { title, description: dest.description, images: [dest.heroImage] },
    };
}

const fmt = (n: number) => n.toLocaleString('en-US');

export default function DestinationPage({ params }: PageProps) {
    const dest = getDestinationBySlug(params.slug);
    if (!dest) notFound();

    const destTrips = getTripsByDestination(dest.slug);

    const facts = [
        { icon: MapPin, label: 'Region', value: dest.region },
        { icon: Mountain, label: 'Altitude', value: dest.altitude },
        { icon: CalendarDays, label: 'Best Time to Visit', value: dest.bestTimeToVisit },
    ];

    return (
        <main>
            <Header />

            {/* ── Hero ── */}
            <section className="relative min-h-[60vh] md:h-[70vh] bg-tierra flex items-end overflow-hidden">
                <SafeImage src={dest.heroImage} alt={dest.name} loading="eager" className="absolute inset-0 w-full h-full object-cover opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-t from-tierra via-tierra/50 to-black/30 pointer-events-none" />
                <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-8 pb-12 md:pb-16 pt-36">
                    <nav aria-label="Breadcrumb" className="text-[10px] tracking-[0.2em] uppercase text-white/70 mb-5">
                        <Link href="/" className="hover:text-white">Home</Link>
                        <span className="mx-2">/</span>
                        <Link href="/destinations" className="hover:text-white">Destinations</Link>
                        <span className="mx-2">/</span>
                        <span className="text-white">{dest.name}</span>
                    </nav>
                    <h1 className="font-display text-4xl md:text-6xl font-semibold text-white tracking-wider leading-tight max-w-4xl">{dest.name}</h1>
                    <div className="mt-4 h-px w-16 bg-arcilla" />
                    <p className="mt-5 text-white/80 max-w-2xl text-base md:text-lg font-light">{dest.tagline}</p>
                    <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl">
                        {facts.map(({ icon: Icon, label, value }) => (
                            <div key={label} className="bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-3">
                                <dt className="flex items-center gap-2 text-[9px] tracking-[0.25em] uppercase text-ocaso">
                                    <Icon size={12} strokeWidth={1.5} /> {label}
                                </dt>
                                <dd className="mt-1 text-sm text-white leading-snug">{value}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </section>

            {/* ── About ── */}
            <section className="bg-crema py-16 md:py-24">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8">
                    <div className="max-w-3xl">
                        <p className="overline-text mb-2">About</p>
                        <h2 className="section-title !text-3xl md:!text-5xl">About {dest.name}</h2>
                        <p className="mt-6 text-tierra text-lg font-light leading-relaxed">{dest.description}</p>
                        <p className="mt-4 text-tierra-light text-base font-light leading-relaxed">{dest.longDescription}</p>
                    </div>

                    <h3 className="mt-14 mb-6 font-display text-2xl font-semibold text-tierra">Key Highlights &amp; Sites</h3>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {dest.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-3 bg-white shadow-sm px-5 py-4">
                                <Star className="w-4 h-4 text-arcilla mt-0.5 shrink-0" strokeWidth={1.5} />
                                <span className="text-[15px] text-tierra leading-snug">{h}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            {/* ── Gallery ── */}
            <section className="bg-crema-dark/40 py-16 md:py-24">
                <div className="max-w-[1000px] mx-auto px-6 md:px-8">
                    <p className="overline-text mb-2">Gallery</p>
                    <h2 className="section-title !text-3xl md:!text-4xl mb-8">{dest.name} in Pictures</h2>
                    <PhotoCarousel images={dest.gallery} />
                </div>
            </section>

            {/* ── Official trips ── */}
            <section className="bg-crema py-16 md:py-24">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8">
                    <p className="overline-text mb-2">Journeys</p>
                    <h2 className="section-title !text-3xl md:!text-4xl mb-10">Official Trips Featuring {dest.name}</h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {destTrips.map((trip) => (
                            <article key={trip.slug} className="group bg-white shadow-sm hover:shadow-lg transition-shadow duration-500 flex flex-col">
                                <Link href={`/packages/${trip.slug}`} className="relative block aspect-[16/10] overflow-hidden" aria-label={trip.title}>
                                    <SafeImage src={trip.heroImage} alt={trip.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                                    <div className="absolute top-4 left-4 flex gap-2">
                                        <span className="text-[9px] tracking-[0.2em] uppercase text-white bg-arcilla px-3 py-1">{trip.durationDays} Days</span>
                                        <span className="text-[9px] tracking-[0.2em] uppercase text-white bg-tierra/80 px-3 py-1">{trip.difficulty}</span>
                                    </div>
                                </Link>
                                <div className="p-6 flex flex-col flex-1">
                                    <h3 className="font-display text-xl font-semibold text-tierra leading-tight">{trip.title}</h3>
                                    <p className="mt-2 text-[13px] text-tierra-light font-light leading-snug line-clamp-3">{trip.subtitle}</p>
                                    <div className="mt-auto pt-5 flex items-center justify-between gap-3">
                                        <p className="text-arcilla font-medium leading-tight">
                                            From ${fmt(trip.priceUsd)} USD
                                            <span className="block text-[10px] tracking-[0.15em] uppercase text-tierra/50 font-normal">{trip.priceNote}</span>
                                        </p>
                                        <Link
                                            href={`/packages/${trip.slug}`}
                                            className="inline-block border border-tierra text-tierra text-[10px] tracking-[0.25em] uppercase px-5 py-2.5 hover:bg-tierra hover:text-white transition-all duration-400"
                                        >
                                            View Itinerary
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="relative bg-tierra py-20 md:py-24 text-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-cielo/40 via-transparent to-arcilla/30 pointer-events-none" />
                <div className="relative z-10 max-w-2xl mx-auto px-6">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-ocaso mb-4">Tailor-made</p>
                    <h2 className="font-display text-3xl md:text-5xl font-semibold text-white tracking-wider">Plan a Custom Trip to {dest.name}</h2>
                    <div className="mt-5 h-px w-16 bg-arcilla mx-auto" />
                    <p className="mt-5 text-white/65 font-light leading-relaxed">
                        Prefer a different pace, extra days or a private departure? Tell us what you have in mind and we will design it with you.
                    </p>
                    <Link
                        href={`/contact?destination=${dest.slug}`}
                        className="mt-8 inline-block bg-arcilla hover:bg-arcilla-light text-white text-[11px] tracking-[0.25em] uppercase px-8 py-4 transition-colors duration-300"
                    >
                        Start Planning
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}

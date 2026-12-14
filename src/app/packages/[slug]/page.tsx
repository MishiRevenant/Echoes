import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Check, X, Info, Mountain, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SafeImage from '@/components/SafeImage';
import PhotoCarousel from '@/components/PhotoCarousel';
import ItineraryAccordion from '@/components/ItineraryAccordion';
import { trips, getTripBySlug, type Trip } from '@/data/trips';
import { destinations } from '@/data/destinations';

interface PageProps {
    params: { slug: string };
}

export const dynamicParams = false;

export async function generateStaticParams() {
    return trips.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const trip = getTripBySlug(params.slug);
    if (!trip) return { title: 'Trip not found | Echoes of the Andes' };
    const title = `${trip.title} | Echoes of the Andes`;
    const description = `${trip.durationDays}-day ${trip.difficulty.toLowerCase()} journey from ${trip.priceUsd.toLocaleString('en-US')} USD per person. ${trip.subtitle}`;
    return {
        title,
        description,
        openGraph: { title, description, images: [trip.heroImage] },
    };
}

const fmt = (n: number) => n.toLocaleString('en-US');

function Badge({ children }: { children: React.ReactNode }) {
    return <span className="text-[10px] tracking-[0.2em] uppercase text-white bg-white/15 backdrop-blur-sm border border-white/30 px-3 py-1.5">{children}</span>;
}

function SpecRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex justify-between gap-4 py-2.5 border-b border-tierra/10 last:border-0">
            <dt className="text-[10px] tracking-[0.2em] uppercase text-tierra/50 shrink-0">{label}</dt>
            <dd className="text-sm text-tierra text-right">{value}</dd>
        </div>
    );
}

function BookingCard({ trip }: { trip: Trip }) {
    return (
        <div className="bg-white shadow-md p-6 md:p-7">
            <p className="text-[10px] tracking-[0.3em] uppercase text-arcilla">From</p>
            <p className="font-display text-4xl md:text-5xl font-semibold text-tierra leading-none mt-1">${fmt(trip.priceUsd)} <span className="text-lg text-tierra/60">USD</span></p>
            <p className="mt-1 text-[11px] tracking-[0.15em] uppercase text-tierra/50">{trip.priceNote}</p>

            <dl className="mt-5">
                <SpecRow label="Duration" value={`${trip.durationDays} days`} />
                <SpecRow label="Starts / Ends" value={trip.beginsEnds} />
                <SpecRow label="Group Size" value={`Min ${trip.minGroupSize}`} />
                <SpecRow label="Max Altitude" value={`${fmt(trip.maxAltitudeMeters)} m / ${fmt(trip.maxAltitudeFeet)} ft`} />
                <SpecRow label="Accommodation" value={trip.accommodationSummary} />
                <SpecRow label="Difficulty" value={trip.difficulty} />
            </dl>

            <Link
                href={`/contact?trip=${trip.slug}`}
                className="mt-6 block text-center bg-arcilla hover:bg-tierra text-white text-[11px] tracking-[0.25em] uppercase px-6 py-4 transition-colors duration-400"
            >
                Inquire / Book This Trip
            </Link>
            <p className="mt-4 text-[13px] text-tierra/60 font-light text-center leading-snug">
                Want to customize this itinerary?{' '}
                <Link href={`/contact?trip=${trip.slug}`} className="text-arcilla underline underline-offset-2">
                    Tell us what you have in mind.
                </Link>
            </p>
        </div>
    );
}

export default function TripPage({ params }: PageProps) {
    const trip = getTripBySlug(params.slug);
    if (!trip) notFound();

    const tripDestinations = trip.destinationSlugs
        .map((s) => destinations.find((d) => d.slug === s))
        .filter((d): d is NonNullable<typeof d> => Boolean(d));

    return (
        <main>
            <Header />

            {/* Hero */}
            <section className="relative min-h-[60vh] md:h-[70vh] bg-tierra flex items-end overflow-hidden">
                <SafeImage src={trip.heroImage} alt={trip.title} loading="eager" className="absolute inset-0 w-full h-full object-cover opacity-70" />
                <div className="absolute inset-0 bg-gradient-to-t from-tierra via-tierra/50 to-black/30 pointer-events-none" />
                <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-8 pb-12 md:pb-16 pt-36">
                    <nav aria-label="Breadcrumb" className="text-[10px] tracking-[0.2em] uppercase text-white/70 mb-5">
                        <Link href="/" className="hover:text-white">Home</Link>
                        <span className="mx-2">/</span>
                        <Link href="/packages" className="hover:text-white">Packages</Link>
                        <span className="mx-2">/</span>
                        <span className="text-white">{trip.title}</span>
                    </nav>
                    <h1 className="font-display text-4xl md:text-6xl font-semibold text-white tracking-wider leading-tight max-w-4xl">{trip.title}</h1>
                    <div className="mt-4 h-px w-16 bg-arcilla" />
                    <p className="mt-5 text-white/80 max-w-2xl text-base md:text-lg leading-relaxed font-light">{trip.subtitle}</p>
                    <div className="mt-6 flex flex-wrap gap-3">
                        <Badge>{trip.durationDays} Days</Badge>
                        <Badge>{trip.difficulty}</Badge>
                        <Badge>Max {fmt(trip.maxAltitudeMeters)} m / {fmt(trip.maxAltitudeFeet)} ft</Badge>
                    </div>
                </div>
            </section>

            <section className="bg-crema py-12 md:py-20 pb-28 lg:pb-20">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8 grid grid-cols-1 lg:grid-cols-[minmax(0,68fr)_minmax(0,32fr)] gap-10 lg:gap-12">
                    {/* Mobile booking card (featured, above content) */}
                    <div className="lg:hidden order-first">
                        <BookingCard trip={trip} />
                    </div>

                    {/* Main column */}
                    <div className="space-y-16 min-w-0">
                        {/* Overview & Highlights */}
                        <div id="overview">
                            <p className="overline-text mb-2">Overview</p>
                            <h2 className="section-title !text-3xl md:!text-4xl">The Journey</h2>
                            <p className="mt-5 text-tierra-light text-base md:text-lg leading-relaxed font-light">{trip.overview}</p>
                            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
                                {trip.highlights.map((h) => (
                                    <li key={h} className="flex items-start gap-3 text-tierra">
                                        <Mountain className="w-4 h-4 text-arcilla mt-1 shrink-0" strokeWidth={1.5} />
                                        <span className="text-[15px] leading-snug">{h}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Gallery */}
                        <div id="gallery">
                            <p className="overline-text mb-2">Gallery</p>
                            <h2 className="section-title !text-3xl md:!text-4xl mb-8">Photo Gallery</h2>
                            <PhotoCarousel images={trip.gallery} />
                        </div>

                        {/* Itinerary */}
                        <div id="itinerary">
                            <p className="overline-text mb-2">Itinerary</p>
                            <h2 className="section-title !text-3xl md:!text-4xl mb-6">Day by Day</h2>
                            <ItineraryAccordion days={trip.itinerary} />
                        </div>

                        {/* Included / Not included */}
                        <div id="inclusions">
                            <p className="overline-text mb-2">Details</p>
                            <h2 className="section-title !text-3xl md:!text-4xl mb-8">What&apos;s Included</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-white p-6 shadow-sm">
                                    <h3 className="font-display text-xl font-semibold text-tierra mb-4">Included</h3>
                                    <ul className="space-y-3">
                                        {trip.includes.map((i) => (
                                            <li key={i} className="flex items-start gap-3 text-[14px] text-tierra-light leading-snug">
                                                <Check className="w-4 h-4 mt-0.5 shrink-0 text-green-700" strokeWidth={2} />
                                                <span>{i}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="bg-white p-6 shadow-sm">
                                    <h3 className="font-display text-xl font-semibold text-tierra mb-4">Not Included</h3>
                                    <ul className="space-y-3">
                                        {trip.notIncluded.map((i) => (
                                            <li key={i} className="flex items-start gap-3 text-[14px] text-tierra-light leading-snug">
                                                <X className="w-4 h-4 mt-0.5 shrink-0 text-tierra/40" strokeWidth={2} />
                                                <span>{i}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            {trip.importantNotes.length > 0 && (
                                <aside className="mt-6 border-l-4 border-arcilla bg-ocaso/20 p-6">
                                    <h3 className="flex items-center gap-2 font-display text-xl font-semibold text-tierra mb-3">
                                        <Info className="w-5 h-5 text-arcilla" strokeWidth={1.5} /> Important Notes
                                    </h3>
                                    <ul className="space-y-2">
                                        {trip.importantNotes.map((n) => (
                                            <li key={n} className="text-[14px] text-tierra leading-snug flex gap-2">
                                                <span className="text-arcilla text-[8px] mt-1.5">◆</span>
                                                <span>{n}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </aside>
                            )}
                        </div>

                        {/* Destinations */}
                        <div id="destinations">
                            <p className="overline-text mb-2">Where You&apos;ll Go</p>
                            <h2 className="section-title !text-3xl md:!text-4xl mb-6">Destinations Visited</h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {tripDestinations.map((d) => (
                                    <Link
                                        key={d.slug}
                                        href={`/destinations/${d.slug}`}
                                        className="group bg-white shadow-sm hover:shadow-lg transition-shadow duration-500 p-5 flex items-start gap-4"
                                    >
                                        <MapPin className="w-5 h-5 text-arcilla shrink-0 mt-1" strokeWidth={1.5} />
                                        <span>
                                            <span className="block font-display text-lg font-semibold text-tierra group-hover:text-arcilla transition-colors">{d.name}</span>
                                            <span className="block text-[13px] text-tierra/60 font-light leading-snug mt-1">{d.tagline}</span>
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Desktop sticky sidebar */}
                    <aside className="hidden lg:block">
                        <div className="sticky top-24">
                            <BookingCard trip={trip} />
                        </div>
                    </aside>
                </div>
            </section>

            {/* Mobile fixed bottom bar */}
            <div className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-tierra text-white px-5 py-3 flex items-center justify-between gap-4 shadow-[0_-4px_16px_rgba(0,0,0,0.25)]">
                <p className="leading-tight">
                    <span className="block text-[9px] tracking-[0.25em] uppercase text-ocaso">From</span>
                    <span className="font-display text-2xl font-semibold">${fmt(trip.priceUsd)} USD</span>
                </p>
                <Link href={`/contact?trip=${trip.slug}`} className="bg-arcilla hover:bg-arcilla-light text-white text-[10px] tracking-[0.2em] uppercase px-5 py-3 transition-colors">
                    Inquire / Book
                </Link>
            </div>

            <Footer />
        </main>
    );
}

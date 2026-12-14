import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Clock, Calendar, Tag, CheckCircle2, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SafeImage from '@/components/SafeImage';
import { blogArticles, getBlogArticleBySlug } from '@/data/blog';
import { trips, type Trip } from '@/data/trips';
import { getDestinationBySlug } from '@/data/destinations';

interface PageProps {
    params: { slug: string };
}

export function generateStaticParams() {
    return blogArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const article = getBlogArticleBySlug(params.slug);
    if (!article) return { title: 'Journal | Echoes of the Andes' };
    const title = `${article.title} | Echoes of the Andes`;
    return {
        title,
        description: article.excerpt,
        openGraph: { title, description: article.excerpt, images: [article.image] },
    };
}

const fmt = (n: number) => n.toLocaleString('en-US');

export default function BlogArticlePage({ params }: PageProps) {
    const article = getBlogArticleBySlug(params.slug);
    if (!article) notFound();

    const relatedTrips = article.relatedTripSlugs
        .map((slug) => trips.find((t) => t.slug === slug))
        .filter((t): t is Trip => Boolean(t));

    const relatedDestination = getDestinationBySlug(article.destinationSlug);

    return (
        <main className="bg-crema text-tierra">
            <Header />

            {/* ── Panoramic Editorial Hero ── */}
            <section className="relative min-h-[58vh] md:h-[68vh] bg-[#2c221e] flex items-end overflow-hidden">
                <SafeImage
                    src={article.image}
                    alt={article.title}
                    loading="eager"
                    className="absolute inset-0 w-full h-full object-cover opacity-65"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2c221e] via-[#2c221e]/55 to-black/35 pointer-events-none" />

                <div className="relative z-10 w-full max-w-4xl mx-auto px-6 md:px-8 pb-12 md:pb-16 pt-36">
                    <nav aria-label="Breadcrumb" className="text-[10px] tracking-[0.2em] uppercase text-white/70 mb-5">
                        <Link href="/" className="hover:text-white transition-colors">
                            Home
                        </Link>
                        <span className="mx-2">/</span>
                        <Link href="/blog" className="hover:text-white transition-colors">
                            Blog
                        </Link>
                        <span className="mx-2">/</span>
                        <span className="text-[#CEAB83]">{article.category}</span>
                    </nav>

                    <span className="inline-block bg-[#8b4c39] text-white text-[9px] tracking-[0.22em] uppercase px-3 py-1 mb-4">
                        {article.category}
                    </span>

                    <h1 className="font-display text-3xl sm:text-4xl md:text-6xl font-semibold text-white tracking-wide leading-tight">
                        {article.title}
                    </h1>

                    <div className="mt-5 h-px w-16 bg-[#8b4c39]" />

                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-white/75 tracking-wide">
                        <span className="inline-flex items-center gap-1.5">
                            <Calendar size={13} strokeWidth={1.5} className="text-[#CEAB83]" />
                            {article.date}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Clock size={13} strokeWidth={1.5} className="text-[#CEAB83]" />
                            {article.readTime}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Tag size={13} strokeWidth={1.5} className="text-[#CEAB83]" />
                            Echoes Editorial Team
                        </span>
                    </div>
                </div>
            </section>

            {/* ── Sub-Bar Navigation ── */}
            <div className="bg-[#2c221e] border-t border-white/10">
                <div className="max-w-4xl mx-auto px-6 md:px-8 py-3.5 flex items-center justify-between gap-4">
                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-2 text-[10px] tracking-[0.22em] uppercase text-white/70 hover:text-[#CEAB83] transition-colors"
                    >
                        <ArrowLeft size={12} strokeWidth={1.8} />
                        <span>All Journal Stories</span>
                    </Link>

                    {relatedDestination && (
                        <Link
                            href={`/destinations/${relatedDestination.slug}`}
                            className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.2em] uppercase text-[#CEAB83] hover:text-white transition-colors"
                        >
                            <MapPin size={12} strokeWidth={1.5} />
                            <span>Region: {relatedDestination.name}</span>
                        </Link>
                    )}
                </div>
            </div>

            {/* ── Longform Editorial Reading Body (max-w-3xl) ── */}
            <article className="bg-crema py-16 md:py-24">
                <div className="max-w-3xl mx-auto px-6 md:px-8">
                    {/* Lead Excerpt */}
                    <p className="font-display text-2xl md:text-3xl font-semibold text-[#2c221e] leading-snug pb-8 mb-10 border-b border-tierra/15">
                        {article.excerpt}
                    </p>

                    {/* Body Copy */}
                    <div className="space-y-6">
                        {article.body.map((para, i) => (
                            <p
                                key={i}
                                className="text-[#3b2a28] text-[17px] md:text-[18px] leading-[1.85] font-light"
                            >
                                {para}
                            </p>
                        ))}
                    </div>

                    {/* Inline Panoramic Photo Pair */}
                    {article.relatedImages && article.relatedImages.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-12">
                            {article.relatedImages.map((img) => (
                                <figure key={img.src} className="bg-white border border-tierra/10 p-2.5 shadow-sm">
                                    <div className="aspect-[16/11] overflow-hidden bg-[#2c221e]">
                                        <SafeImage
                                            src={img.src}
                                            alt={img.caption}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <figcaption className="mt-2.5 px-1 text-xs text-tierra/65 leading-snug">
                                        {img.caption}
                                    </figcaption>
                                </figure>
                            ))}
                        </div>
                    )}

                    {/* Practical Field Notes Callout */}
                    {article.tips && (
                        <aside className="mt-12 bg-white border border-tierra/10 border-l-4 border-l-[#8b4c39] p-7 md:p-9 shadow-sm">
                            <p className="text-[10px] tracking-[0.28em] uppercase text-[#8b4c39] mb-2">
                                Field Notes
                            </p>
                            <h2 className="font-display text-2xl font-semibold text-[#2c221e] tracking-wide mb-5">
                                {article.tips.title}
                            </h2>
                            <ul className="space-y-3">
                                {article.tips.items.map((item, i) => (
                                    <li
                                        key={i}
                                        className="flex items-start gap-3 text-[15px] text-tierra-light leading-relaxed font-light"
                                    >
                                        <CheckCircle2
                                            size={16}
                                            strokeWidth={1.6}
                                            className="text-[#4a5335] shrink-0 mt-1"
                                        />
                                        <span>{item}</span>
                                    </li>
                                ))}
                            </ul>
                        </aside>
                    )}
                </div>
            </article>

            {/* ── Related Official Journeys (Connected to trips.ts) ── */}
            {relatedTrips.length > 0 && (
                <section className="bg-[#EAD9C4]/55 border-t border-tierra/10 py-16 md:py-24">
                    <div className="max-w-[1200px] mx-auto px-6 md:px-8">
                        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                            <div>
                                <p className="overline-text mb-2">Experience This Story</p>
                                <h2 className="section-title !text-3xl md:!text-4xl">
                                    RELATED OFFICIAL JOURNEYS
                                </h2>
                                <div className="mt-3 h-px w-14 bg-[#8b4c39]" />
                            </div>
                            <Link href="/packages" className="cta-link shrink-0">
                                All 6 Packages →
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {relatedTrips.map((trip) => (
                                <article
                                    key={trip.slug}
                                    className="group bg-white border border-tierra/10 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
                                >
                                    <Link
                                        href={`/packages/${trip.slug}`}
                                        className="relative aspect-[16/10] overflow-hidden bg-[#2c221e] block"
                                        aria-label={trip.title}
                                    >
                                        <SafeImage
                                            src={trip.heroImage}
                                            alt={trip.title}
                                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent pointer-events-none" />
                                        <div className="absolute top-3.5 left-3.5 flex gap-2">
                                            <span className="bg-[#8b4c39] text-white text-[9px] tracking-[0.2em] uppercase px-3 py-1">
                                                {trip.durationDays} Days
                                            </span>
                                            <span className="bg-[#2c221e]/85 text-white text-[9px] tracking-[0.2em] uppercase px-3 py-1">
                                                {trip.difficulty}
                                            </span>
                                        </div>
                                    </Link>

                                    <div className="p-6 flex flex-col flex-1">
                                        <h3 className="font-display text-2xl font-semibold text-[#2c221e] leading-snug group-hover:text-[#8b4c39] transition-colors">
                                            <Link href={`/packages/${trip.slug}`}>{trip.title}</Link>
                                        </h3>
                                        <p className="mt-2 text-sm text-tierra-light font-light leading-relaxed line-clamp-3 mb-5">
                                            {trip.subtitle}
                                        </p>
                                        <div className="mt-auto pt-4 border-t border-tierra/10 flex items-center justify-between gap-3">
                                            <p className="text-sm font-medium text-[#8b4c39]">
                                                From ${fmt(trip.priceUsd)} USD
                                            </p>
                                            <Link
                                                href={`/packages/${trip.slug}`}
                                                className="inline-flex items-center gap-1.5 border border-[#2c221e] text-[#2c221e] hover:bg-[#2c221e] hover:text-white text-[10px] tracking-[0.2em] uppercase px-4 py-2 transition-colors"
                                            >
                                                <span>Itinerary</span>
                                                <ArrowRight size={11} strokeWidth={1.6} />
                                            </Link>
                                        </div>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            <Footer />
        </main>
    );
}

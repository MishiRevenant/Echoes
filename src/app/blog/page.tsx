import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SafeImage from '@/components/SafeImage';
import { blogArticles } from '@/data/blog';

export const metadata: Metadata = {
    title: 'Journal & Stories | Echoes of the Andes',
    description:
        'Field notes, cultural essays, and practical travel guides from Cusco, Machu Picchu, the Sacred Valley, the Peruvian Amazon, and Lake Titicaca.',
};

export default function BlogPage() {
    const featured = blogArticles.find((a) => a.featured) ?? blogArticles[0];
    const rest = blogArticles.filter((a) => a.slug !== featured.slug);

    return (
        <main className="bg-crema text-tierra">
            <Header />

            {/* ── Editorial Hero ── */}
            <section className="relative min-h-[54vh] md:h-[60vh] bg-[#2c221e] flex items-end overflow-hidden">
                <SafeImage
                    src="https://images.pexels.com/photos/2356053/pexels-photo-2356053.jpeg?auto=compress&w=1400"
                    alt="Andean peaks and highland trails in Peru"
                    loading="eager"
                    className="absolute inset-0 w-full h-full object-cover opacity-55"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2c221e] via-[#2c221e]/55 to-black/35 pointer-events-none" />
                <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-8 pb-12 md:pb-16 pt-36">
                    <nav aria-label="Breadcrumb" className="text-[10px] tracking-[0.2em] uppercase text-white/70 mb-5">
                        <Link href="/" className="hover:text-white transition-colors">
                            Home
                        </Link>
                        <span className="mx-2">/</span>
                        <span className="text-white">Blog</span>
                    </nav>
                    <p className="text-[10px] tracking-[0.3em] uppercase text-[#CEAB83] mb-3">
                        Stories &amp; Field Notes
                    </p>
                    <h1 className="font-display text-4xl md:text-6xl font-semibold text-white tracking-wider leading-tight">
                        ANDEAN JOURNAL
                    </h1>
                    <div className="mt-4 h-px w-16 bg-[#8b4c39]" />
                    <p className="mt-5 text-white/80 max-w-2xl text-base md:text-lg font-light leading-relaxed">
                        Dispatches from our guides across Machu Picchu, the Sacred Valley, Madre de Dios, Lake Titicaca, and Lima — written to help you travel with deeper context.
                    </p>
                </div>
            </section>

            {/* ── Featured Lead Story ── */}
            <section className="bg-crema pt-16 md:pt-20 pb-8">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8">
                    <p className="overline-text mb-6">Featured Dispatch</p>
                    <article className="group bg-white border border-tierra/10 shadow-sm hover:shadow-xl transition-all duration-500 grid grid-cols-1 lg:grid-cols-12 overflow-hidden">
                        <Link
                            href={`/blog/${featured.slug}`}
                            className="lg:col-span-7 relative min-h-[280px] md:min-h-[380px] overflow-hidden bg-[#2c221e] block"
                            aria-label={featured.title}
                        >
                            <SafeImage
                                src={featured.image}
                                alt={featured.title}
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent pointer-events-none" />
                            <span className="absolute top-4 left-4 bg-[#8b4c39] text-white text-[9px] tracking-[0.22em] uppercase px-3 py-1">
                                {featured.category}
                            </span>
                        </Link>

                        <div className="lg:col-span-5 p-8 md:p-10 lg:p-12 flex flex-col justify-center">
                            <div className="flex items-center gap-4 text-[11px] text-tierra/55 tracking-wide mb-4">
                                <span className="inline-flex items-center gap-1.5">
                                    <Calendar size={12} strokeWidth={1.5} className="text-[#8b4c39]" />
                                    {featured.date}
                                </span>
                                <span>·</span>
                                <span className="inline-flex items-center gap-1.5">
                                    <Clock size={12} strokeWidth={1.5} className="text-[#8b4c39]" />
                                    {featured.readTime}
                                </span>
                            </div>

                            <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#2c221e] leading-tight group-hover:text-[#8b4c39] transition-colors">
                                <Link href={`/blog/${featured.slug}`}>{featured.title}</Link>
                            </h2>

                            <div className="my-4 h-px w-12 bg-[#8b4c39]" />

                            <p className="text-tierra-light text-[15px] leading-relaxed font-light mb-8">
                                {featured.excerpt}
                            </p>

                            <Link
                                href={`/blog/${featured.slug}`}
                                className="inline-flex items-center gap-2 bg-[#2c221e] hover:bg-[#8b4c39] text-white text-[10px] tracking-[0.25em] uppercase px-6 py-3.5 transition-colors duration-300 w-fit"
                            >
                                <span>Read Full Story</span>
                                <ArrowRight size={12} strokeWidth={1.6} />
                            </Link>
                        </div>
                    </article>
                </div>
            </section>

            {/* ── All Articles Editorial Grid ── */}
            <section className="bg-crema pt-10 pb-24">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8">
                    <div className="flex items-end justify-between gap-4 mb-10">
                        <div>
                            <p className="overline-text mb-2">Recent Articles</p>
                            <h2 className="section-title !text-3xl md:!text-4xl">LATEST STORIES</h2>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {rest.map((article) => (
                            <article
                                key={article.slug}
                                className="group bg-white border border-tierra/10 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col"
                            >
                                <Link
                                    href={`/blog/${article.slug}`}
                                    className="relative aspect-[16/10] overflow-hidden bg-[#2c221e] block"
                                    aria-label={article.title}
                                >
                                    <SafeImage
                                        src={article.image}
                                        alt={article.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                                    <span className="absolute top-3.5 left-3.5 bg-[#2c221e]/85 backdrop-blur-sm text-[#F5EDE0] border border-white/15 text-[9px] tracking-[0.2em] uppercase px-3 py-1">
                                        {article.category}
                                    </span>
                                </Link>

                                <div className="p-6 md:p-7 flex flex-col flex-1">
                                    <div className="flex items-center gap-3 text-[11px] text-tierra/55 mb-3">
                                        <span className="inline-flex items-center gap-1">
                                            <Calendar size={11} strokeWidth={1.5} className="text-[#8b4c39]" />
                                            {article.date}
                                        </span>
                                        <span>·</span>
                                        <span className="inline-flex items-center gap-1">
                                            <Clock size={11} strokeWidth={1.5} className="text-[#8b4c39]" />
                                            {article.readTime}
                                        </span>
                                    </div>

                                    <h3 className="font-display text-2xl font-semibold text-[#2c221e] leading-snug group-hover:text-[#8b4c39] transition-colors">
                                        <Link href={`/blog/${article.slug}`}>{article.title}</Link>
                                    </h3>

                                    <p className="mt-3 text-sm text-tierra-light font-light leading-relaxed line-clamp-3 mb-6">
                                        {article.excerpt}
                                    </p>

                                    <div className="mt-auto pt-4 border-t border-tierra/10 flex items-center justify-between">
                                        <Link
                                            href={`/blog/${article.slug}`}
                                            className="inline-flex items-center gap-1.5 text-[10px] tracking-[0.24em] uppercase text-[#8b4c39] group-hover:text-[#2c221e] transition-colors font-medium"
                                        >
                                            <span>Read Article</span>
                                            <ArrowRight
                                                size={12}
                                                strokeWidth={1.6}
                                                className="transition-transform group-hover:translate-x-1"
                                            />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Editorial Closing CTA ── */}
            <section className="bg-[#2c221e] py-20 text-center border-t border-white/10">
                <div className="max-w-2xl mx-auto px-6">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-[#CEAB83] mb-3">
                        From Story to Expedition
                    </p>
                    <h2 className="font-display text-3xl md:text-5xl font-semibold text-white tracking-wider">
                        TURN INSPIRATION INTO YOUR JOURNEY
                    </h2>
                    <div className="mt-4 h-px w-16 bg-[#8b4c39] mx-auto" />
                    <p className="mt-5 text-white/70 font-light text-sm md:text-base leading-relaxed">
                        Explore our six day-by-day Peruvian packages or browse our five official regions across the Andes, Amazon, and Pacific coast.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/packages"
                            className="w-full sm:w-auto bg-[#8b4c39] hover:bg-[#a35b46] text-white text-[10px] tracking-[0.25em] uppercase px-8 py-4 transition-colors duration-300"
                        >
                            View Official Packages
                        </Link>
                        <Link
                            href="/destinations"
                            className="w-full sm:w-auto border border-white/45 hover:bg-white text-white hover:text-[#2c221e] text-[10px] tracking-[0.25em] uppercase px-8 py-4 transition-colors duration-300"
                        >
                            Explore Destinations
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

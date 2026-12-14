import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Quote, Landmark } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SafeImage from '@/components/SafeImage';
import { trips, type Trip } from '@/data/trips';

export const metadata: Metadata = {
    title: 'Culture & Heritage | Echoes of the Andes',
    description:
        'Discover Peru’s living cultural heritage — from Inca megalithic architecture and Chinchero textiles to Moray’s agricultural engineering and the island communities of Lake Titicaca.',
};

interface HeritageChapter {
    id: string;
    overline: string;
    title: string;
    image: string;
    imageCaption: string;
    paragraphs: string[];
    quote: string;
    quoteAttribution: string;
    facts: string[];
    destinationHref: string;
    destinationLabel: string;
}

const chapters: HeritageChapter[] = [
    {
        id: 'inca-architecture',
        overline: 'Tawantinsuyu · AD 1438 – 1533',
        title: 'Imperial Inca Stonework & Sacred Geography',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/Sacsayhuaman%2C_Cusco%2C_Peru.jpg/1920px-Sacsayhuaman%2C_Cusco%2C_Peru.jpg',
        imageCaption: 'Megalithic limestone walls of Sacsayhuamán overlooking historic Cusco',
        paragraphs: [
            'At the height of Tawantinsuyu — the Inca Empire of the Four Quarters — Cusco stood as the sacred navel of the Andean world. Under Visionary Emperor Pachacutec, master stonemasons fitted multi-ton blocks of andesite and limestone together without mortar so precisely that not even a blade of grass passes between them today.',
            'Across Cusco’s cobbled streets, Qoricancha ("Golden Temple of the Sun"), the zigzagged bastions of Sacsayhuamán, the pink-granite Intihuatana of Pisac, and the cloud-forest sanctuary of Machu Picchu, architecture was never separate from nature: temples were aligned to solstices and carved directly into living mountain bedrock.',
        ],
        quote:
            'In the Andean worldview, stone is not inert matter — it carries memory, anchors sacred mountain spirits, and binds human communities to the landscape.',
        quoteAttribution: 'Cusco & Sacred Valley Oral Tradition',
        facts: [
            'Over 40,000 km of Qhapaq Ñan royal stone highways across the Andes',
            'Sacsayhuamán employed over 20,000 workers across five decades',
            'Seismic-resistant trapezoidal doorways and mortarless ashlar masonry',
        ],
        destinationHref: '/destinations/cusco',
        destinationLabel: 'Explore Cusco & Sacred Valley',
    },
    {
        id: 'chinchero-textiles',
        overline: 'Woven Codices of the Highlands',
        title: 'Living Textile Mastery in Chinchero & Taquile',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Chinchero_Cusco2_0.jpg/1920px-Chinchero_Cusco2_0.jpg',
        imageCaption: 'Highland terraces and colonial-Inca plaza of Chinchero, Sacred Valley',
        paragraphs: [
            'In pre-Columbian Peru, fine textiles (qompi) were prized even higher than gold. Today, at 3,762 meters in the village of Chinchero, Quechua women and girls gather in community courtyards to wash raw alpaca and sheep fleece using grated saqta root — a natural Andean soap — before spinning and dyeing yarn with chilca leaves, qolle flowers, purple corn, and cochineal.',
            'Hundreds of kilometers south on Lake Titicaca, the men of Taquile Island carry forward a complementary UNESCO-recognized tradition, knitting intricate chullos and calendar belts whose geometric pallay motifs encode agricultural cycles, family status, and community lore.',
        ],
        quote:
            'Every woven pattern is a language: the river of the Urubamba, the eye of the puma, the stars that announce planting season.',
        quoteAttribution: 'Chinchero Women’s Weaving Cooperative',
        facts: [
            '100% of Chinchero cooperative sales directly support local weaving families',
            'More than 20 natural crimson and violet shades derived from cochineal + lime juice',
            'Taquile Island textile art inscribed on UNESCO’s Intangible Cultural Heritage list',
        ],
        destinationHref: '/destinations/cusco',
        destinationLabel: 'Discover Chinchero & Sacred Valley',
    },
    {
        id: 'hydraulic-agricultural-engineering',
        overline: 'Science of Altitude & Water',
        title: 'Hydraulic & Agricultural Genius: Moray, Maras & Tambomachay',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Moray%2C_2023_%2813%29.jpg/1920px-Moray%2C_2023_%2813%29.jpg',
        imageCaption: 'Concentric Inca agricultural terraces sculpted into natural sinkholes at Moray',
        paragraphs: [
            'Thriving across vertical landscapes demanded extraordinary ecological mastery. At Moray, Inca engineers reshaped deep natural geologic sinkholes into concentric rings of retaining walls, stone stairs, and irrigation channels — creating temperature differentials of up to 15 °C from top to bottom to adapt potato, quinoa, and maize varieties.',
            'Nearby at Maras, an underground hypersaline spring has been channeled for centuries into thousands of cascading evaporation ponds tended by local families. Above Cusco, the ceremonial fountains and aqueducts of Tambomachay still flow with crystal mountain spring water at constant pressure.',
        ],
        quote:
            'Where others saw sheer cliffs and unpredictable frost, Andean engineers built microclimates that fed millions.',
        quoteAttribution: 'Andean Agronomic Heritage',
        facts: [
            'Peru safeguards over 4,000 native potato varieties and 55 types of maize',
            'Maras salt ponds remain individually owned and harvested by local families',
            'Tambomachay’s twin stone channels pour water at identical flow rates year-round',
        ],
        destinationHref: '/destinations/machu-picchu',
        destinationLabel: 'Explore Inca Trail & Sites',
    },
    {
        id: 'titicaca-communities',
        overline: 'Cradle of Andean Mythology',
        title: 'Totora Reed Worlds & High Altiplano Sanctuaries',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fc/Isla_Taquile%2C_2023_%28035%29.jpg/1920px-Isla_Taquile%2C_2023_%28035%29.jpg',
        imageCaption: 'Stone archways overlooking the cobalt waters of Lake Titicaca on Taquile Island',
        paragraphs: [
            'According to Andean legend, the first Inca rulers Manco Cápac and Mama Ocllo emerged from the waters of Lake Titicaca at 3,830 meters above sea level. Today, the Aymara communities of the Uros Floating Islands continue to anchor and renew entire livable islands, homes, and boats harvested from totora reed beds.',
            'Along the highland road linking Cusco and Puno, history unfolds in layers: from the towering adobe-and-stone columns of the Temple of Wiracocha at Raqchi to the richly painted murals of San Pedro Apóstol in Andahuaylillas, celebrated as the "Sistine Chapel of the Andes."',
        ],
        quote:
            'Ayni — today for you, tomorrow for me — remains the quiet ethical heartbeat of community life across the Altiplano.',
        quoteAttribution: 'Lake Titicaca Community Principle',
        facts: [
            'Lake Titicaca is the world’s highest navigable lake at 3,830 m / 12,570 ft',
            'Fresh totora reed layers are added every 15–20 days to sustain Uros islands',
            'Taquile Island operates without cars on ancestral principles of reciprocity',
        ],
        destinationHref: '/destinations/puno',
        destinationLabel: 'Explore Puno & Lake Titicaca',
    },
];

const culturalTripSlugs = [
    'cusco-and-machu-picchu-by-train',
    '7-day-machu-picchu-walking-vacation',
    'classic-4-day-inca-trail-hike-to-machu-picchu',
    'the-one-and-only-adventure-trip-of-a-lifetime',
];

const fmt = (n: number) => n.toLocaleString('en-US');

export default function CulturePage() {
    const culturalTrips = culturalTripSlugs
        .map((slug) => trips.find((t) => t.slug === slug))
        .filter((t): t is Trip => Boolean(t));

    return (
        <main className="bg-crema text-tierra">
            <Header />

            {/* ── Editorial Hero ── */}
            <section className="relative min-h-[58vh] md:h-[66vh] bg-[#2c221e] flex items-end overflow-hidden">
                <SafeImage
                    src="https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG/1920px-Salineras_de_Maras%2C_Maras%2C_Per%C3%BA%2C_2015-07-30%2C_DD_08.JPG"
                    alt="Ancestral terraced salt ponds of Salineras de Maras in the Sacred Valley"
                    loading="eager"
                    className="absolute inset-0 w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2c221e] via-[#2c221e]/55 to-black/35 pointer-events-none" />
                <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-8 pb-12 md:pb-16 pt-36">
                    <nav aria-label="Breadcrumb" className="text-[10px] tracking-[0.2em] uppercase text-white/70 mb-5">
                        <Link href="/" className="hover:text-white transition-colors">
                            Home
                        </Link>
                        <span className="mx-2">/</span>
                        <span className="text-white">Culture &amp; Heritage</span>
                    </nav>
                    <p className="text-[10px] tracking-[0.3em] uppercase text-[#CEAB83] mb-3">
                        Culture &amp; Heritage
                    </p>
                    <h1 className="font-display text-4xl md:text-6xl font-semibold text-white tracking-wider leading-tight max-w-4xl">
                        A LIVING ANDEAN HERITAGE
                    </h1>
                    <div className="mt-4 h-px w-16 bg-[#8b4c39]" />
                    <p className="mt-5 text-white/80 max-w-2xl text-base md:text-lg font-light leading-relaxed">
                        Peru’s mountains are not a silent museum. Thousands of years of astronomy, hydraulic engineering, Quechua weaving, and Aymara island traditions thrive in daily life along our journeys.
                    </p>
                </div>
            </section>

            {/* ── Editorial Epigraph Band ── */}
            <section className="bg-[#EAD9C4]/65 border-b border-tierra/10 py-14">
                <div className="max-w-3xl mx-auto px-6 text-center">
                    <Landmark className="w-6 h-6 text-[#8b4c39] mx-auto mb-4" strokeWidth={1.4} />
                    <p className="font-display text-2xl md:text-3xl font-semibold text-[#2c221e] leading-snug tracking-wide">
                        &ldquo;To travel thoughtfully through the Andes is to listen to stones shaped five centuries ago — and to the families who still speak their language today.&rdquo;
                    </p>
                </div>
            </section>

            {/* ── Alternating Narrative Chapters ── */}
            <section className="bg-crema py-16 md:py-24">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8 space-y-20 md:space-y-28">
                    {chapters.map((chapter, idx) => {
                        const isReversed = idx % 2 === 1;
                        return (
                            <article
                                key={chapter.id}
                                id={chapter.id}
                                className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center"
                            >
                                {/* Photograph + Caption */}
                                <figure className={`lg:col-span-6 ${isReversed ? 'lg:order-2' : ''}`}>
                                    <div className="relative aspect-[16/11] overflow-hidden bg-[#2c221e] border border-tierra/10 shadow-sm">
                                        <SafeImage
                                            src={chapter.image}
                                            alt={chapter.title}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <figcaption className="mt-3 text-xs text-tierra/60 italic tracking-wide">
                                        {chapter.imageCaption}
                                    </figcaption>
                                </figure>

                                {/* Editorial Text + Pull-Quote */}
                                <div className={`lg:col-span-6 ${isReversed ? 'lg:order-1' : ''}`}>
                                    <p className="overline-text mb-2">{chapter.overline}</p>
                                    <h2 className="font-display text-3xl md:text-4xl font-semibold text-[#2c221e] leading-tight">
                                        {chapter.title}
                                    </h2>
                                    <div className="mt-4 mb-6 h-px w-12 bg-[#8b4c39]" />

                                    <div className="space-y-4">
                                        {chapter.paragraphs.map((p, i) => (
                                            <p
                                                key={i}
                                                className="text-tierra-light text-[15px] md:text-base leading-relaxed font-light"
                                            >
                                                {p}
                                            </p>
                                        ))}
                                    </div>

                                    {/* Highlighted Pull Quote */}
                                    <blockquote className="mt-6 border-l-4 border-[#8b4c39] bg-white/80 px-5 py-4 shadow-sm">
                                        <div className="flex items-start gap-2.5">
                                            <Quote
                                                size={16}
                                                strokeWidth={1.5}
                                                className="text-[#8b4c39] shrink-0 mt-0.5"
                                            />
                                            <div>
                                                <p className="text-sm text-[#2c221e] italic leading-relaxed">
                                                    {chapter.quote}
                                                </p>
                                                <cite className="mt-1.5 block not-italic text-[10px] tracking-[0.2em] uppercase text-[#4a5335]">
                                                    — {chapter.quoteAttribution}
                                                </cite>
                                            </div>
                                        </div>
                                    </blockquote>

                                    {/* Historical & Cultural Facts */}
                                    <ul className="mt-6 space-y-2">
                                        {chapter.facts.map((fact) => (
                                            <li
                                                key={fact}
                                                className="flex items-start gap-2.5 text-xs text-tierra/80 tracking-wide"
                                            >
                                                <span className="text-[#8b4c39] text-[8px] mt-1">◆</span>
                                                <span>{fact}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <div className="mt-7">
                                        <Link
                                            href={chapter.destinationHref}
                                            className="inline-flex items-center gap-2 text-[11px] tracking-[0.24em] uppercase text-[#8b4c39] border-b border-[#8b4c39] pb-0.5 hover:text-[#2c221e] hover:border-[#2c221e] transition-colors"
                                        >
                                            <span>{chapter.destinationLabel}</span>
                                            <ArrowRight size={12} strokeWidth={1.6} />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* ── Experience This Heritage in Person (Linked Cultural Packages) ── */}
            <section className="bg-[#EAD9C4]/55 border-t border-tierra/10 py-20 md:py-24">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                        <div>
                            <p className="overline-text mb-2">Cultural Itineraries</p>
                            <h2 className="section-title !text-3xl md:!text-5xl">
                                EXPERIENCE THIS HERITAGE IN PERSON
                            </h2>
                            <div className="mt-4 h-px w-16 bg-[#8b4c39]" />
                        </div>
                        <Link href="/packages" className="cta-link shrink-0">
                            View All 6 Journeys →
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {culturalTrips.map((trip) => (
                            <article
                                key={trip.slug}
                                className="group bg-white border border-tierra/10 shadow-sm hover:shadow-lg transition-all duration-500 flex flex-col sm:flex-row overflow-hidden"
                            >
                                <Link
                                    href={`/packages/${trip.slug}`}
                                    className="relative sm:w-52 md:w-60 shrink-0 min-h-[200px] overflow-hidden bg-[#2c221e]"
                                    aria-label={trip.title}
                                >
                                    <SafeImage
                                        src={trip.heroImage}
                                        alt={trip.title}
                                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <span className="absolute top-3 left-3 bg-[#8b4c39] text-white text-[9px] tracking-[0.2em] uppercase px-2.5 py-1">
                                        {trip.durationDays} Days
                                    </span>
                                </Link>
                                <div className="p-6 flex flex-col justify-between flex-1">
                                    <div>
                                        <p className="text-[10px] tracking-[0.2em] uppercase text-[#4a5335]">
                                            {trip.difficulty} · Begins in {trip.beginsEnds}
                                        </p>
                                        <h3 className="mt-1 font-display text-2xl font-semibold text-[#2c221e] leading-snug group-hover:text-[#8b4c39] transition-colors">
                                            <Link href={`/packages/${trip.slug}`}>{trip.title}</Link>
                                        </h3>
                                        <p className="mt-2 text-xs text-tierra-light font-light leading-relaxed line-clamp-3">
                                            {trip.subtitle}
                                        </p>
                                    </div>
                                    <div className="mt-5 pt-4 border-t border-tierra/10 flex items-center justify-between gap-3">
                                        <p className="text-sm font-medium text-[#8b4c39]">
                                            From ${fmt(trip.priceUsd)} USD
                                        </p>
                                        <Link
                                            href={`/packages/${trip.slug}`}
                                            className="inline-flex items-center gap-1.5 border border-[#2c221e] text-[#2c221e] hover:bg-[#2c221e] hover:text-white text-[10px] tracking-[0.2em] uppercase px-4 py-2 transition-colors"
                                        >
                                            <span>View Itinerary</span>
                                            <ArrowRight size={11} strokeWidth={1.6} />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── Secondary Bespoke Contact CTA ── */}
            <section className="relative bg-[#2c221e] py-20 text-center overflow-hidden border-t border-white/10">
                <div className="relative z-10 max-w-2xl mx-auto px-6">
                    <p className="text-[10px] tracking-[0.3em] uppercase text-[#CEAB83] mb-3">
                        Private Cultural Departures
                    </p>
                    <h2 className="font-display text-3xl md:text-5xl font-semibold text-white tracking-wider">
                        TRAVEL DEEPER WITH LOCAL HISTORIANS
                    </h2>
                    <div className="mt-4 h-px w-16 bg-[#8b4c39] mx-auto" />
                    <p className="mt-5 text-white/70 font-light leading-relaxed text-sm md:text-base">
                        Have questions about acclimatization, private Sacred Valley weaving visits, or extending your journey to Lake Titicaca? Our Peru team is glad to advise.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/packages"
                            className="w-full sm:w-auto bg-[#8b4c39] hover:bg-[#a35b46] text-white text-[10px] tracking-[0.25em] uppercase px-8 py-4 transition-colors duration-300"
                        >
                            Explore Official Packages
                        </Link>
                        <Link
                            href="/contact"
                            className="w-full sm:w-auto border border-white/45 hover:bg-white text-white hover:text-[#2c221e] text-[10px] tracking-[0.25em] uppercase px-8 py-4 transition-colors duration-300"
                        >
                            Speak With a Specialist
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

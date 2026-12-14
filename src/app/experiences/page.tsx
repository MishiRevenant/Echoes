import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Compass, Mountain, Sparkles, MapPin } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import SafeImage from '@/components/SafeImage';
import { trips, type Trip } from '@/data/trips';

export const metadata: Metadata = {
    title: 'Curated Experiences | Echoes of the Andes',
    description:
        'Explore the authentic Peruvian experiences woven into our official journeys — from Inca Trail treks and Quechua weaving in Chinchero to Puerto Maldonado Amazon lodges and Lake Titicaca.',
};

interface ExperienceItem {
    id: string;
    overline: string;
    title: string;
    region: string;
    destinationSlug: string;
    image: string;
    summary: string;
    highlights: string[];
    tripSlugs: string[];
}

const experiencesList: ExperienceItem[] = [
    {
        id: 'inca-trail-trekking',
        overline: 'Sacred Stone Highways',
        title: 'Inca Trail Trekking to Inti Punku',
        region: 'Machu Picchu & Cloud Forest',
        destinationSlug: 'machu-picchu',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7a/Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg/1920px-Above_the_Winay_Wayna_ruins_on_the_one-day_Inca_Trail_to_Machu_Picchu.jpg',
        summary:
            'Walk in the footsteps of Inca messengers along original granite staircases winding through semitropical cloud forest. Whether embarking on the 1-day climb from Km 104 past Wiñay Wayna or the full 4-day expedition from Km 82 over Warmiwañusca Pass (4,260 m), every trekker arrives through Inti Punku — the Sun Gate — for an unforgettable first view of Machu Picchu.',
        highlights: [
            'Km 104 cloud-forest ascent past Chachabamba & secluded waterfalls',
            'Terraced citadel of Wiñay Wayna ("Forever Young") at 2,650 m',
            'Classic 4-day camping trek with dedicated porters & trail chef',
            'Panoramic upper-terrace arrival via Inti Punku + private Circuit 3 tour',
        ],
        tripSlugs: [
            'short-2-day-inca-trail-hike',
            'classic-4-day-inca-trail-hike-to-machu-picchu',
            'machu-picchu-multi-sport-adventure',
            '7-day-machu-picchu-walking-vacation',
        ],
    },
    {
        id: 'sacred-valley-weaving',
        overline: 'Living Quechua Heritage',
        title: 'Sacred Valley & Ancestral Andean Weaving',
        region: 'Chinchero, Maras, Moray & Pisac',
        destinationSlug: 'cusco',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e8/Chinchero_Cusco2_0.jpg/1920px-Chinchero_Cusco2_0.jpg',
        summary:
            'Meet Quechua master weavers in Chinchero who spin alpaca wool and extract vibrant dyes from native plants and cochineal insects using centuries-old methods. Continue across dirt roads to family-harvested salt evaporation ponds at Maras, concentric agricultural terraces at Moray, the pink-granite temples of Pisac, and the living Inca streets of Ollantaytambo.',
        highlights: [
            'Traditional dyeing & backstrap-loom demonstrations in Chinchero',
            'Thousands of terraced pink-white salt pans at Salineras de Maras',
            'Concentric Inca agricultural microclimate terraces at Moray',
            'Guided hikes through Pisac’s Intihuatana & Ollantaytambo fortress',
        ],
        tripSlugs: [
            'cusco-and-machu-picchu-by-train',
            'machu-picchu-multi-sport-adventure',
            '7-day-machu-picchu-walking-vacation',
            'the-one-and-only-adventure-trip-of-a-lifetime',
        ],
    },
    {
        id: 'amazon-wildlife-lodges',
        overline: 'Southern Peruvian Rainforest',
        title: 'Amazon Wildlife & Remote Jungle Lodges',
        region: 'Puerto Maldonado, Madre de Dios',
        destinationSlug: 'amazon',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/Los_Amigos%2C_Madre_de_Dios%2C_Peru.JPG/1920px-Los_Amigos%2C_Madre_de_Dios%2C_Peru.JPG',
        summary:
            'Trade high Andean peaks for the lush river systems of Madre de Dios. After a scenic riverboat journey from Puerto Maldonado, settle into a full-board rainforest lodge surrounded by primary canopy. Trained local naturalists guide daily canoe paddles across oxbow lakes and deep-forest wetland walks tailored to wildlife sightings.',
        highlights: [
            '1.5 to 3.5-hour motorized riverboat journey into primary rainforest',
            'Canoe excursions on oxbow lakes teeming with tropical birdlife',
            'Habitat of endangered giant river otters and black caiman',
            'Eco-conscious jungle lodges with private baths & homemade meals',
        ],
        tripSlugs: ['the-one-and-only-adventure-trip-of-a-lifetime'],
    },
    {
        id: 'lake-titicaca-living-culture',
        overline: 'High Altiplano & Island Traditions',
        title: 'Lake Titicaca, Uros Reeds & Taquile Knitters',
        region: 'Puno & Andean Altiplano (3,830 m)',
        destinationSlug: 'puno',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/80/023_Uros_Islands_of_Reeds_Lake_Titicaca_Peru_3074_%2815181518852%29.jpg/1920px-023_Uros_Islands_of_Reeds_Lake_Titicaca_Peru_3074_%2815181518852%29.jpg',
        summary:
            'Cross the dramatic highland corridor from Cusco to Puno with stops at Andahuaylillas ("Sistine Chapel of the Andes") and the monumental Inca temple of Raqchi. From Puno’s lakeshore, navigate the cobalt waters of Lake Titicaca to step onto hand-woven totora reed islands with Aymara families and stroll vehicle-free Taquile Island.',
        highlights: [
            'Aymara totora-reed island building demonstrations on Uros',
            'Taquile Island walk meeting local men renowned for fine knitting',
            'Lunch in a family-run traditional island community diner',
            'Scenic Altiplano overland route via Andahuaylillas & Raqchi',
        ],
        tripSlugs: ['the-one-and-only-adventure-trip-of-a-lifetime'],
    },
    {
        id: 'rainbow-mountain-multisport',
        overline: 'High-Altitude Active Adventure',
        title: 'Rainbow Mountain & Sacred Valley Biking',
        region: 'Vinicunca (5,036 m) & Urubamba Valley',
        destinationSlug: 'cusco',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Vinicunca_%28Rainbow_Mountain%29.jpg/1920px-Vinicunca_%28Rainbow_Mountain%29.jpg',
        summary:
            'Designed for active travelers craving varied terrain. Descend 15 km by mountain bike from the high plateau of Moray down wide dirt trails into the Urubamba River valley, and challenge yourself on a high-altitude day trek to the mineral-striped summit ridge of Rainbow Mountain at 16,522 feet (with optional local horse support).',
        highlights: [
            '20–21 km mountain bike ride from Moray plateau to Ollantaytambo',
            'Quality mountain bikes, helmets, and gloves included',
            'Guided ascent to Rainbow Mountain viewpoint (5,036 m / 16,522 ft)',
            'Optional horse rental from local Quechua wranglers on the ascent',
        ],
        tripSlugs: ['machu-picchu-multi-sport-adventure'],
    },
    {
        id: 'cusco-architecture-rail',
        overline: 'Imperial Stonework & Scenic Rail',
        title: 'Cusco Imperial Heritage, Rail & Gastronomy',
        region: 'Cusco Historic Center & Urubamba Canyon',
        destinationSlug: 'cusco',
        image: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG/1920px-Catedral%2C_Plaza_de_Armas%2C_Cusco%2C_Per%C3%BA%2C_2015-07-31%2C_DD_73.JPG',
        summary:
            'Explore the fusion of Inca and colonial worlds on unhurried walking tours through Cusco’s cobbled lanes, Plaza de Armas, and Qoricancha ("Golden Temple of the Sun"), paired with easy downhill walks from Tambomachay and Qenko to megalithic Sacsayhuamán, panoramic valley trains, and evenings free to savor Peru’s acclaimed culinary scene.',
        highlights: [
            'Guided Cusco walking tour: Plaza de Armas, markets & Qoricancha',
            'Downhill archaeological walk: Tambomachay, Qenko & Sacsayhuamán',
            'Panoramic rail journey along the Urubamba River to Aguas Calientes',
            'Handpicked 3-star boutique hotels with regional dining freedom',
        ],
        tripSlugs: [
            'cusco-and-machu-picchu-by-train',
            '7-day-machu-picchu-walking-vacation',
            'the-one-and-only-adventure-trip-of-a-lifetime',
        ],
    },
];

const fmt = (n: number) => n.toLocaleString('en-US');

export default function ExperiencesPage() {
    return (
        <main className="bg-crema text-tierra">
            <Header />

            {/* ── Editorial Hero (Consistent with /destinations/[slug] & /packages) ── */}
            <section className="relative min-h-[58vh] md:h-[66vh] bg-[#2c221e] flex items-end overflow-hidden">
                <SafeImage
                    src="https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Inca_Trail%2C_Peru_-_52390133322.jpg/1920px-Inca_Trail%2C_Peru_-_52390133322.jpg"
                    alt="Inca Trail trekking through the Peruvian Andes"
                    loading="eager"
                    className="absolute inset-0 w-full h-full object-cover opacity-65"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2c221e] via-[#2c221e]/55 to-black/35 pointer-events-none" />
                <div className="relative z-10 w-full max-w-[1200px] mx-auto px-6 md:px-8 pb-12 md:pb-16 pt-36">
                    <nav aria-label="Breadcrumb" className="text-[10px] tracking-[0.2em] uppercase text-white/70 mb-5">
                        <Link href="/" className="hover:text-white transition-colors">
                            Home
                        </Link>
                        <span className="mx-2">/</span>
                        <span className="text-white">Experiences</span>
                    </nav>
                    <p className="text-[10px] tracking-[0.3em] uppercase text-[#CEAB83] mb-3">
                        Authentic Encounters
                    </p>
                    <h1 className="font-display text-4xl md:text-6xl font-semibold text-white tracking-wider leading-tight max-w-4xl">
                        BEYOND SIGHTSEEING
                    </h1>
                    <div className="mt-4 h-px w-16 bg-[#8b4c39]" />
                    <p className="mt-5 text-white/80 max-w-2xl text-base md:text-lg font-light leading-relaxed">
                        Every experience below is part of our six official journeys — connecting you directly with Andean trails, Quechua and Aymara artisans, rainforest naturalists, and living Inca engineering.
                    </p>
                </div>
            </section>

            {/* ── Alternating Editorial Experience Cards ── */}
            <section className="bg-crema py-16 md:py-24">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8 space-y-14 md:space-y-20">
                    {experiencesList.map((exp, idx) => {
                        const includedTrips = exp.tripSlugs
                            .map((slug) => trips.find((t) => t.slug === slug))
                            .filter((t): t is Trip => Boolean(t));
                        const isReversed = idx % 2 === 1;

                        return (
                            <article
                                key={exp.id}
                                id={exp.id}
                                className="bg-white border border-tierra/10 shadow-sm overflow-hidden"
                            >
                                <div className="grid grid-cols-1 lg:grid-cols-12">
                                    {/* Image Column */}
                                    <div
                                        className={`lg:col-span-6 relative min-h-[280px] md:min-h-[380px] overflow-hidden bg-[#2c221e] group ${
                                            isReversed ? 'lg:order-2' : ''
                                        }`}
                                    >
                                        <SafeImage
                                            src={exp.image}
                                            alt={exp.title}
                                            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none" />
                                        <div className="absolute top-4 left-4 flex items-center gap-2">
                                            <span className="bg-[#8b4c39] text-white text-[9px] tracking-[0.22em] uppercase px-3 py-1">
                                                0{idx + 1} · {exp.overline}
                                            </span>
                                        </div>
                                        <Link
                                            href={`/destinations/${exp.destinationSlug}`}
                                            className="absolute bottom-4 left-4 right-4 inline-flex items-center justify-between text-white/90 hover:text-[#CEAB83] text-xs bg-black/40 backdrop-blur-sm px-3.5 py-2 border border-white/15 transition-colors"
                                        >
                                            <span className="inline-flex items-center gap-1.5">
                                                <MapPin size={12} strokeWidth={1.5} className="text-[#CEAB83]" />
                                                {exp.region}
                                            </span>
                                            <span className="text-[9px] tracking-[0.2em] uppercase">
                                                Destination →
                                            </span>
                                        </Link>
                                    </div>

                                    {/* Narrative + Included Packages Column */}
                                    <div
                                        className={`lg:col-span-6 p-7 md:p-10 lg:p-11 flex flex-col justify-between ${
                                            isReversed ? 'lg:order-1' : ''
                                        }`}
                                    >
                                        <div>
                                            <p className="overline-text mb-2">{exp.overline}</p>
                                            <h2 className="font-display text-2xl md:text-3xl font-semibold text-[#2c221e] leading-tight">
                                                {exp.title}
                                            </h2>
                                            <div className="mt-3.5 mb-5 h-px w-12 bg-[#8b4c39]" />
                                            <p className="text-tierra-light text-[15px] leading-relaxed font-light">
                                                {exp.summary}
                                            </p>

                                            <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5">
                                                {exp.highlights.map((item) => (
                                                    <li
                                                        key={item}
                                                        className="flex items-start gap-2 text-xs text-tierra/85 leading-snug"
                                                    >
                                                        <Sparkles
                                                            size={12}
                                                            strokeWidth={1.6}
                                                            className="text-[#8b4c39] shrink-0 mt-0.5"
                                                        />
                                                        <span>{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        {/* Official Packages Including This Experience */}
                                        <div className="mt-8 pt-6 border-t border-tierra/10">
                                            <p className="text-[10px] tracking-[0.25em] uppercase text-[#4a5335] font-medium mb-3 flex items-center gap-1.5">
                                                <Compass size={12} strokeWidth={1.6} />
                                                Included in {includedTrips.length}{' '}
                                                {includedTrips.length === 1 ? 'Official Journey' : 'Official Journeys'}
                                            </p>
                                            <div className="space-y-2">
                                                {includedTrips.map((trip) => (
                                                    <Link
                                                        key={trip.slug}
                                                        href={`/packages/${trip.slug}`}
                                                        className="group/trip flex items-center justify-between gap-3 px-3.5 py-2.5 bg-crema/65 hover:bg-[#2c221e] border border-tierra/10 transition-colors duration-300"
                                                    >
                                                        <div className="min-w-0">
                                                            <span className="block text-sm font-medium text-[#2c221e] group-hover/trip:text-white truncate transition-colors">
                                                                {trip.title}
                                                            </span>
                                                            <span className="block text-[10px] tracking-[0.14em] uppercase text-tierra/55 group-hover/trip:text-[#CEAB83]">
                                                                {trip.durationDays} Days · {trip.difficulty} · From $
                                                                {fmt(trip.priceUsd)} USD
                                                            </span>
                                                        </div>
                                                        <ArrowRight
                                                            size={13}
                                                            strokeWidth={1.6}
                                                            className="text-[#8b4c39] group-hover/trip:text-[#CEAB83] shrink-0 transition-transform group-hover/trip:translate-x-0.5"
                                                        />
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* ── Closing Editorial Banner ── */}
            <section className="relative bg-[#2c221e] py-20 text-center overflow-hidden border-t border-white/10">
                <div className="absolute inset-0 bg-gradient-to-br from-[#4a5335]/30 via-transparent to-[#8b4c39]/25 pointer-events-none" />
                <div className="relative z-10 max-w-2xl mx-auto px-6">
                    <Mountain className="w-6 h-6 text-[#CEAB83] mx-auto mb-3" strokeWidth={1.4} />
                    <p className="text-[10px] tracking-[0.3em] uppercase text-[#CEAB83] mb-3">
                        Compare All Departures
                    </p>
                    <h2 className="font-display text-3xl md:text-5xl font-semibold text-white tracking-wider">
                        FIND YOUR IDEAL PERU ITINERARY
                    </h2>
                    <div className="mt-4 h-px w-16 bg-[#8b4c39] mx-auto" />
                    <p className="mt-5 text-white/70 font-light leading-relaxed text-sm md:text-base">
                        Filter all six official journeys by duration, difficulty, and destination — or let our local specialists craft a custom itinerary around your favorite experiences.
                    </p>
                    <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/packages"
                            className="w-full sm:w-auto bg-[#8b4c39] hover:bg-[#a35b46] text-white text-[10px] tracking-[0.25em] uppercase px-8 py-4 transition-colors duration-300"
                        >
                            Explore All 6 Packages
                        </Link>
                        <Link
                            href="/contact"
                            className="w-full sm:w-auto border border-white/45 hover:bg-white text-white hover:text-[#2c221e] text-[10px] tracking-[0.25em] uppercase px-8 py-4 transition-colors duration-300"
                        >
                            Plan a Custom Journey
                        </Link>
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, Clock, Calendar, Tag } from 'lucide-react';

interface PageProps {
    params: { slug: string };
}

const articles: Record<string, {
    slug: string;
    title: string;
    category: string;
    date: string;
    readTime: string;
    excerpt: string;
    image: string;
    body: string[];
    tips?: { title: string; items: string[] };
    relatedImages?: string[];
}> = {
    'dawn-at-machu-picchu': {
        slug: 'dawn-at-machu-picchu',
        title: 'Dawn at Machu Picchu: A Guide to Sunrise Access',
        category: 'Destinations',
        date: 'March 28, 2026',
        readTime: '6 min read',
        excerpt: 'There is a very specific quality of light that touches Machu Picchu in the first hour after dawn.',
        image: 'https://images.pexels.com/photos/2356059/pexels-photo-2356059.jpeg?auto=compress&w=1400',
        body: [
            'There is a very specific quality of light that touches Machu Picchu in the first hour after dawn — a golden silence that transforms the citadel into something even more extraordinary than the photographs suggest. The mist retreats slowly, revealing stone terrace after stone terrace, as if the ancient city is unveiling itself to you personally.',
            'Accessing Machu Picchu at sunrise requires planning. The citadel opens at 06:00, but the most coveted slots — Gate 1 (sunrise access) — sell out weeks in advance during peak season (May–October). Booking through an authorised operator like Echoes of the Andes ensures your entry time is secured.',
            'The journey from Aguas Calientes begins before dawn. Buses depart from the base station at 05:30, and the serpentine road climbs through cloud forest in complete darkness. By the time the bus drops you at the main gate, the horizon is already turning amber behind the peaks of Huayna Picchu.',
            'Once inside, resist the urge to rush to the classic viewpoint. Instead, walk slowly along the agricultural terraces to the east. This is where the first light strikes, and where you are most likely to find yourself alone with the citadel — a privilege that lasts only about twenty minutes before the crowds arrive.',
            'The morning fog is not an inconvenience at Machu Picchu — it is part of the spectacle. Some of the most extraordinary photographs of the site are taken when cloud fills the valley below while the sun illuminates the upper structures. Come prepared for either conditions: clear skies or dramatic mist.',
        ],
        tips: {
            title: 'Practical Information',
            items: [
                'Book entrance tickets 60–90 days in advance during high season',
                'Gate 1 (06:00–12:00) offers the best chance of peaceful sunrise moments',
                'Buses from Aguas Calientes run from 05:30; arrive 30 minutes early',
                'Bring layers — temperatures at dawn can drop to 5°C even in summer',
                'Food and drink are not allowed inside the citadel; eat a full breakfast before entering',
                'Hire a certified guide for deeper context on the Inca astronomical alignments',
            ],
        },
        relatedImages: [
            'https://images.pexels.com/photos/2404370/pexels-photo-2404370.jpeg?auto=compress&w=700',
            'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&w=700',
        ],
    },
    'lima-gastronomy': {
        slug: 'lima-gastronomy',
        title: "Lima's New Wave Gastronomy: Beyond Ceviche",
        category: 'Food & Culture',
        date: 'March 15, 2026',
        readTime: '8 min read',
        excerpt: "Lima has long been celebrated as one of the world's great food capitals.",
        image: 'https://images.pexels.com/photos/3483098/pexels-photo-3483098.jpeg?auto=compress&w=1400',
        body: [
            'Lima has long been celebrated as one of the world\'s great food capitals, but the city\'s culinary scene continues to reinvent itself at a dizzying pace. Beyond the iconic ceviche and lomo saltado, a new generation of Peruvian chefs is reimagining the country\'s extraordinary biodiversity through the lens of haute cuisine.',
            'The story begins in the markets. Surquillo Market No. 1 and Mercado San Miguel overflow with ingredients unknown to most of the world: more than 3,000 varieties of potato, dozens of chilli pepper cultivars, Amazonian fruits like camu-camu and cocona, and freshwater fish from rivers that feed into the Amazon.',
            'Central, the restaurant of Virgilio Martínez, has consistently ranked among the world\'s top five restaurants since 2013. But it is not alone. Maido, Kjolle, and Astrid y Gastón each offer a different prism through which to understand Peru\'s multicultural culinary heritage — Japanese-Peruvian (Nikkei), Amazonian, and Andean-coastal fusion respectively.',
            'The cocktail scene has followed suit. Pisco, Peru\'s national spirit, is experiencing a renaissance driven by small-batch producers from Ica and Arequipa. Pisco sours have evolved far beyond the classic lemon-and-egg-white preparation; Barranco\'s bars serve pisco infused with purple corn, lucuma, and even passion fruit from the Loreto jungle.',
            'For the visitor willing to look beyond the tourist circuit, Lima rewards handsomely. A morning at the fish market of Chorrillos, followed by lunch at a local cevichería in Breña, reveals a city eating extraordinarily well at every level of society — not just in the white-tablecloth restaurants of Miraflores.',
        ],
        tips: {
            title: 'Where to Eat',
            items: [
                'Central (Barranco) — 14-course tasting menu exploring Peruvian ecosystems by altitude',
                'Maido (Miraflores) — Nikkei cuisine at its finest; book 3–4 weeks ahead',
                'El Mordisco (Chorrillos) — outstanding ceviche without the tourist premium',
                'La Mar (Miraflores) — Gastón Acurio\'s celebration of Peruvian seafood',
                'Isolina (Barranco) — traditional Lima home cooking elevated to an art form',
                'Tanta (multiple locations) — accessible Peruvian classics, ideal for lunch',
            ],
        },
        relatedImages: [
            'https://images.pexels.com/photos/5137664/pexels-photo-5137664.jpeg?auto=compress&w=700',
            'https://images.pexels.com/photos/4388196/pexels-photo-4388196.jpeg?auto=compress&w=700',
        ],
    },
    'andean-condor-colca': {
        slug: 'andean-condor-colca',
        title: "The Andean Condor of Colca: Nature's Greatest Spectacle",
        category: 'Wildlife',
        date: 'March 5, 2026',
        readTime: '5 min read',
        excerpt: 'At Cruz del Cóndor, 3,400 metres above sea level, we witness one of the planet\'s most breathtaking natural phenomena.',
        image: 'https://images.pexels.com/photos/4388270/pexels-photo-4388270.jpeg?auto=compress&w=1400',
        body: [
            'At Cruz del Cóndor, 3,400 metres above sea level, one of the planet\'s most breathtaking natural phenomena unfolds in complete silence. The Andean condor — with a wingspan reaching 3.3 metres and weighing up to 15 kilograms — rises on thermal currents from the valley floor of the Colca Canyon, passing within arm\'s reach of those fortunate enough to be there.',
            'The condor (Vultur gryphus) is the world\'s largest flying bird by combined weight and wingspan. In Andean cosmology, it is a sacred messenger between the human world and the realm of the gods — the Apu, or mountain spirits. To see one in flight is, for many, a profoundly spiritual experience, regardless of one\'s beliefs.',
            'Colca Canyon itself is one of the world\'s deepest gorges, reaching 3,270 metres at its deepest point — more than twice the depth of the Grand Canyon. The canyon cuts through terraces built by pre-Inca cultures 2,000 years ago, and these terraces, still farmed today, create a landscape of extraordinary geometric beauty.',
            'The best viewing hours are between 09:00 and 10:30, when thermal columns rise from the canyon floor as the sun warms the dark rock. On a good morning, dozens of condors can be seen simultaneously, riding the thermals in long, lazy circles. By midday, they disperse across the canyon in search of carrion.',
            'The two-day route from Arequipa via Chivay is the standard approach. Overnight in Chivay or Yanque allows you to acclimatise before the 04:00 departure to Cruz del Cóndor. An Echoes of the Andes private guide will position you in the optimal location and provide context on condor behaviour and Collagua culture.',
        ],
        tips: {
            title: 'Visitor Information',
            items: [
                'Best viewing: 09:00–10:30, year-round (dry season June–August is clearest)',
                'Drive from Arequipa to Colca Canyon: 4–5 hours',
                'Altitude at Cruz del Cóndor: 3,400 m — acclimatise for 1 day beforehand',
                'Entrance fee to Colca Canyon: approx. 70 PEN (tourist ticket)',
                'Bring warm layers — morning temperatures can be below 5°C',
                'Dawn photography: 50–400mm zoom lens recommended',
            ],
        },
        relatedImages: [
            'https://images.pexels.com/photos/2356053/pexels-photo-2356053.jpeg?auto=compress&w=700',
            'https://images.pexels.com/photos/4137786/pexels-photo-4137786.jpeg?auto=compress&w=700',
        ],
    },
    'amazon-biodiversity': {
        slug: 'amazon-biodiversity',
        title: "Into the Amazon: A Week in Peru's Biodiversity Hotspot",
        category: 'Nature',
        date: 'February 20, 2026',
        readTime: '10 min read',
        excerpt: 'The Peruvian Amazon holds more species per square kilometre than almost anywhere on Earth.',
        image: 'https://images.pexels.com/photos/3389029/pexels-photo-3389029.jpeg?auto=compress&w=1400',
        body: [
            'The Peruvian Amazon holds more species per square kilometre than almost anywhere on Earth. Madre de Dios, in the south-eastern corner of Peru, contains Manu National Park — one of the few places left on the planet where it is still possible to encounter jaguars, giant river otters, and harpy eagles in a single week.',
            'The journey into Manu begins in Cusco, at 3,400 metres above sea level, and descends through four distinct ecological zones to reach the lowland rainforest at 300 metres. This vertical transect — cloud forest, high jungle, foothill forest, and terra firme — passes through more bird species than are found in all of Europe.',
            'Our naturalist guide, César, has worked in Manu for seventeen years. On the second morning, he identifies a rufous-tailed jacamar by a single call before the bird becomes visible. By day five, we have recorded 214 species — including a family of giant otters at the oxbow lake of Cocha Salvador, fishing in formation with military precision.',
            'The nights in the Amazon are as full of life as the days. After dark, guided torch-lit walks reveal caimans in the river shallows, sleeping toucans roosting low in the understory, and tree frogs the colour of jade and poison. The soundscape alone — cicadas, frogs, owls, and unidentified rustlings — is worth the journey.',
            'Sustainable lodges in Madre de Dios operate under strict protocols that protect the forest and support local communities. Revenue from responsible ecotourism is now the primary economic driver for conservation in Manu buffer zones, giving local families a direct financial incentive to protect the ecosystem.',
        ],
        tips: {
            title: 'Planning Your Amazon Expedition',
            items: [
                'Best season: May–October (dry season) for wildlife visibility and road access',
                'Minimum recommended stay: 5–7 nights for meaningful wildlife encounters',
                'Entry to Manu National Park restricted; book through a licensed operator',
                'Yellow fever vaccination required; malaria prophylaxis recommended',
                'Packing essentials: lightweight long sleeves, rubber boots, quality binoculars',
                'Disconnect completely — lodges operate without WiFi to preserve the experience',
            ],
        },
        relatedImages: [
            'https://images.pexels.com/photos/2356059/pexels-photo-2356059.jpeg?auto=compress&w=700',
            'https://images.pexels.com/photos/4388167/pexels-photo-4388167.jpeg?auto=compress&w=700',
        ],
    },
    'titicaca-uros-islands': {
        slug: 'titicaca-uros-islands',
        title: 'Life on the Floating Islands of Lake Titicaca',
        category: 'Culture',
        date: 'February 8, 2026',
        readTime: '7 min read',
        excerpt: 'The Uros people have built their entire world from totora reeds.',
        image: 'https://images.pexels.com/photos/4388167/pexels-photo-4388167.jpeg?auto=compress&w=1400',
        body: [
            'The Uros people have built their entire world — homes, boats, even the islands themselves — from totora reeds. For at least seven centuries, this ancient civilisation has lived on the surface of the world\'s highest navigable lake, at 3,812 metres above sea level, on islands that must be constantly rebuilt as the reeds decay from below.',
            'The floating islands of Lake Titicaca are not a tourist fabrication. They are living communities where families are born, grow old, and die in a landscape of their own making. Each island is roughly the size of a basketball court and home to between three and ten families. Beneath your feet, you can feel the island flex gently under your weight — a surreal sensation that never quite loses its strangeness.',
            'Totora reeds are the foundation of Uros life. They are harvested from the lake margins, dried, and woven into mats that form the floating base. Fresh reeds are continuously added to the surface as the lower layers decompose. The reeds are also eaten — their soft white interior has a mild, slightly sweet flavour — and used to make the iconic dragon-headed boats that serve as water taxis and ceremonial vessels.',
            'Taquile Island, accessible by a 45-minute boat ride from the Uros communities, offers a contrasting experience. The Taquile people are famous for their textile art — intricate weavings that the UNESCO has recognised as part of the Intangible Cultural Heritage of Humanity. The island has no vehicles, no dogs, and operates on a collective economic system that dates back centuries.',
            'Lake Titicaca at sunset, seen from the deck of a slow boat returning to Puno, is among the most affecting landscapes in South America. The water changes colour — from deep cobalt blue to copper and then to the purple of a Kantuta flower — while the mountains of Bolivia appear as a dark silhouette on the horizon.',
        ],
        tips: {
            title: 'Visitor Etiquette & Information',
            items: [
                'Purchase handicrafts directly from Uros artisans — this is their primary income',
                'Ask before photographing individuals; a small donation is appropriate',
                'Overnight stays on Taquile Island available through community cooperatives',
                'Boat tours from Puno port: 2.5–3 hours to Uros + Taquile combined',
                'Altitude: 3,812 m — allow 2 full days in Puno before boating',
                'Best light for photography: morning departures at 07:00–08:00',
            ],
        },
        relatedImages: [
            'https://images.pexels.com/photos/2356053/pexels-photo-2356053.jpeg?auto=compress&w=700',
            'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&w=700',
        ],
    },
    'nazca-lines-mystery': {
        slug: 'nazca-lines-mystery',
        title: 'The Nazca Lines: Decoding the Desert Canvas',
        category: 'History',
        date: 'January 25, 2026',
        readTime: '9 min read',
        excerpt: 'Seen from the air, the Nazca Lines are unmistakable — enormous geoglyphs etched into the desert plain.',
        image: 'https://images.pexels.com/photos/5858240/pexels-photo-5858240.jpeg?auto=compress&w=1400',
        body: [
            'Seen from the air, the Nazca Lines are unmistakable — enormous geoglyphs etched into the desert plain of southern Peru, covering an area of more than 500 square kilometres. A hummingbird with a 93-metre wingspan. A spider measuring 46 metres across. A monkey with a spiralling tail. Yet their purpose, after a century of study, remains beautifully, stubbornly mysterious.',
            'The lines were created by the Nazca culture between 500 BCE and 500 CE by removing the reddish-brown iron oxide-coated pebbles from the desert surface to reveal the pale ground beneath. The extreme aridity of the Nazca Desert — one of the driest places on Earth, receiving less than 5mm of rain per year — has preserved them almost perfectly for two millennia.',
            'Maria Reiche, a German mathematician who dedicated her life to documenting the lines, proposed they were an astronomical calendar aligned with solstices and equinoxes. More recent research by archaeologist Markus Reindel suggests they were ritual pathways for processions connected to water — a precious and sacred resource in this parched landscape.',
            'The scale of the geoglyphs is impossible to appreciate from the ground. The only way to see the figures in their entirety is from a small aircraft. Flights depart from Nazca airport and last 35–45 minutes, covering the principal figures: the Hummingbird, the Condor, the Monkey, the Spider, the Astronaut, and the Hands.',
            'The Palpa Lines, approximately 40 kilometres north of Nazca, are less visited but perhaps more intriguing. These geoglyphs include human figures and date to an earlier period — created by the Paracas culture, predecessors of the Nazca. The Palpa Mountains also contain extraordinary rock art accessible only on foot with a guide.',
        ],
        tips: {
            title: 'Planning Your Visit',
            items: [
                'Fly from Lima to Ica, then drive to Nazca (4 hours total journey)',
                'Overflight tickets: book in advance during high season (June–October)',
                'Best conditions: morning flights before desert thermals create turbulence',
                'Ground viewing tower near the Pan-American Highway (free, limited visibility)',
                'Maria Reiche Museum in Nazca city offers excellent context before flying',
                'Combine with Huacachina oasis (sandboarding/dune buggies) near Ica',
            ],
        },
        relatedImages: [
            'https://images.pexels.com/photos/4388270/pexels-photo-4388270.jpeg?auto=compress&w=700',
            'https://images.pexels.com/photos/4137786/pexels-photo-4137786.jpeg?auto=compress&w=700',
        ],
    },
};

export function generateStaticParams() {
    return Object.keys(articles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const article = articles[params.slug];
    if (!article) return { title: 'Blog | Echoes of the Andes' };
    return {
        title: `${article.title} | Echoes of the Andes Blog`,
        description: article.excerpt,
    };
}

export default function BlogArticlePage({ params }: PageProps) {
    const article = articles[params.slug];
    if (!article) notFound();

    return (
        <main>
            <Header />

            {/* ── Hero ── */}
            <section className="relative h-[55vh] min-h-[380px] overflow-hidden flex items-end bg-bosque">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={article.image}
                    alt={article.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-50"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-bosque via-bosque/50 to-transparent" />
                <div className="relative z-10 max-w-[860px] mx-auto px-8 pb-14 w-full">
                    <p className="text-ocaso text-[10px] tracking-[0.3em] uppercase mb-3">{article.category}</p>
                    <h1 className="font-display text-4xl md:text-5xl font-semibold text-white tracking-wider leading-tight">
                        {article.title.toUpperCase()}
                    </h1>
                    <div className="mt-4 h-px w-16 bg-ocaso" />
                </div>
            </section>

            {/* ── Meta bar ── */}
            <div className="bg-tierra border-b border-white/10">
                <div className="max-w-[860px] mx-auto px-8 py-4 flex items-center justify-between flex-wrap gap-4">
                    <Link
                        href="/blog"
                        className="flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase text-white/50 hover:text-white transition-colors duration-300"
                    >
                        <ArrowLeft size={10} strokeWidth={2} />
                        Back to Blog
                    </Link>
                    <div className="flex items-center gap-6 text-[10px] text-white/40 tracking-wide">
                        <span className="flex items-center gap-1.5">
                            <Calendar size={10} strokeWidth={1.5} />
                            {article.date}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Clock size={10} strokeWidth={1.5} />
                            {article.readTime}
                        </span>
                        <span className="flex items-center gap-1.5">
                            <Tag size={10} strokeWidth={1.5} />
                            {article.category}
                        </span>
                    </div>
                </div>
            </div>

            {/* ── Article Body ── */}
            <section className="bg-crema py-16">
                <div className="max-w-[860px] mx-auto px-8">
                    {/* Excerpt lead */}
                    <p className="font-display text-xl md:text-2xl font-semibold text-bosque leading-snug mb-10 pb-10 border-b border-bosque/20">
                        {article.excerpt}
                    </p>

                    {/* Body paragraphs */}
                    <div className="space-y-6">
                        {article.body.map((para, i) => (
                            <p key={i} className="text-tierra text-base leading-relaxed font-light">
                                {para}
                            </p>
                        ))}
                    </div>

                    {/* In-article image pair */}
                    {article.relatedImages && (
                        <div className="grid grid-cols-2 gap-4 my-12">
                            {article.relatedImages.map((img, i) => (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img
                                    key={i}
                                    src={img}
                                    alt={`${article.title} — photo ${i + 1}`}
                                    className="w-full h-56 object-cover"
                                />
                            ))}
                        </div>
                    )}

                    {/* Tips box */}
                    {article.tips && (
                        <div className="bg-tierra text-white p-8 mt-10">
                            <p className="text-[10px] tracking-[0.3em] uppercase text-arcilla-light mb-3">Essential</p>
                            <h2 className="font-display text-xl font-semibold tracking-wide mb-6">{article.tips.title.toUpperCase()}</h2>
                            <ul className="space-y-3">
                                {article.tips.items.map((item, i) => (
                                    <li key={i} className="flex items-start gap-3 text-sm text-white/70 font-light">
                                        <span className="w-1 h-1 rounded-full bg-arcilla flex-shrink-0 mt-2" />
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </section>

            {/* ── CTA ── */}
            <section className="bg-bosque py-14 text-center">
                <p className="text-[10px] tracking-[0.3em] uppercase text-ocaso mb-4">Experience It Yourself</p>
                <h2 className="font-display text-3xl font-semibold text-white tracking-wider mb-6">
                    READY TO EXPLORE PERU?
                </h2>
                <div className="flex items-center justify-center gap-6 flex-wrap">
                    <Link href="/destinations" className="border border-ocaso text-ocaso text-[10px] tracking-[0.2em] uppercase px-8 py-3 hover:bg-ocaso hover:text-bosque transition-all duration-300">
                        EXPLORE DESTINATIONS
                    </Link>
                    <Link href="/contact" className="border border-white/40 text-white text-[10px] tracking-[0.2em] uppercase px-8 py-3 hover:bg-white hover:text-bosque transition-all duration-300">
                        CONTACT US
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}

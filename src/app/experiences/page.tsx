import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
    title: 'Experiences | Echoes of the Andes',
    description: 'From jungle lodges to Andean cultural immersions, discover the authentic experiences curated by Echoes of the Andes.',
};

const experienceCategories = [
    {
        id: 'adventure',
        title: 'Adventure & Trekking',
        icon: '◆',
        image: 'https://images.pexels.com/photos/2356053/pexels-photo-2356053.jpeg?auto=compress&w=700',
        description: 'Multi-day treks through cloud forests, Andean passes and ancient Inca trails. From the classic Inca Trail to the remote Salkantay route, our guides ensure a safe and extraordinary journey.',
        experiences: ['Classic 4-Day Inca Trail from Km 82', 'Short 2-Day Inca Trail from Km 104', 'Rainbow Mountain (5,036 m) Hike', 'Sacred Valley Downhill Mountain Biking'],
        href: '/packages/classic-4-day-inca-trail-hike-to-machu-picchu',
        ctaLabel: 'VIEW INCA TRAIL',
    },
    {
        id: 'culture',
        title: 'Cultural Immersions',
        icon: '◆',
        image: 'https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&w=700',
        description: 'Connect with living Andean traditions through Quechua weaving communities, Sacred Valley archaeological complexes, and timeless Lake Titicaca island life.',
        experiences: ['Chinchero Quechua weaving demonstration', 'Taquile Island knitting traditions', 'Uros Floating Reed Islands visit', 'Cusco & Qoricancha guided walk'],
        href: '/destinations/puno',
        ctaLabel: 'EXPLORE TITICACA & CULTURE',
    },
    {
        id: 'gastronomy',
        title: 'Gastronomy & Local Markets',
        icon: '◆',
        image: 'https://images.pexels.com/photos/3483098/pexels-photo-3483098.jpeg?auto=compress&w=700',
        description: 'Peru is among the world’s most celebrated culinary destinations. Savor regional Andean cuisine, Sacred Valley harvests, and Lima’s coastal gastronomy.',
        experiences: ['Cusco traditional markets & dining', 'Trail chef cuisine on the Inca Trail', 'Andahuaylillas–Puno highland buffet', 'Lima coastal culinary gateway'],
        href: '/destinations/lima',
        ctaLabel: 'EXPLORE LIMA',
    },
    {
        id: 'wildlife',
        title: 'Wildlife & Amazon Nature',
        icon: '◆',
        image: 'https://images.pexels.com/photos/3389029/pexels-photo-3389029.jpeg?auto=compress&w=700',
        description: 'Venture into the southern Peruvian Amazon from Puerto Maldonado. Our naturalist guides bring you into oxbow lake ecosystems teeming with birdlife, caiman, and giant river otters.',
        experiences: ['Puerto Maldonado riverboat expedition', 'Oxbow lake canoe excursions', 'Giant river otter & black caiman spotting', 'Tambopata rainforest trail walks'],
        href: '/destinations/amazon',
        ctaLabel: 'EXPLORE THE AMAZON',
    },
    {
        id: 'wellness',
        title: 'Scenic Rail & Hot Springs',
        icon: '◆',
        image: 'https://images.pexels.com/photos/4388167/pexels-photo-4388167.jpeg?auto=compress&w=700',
        description: 'Unwind at a gentler pace with panoramic train journeys through the Urubamba River canyon, boutique 3-star hotels, and free afternoons in Aguas Calientes and Cusco.',
        experiences: ['Ollantaytambo to Aguas Calientes train', 'Aguas Calientes thermal springs', 'Slow acclimatization walks in Cusco', 'Boutique Sacred Valley stays'],
        href: '/packages/cusco-and-machu-picchu-by-train',
        ctaLabel: 'VIEW TRAIN JOURNEY',
    },
    {
        id: 'photography',
        title: 'Archaeology & Landscapes',
        icon: '◆',
        image: 'https://images.pexels.com/photos/5858240/pexels-photo-5858240.jpeg?auto=compress&w=700',
        description: 'Capture Peru’s most iconic Inca sites in morning light—from the upper terraces of Machu Picchu at Inti Punku to the concentric circles of Moray and salt ponds of Maras.',
        experiences: ['Inti Punku (Sun Gate) first view', 'Maras terraced salt ponds', 'Moray concentric agricultural sinkholes', 'Pisac pink-granite Intihuatana'],
        href: '/destinations/machu-picchu',
        ctaLabel: 'EXPLORE MACHU PICCHU',
    },
];

export default function ExperiencesPage() {
    return (
        <main>
            <Header />

            {/* Hero */}
            <section className="relative h-[50vh] min-h-[360px] bg-tierra flex items-end overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="https://images.pexels.com/photos/4388270/pexels-photo-4388270.jpeg?auto=compress&w=1400"
                    alt="Experiences"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-tierra via-tierra/50 to-transparent" />
                <div className="relative z-10 max-w-[1200px] mx-auto px-8 pb-16">
                    <p className="text-arcilla text-[10px] tracking-[0.3em] uppercase mb-3">Curated Experiences</p>
                    <h1 className="font-display text-4xl md:text-6xl font-semibold text-white tracking-wider">
                        BEYOND SIGHTSEEING
                    </h1>
                    <div className="mt-4 h-px w-16 bg-arcilla" />
                    <p className="mt-5 text-white/60 max-w-lg text-sm leading-relaxed font-light">
                        Every experience is designed to create a genuine connection — with the land, its people and its living culture.
                    </p>
                </div>
            </section>

            {/* Experience Categories */}
            <section className="bg-crema py-16 md:py-24">
                <div className="max-w-[1200px] mx-auto px-6 md:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {experienceCategories.map((cat) => (
                            <article key={cat.id} className="group bg-white shadow-sm hover:shadow-lg transition-shadow duration-500">
                                <div className="relative h-52 overflow-hidden">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                        src={cat.image}
                                        alt={cat.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                    <h2 className="absolute bottom-4 left-5 font-display text-lg font-semibold text-white">
                                        {cat.title}
                                    </h2>
                                </div>
                                <div className="p-6">
                                    <p className="text-tierra-light text-sm leading-relaxed font-light mb-5">{cat.description}</p>
                                    <ul className="space-y-2 mb-6">
                                        {cat.experiences.map((exp) => (
                                            <li key={exp} className="flex items-center gap-2 text-[11px] text-tierra/70">
                                                <span className="text-arcilla text-[8px]">◆</span>
                                                {exp}
                                            </li>
                                        ))}
                                    </ul>
                                    <a href={cat.href} className="text-[9px] tracking-[0.2em] uppercase text-arcilla border-b border-arcilla/40 hover:border-arcilla pb-0.5 transition-colors duration-300">
                                        {cat.ctaLabel}
                                    </a>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <Footer />
        </main>
    );
}

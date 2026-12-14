import type { Metadata } from 'next';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import PackagesCatalog from '@/components/PackagesCatalog';

export const metadata: Metadata = {
    title: 'Packages & Itineraries | Echoes of the Andes',
    description: 'Six guided journeys across Peru: Inca Trail hikes, Machu Picchu by train, Sacred Valley adventures, the Amazon and Lake Titicaca. Compare itineraries, prices and difficulty.',
};

export default function PackagesPage() {
    return (
        <main>
            <Header />

            {/* Hero */}
            <section className="relative h-[55vh] min-h-[400px] bg-tierra flex items-end overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="https://images.pexels.com/photos/2356045/pexels-photo-2356045.jpeg?auto=compress&w=1400"
                    alt="Packages hero"
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-tierra via-tierra/60 to-transparent" />
                <div className="relative z-10 max-w-[1200px] mx-auto px-8 pb-16">
                    <p className="text-arcilla text-[10px] tracking-[0.3em] uppercase mb-3">Travel Packages</p>
                    <h1 className="font-display text-4xl md:text-6xl font-semibold text-white tracking-wider">
                        CURATED JOURNEYS
                    </h1>
                    <div className="mt-4 h-px w-16 bg-arcilla" />
                    <p className="mt-5 text-white/60 max-w-lg text-sm leading-relaxed font-light">
                        Every itinerary is handcrafted to surpass expectations — blending exclusive access, luxury lodging and authentic local encounters.
                    </p>
                </div>
            </section>

            <PackagesCatalog />

            <Footer />
        </main>
    );
}

'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp, Home } from 'lucide-react';
import { destinations } from '@/data/destinations';
import { trips } from '@/data/trips';

const exploreLinks = [
    { label: 'All Destinations', href: '/destinations' },
    { label: 'All Packages', href: '/packages' },
    { label: 'Experiences', href: '/experiences' },
    { label: 'Culture & Heritage', href: '/culture' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
];

const socialLinks = [
    { label: 'Instagram', href: 'https://instagram.com' },
    { label: 'Facebook', href: 'https://facebook.com' },
    { label: 'Pinterest', href: 'https://pinterest.com' },
];

export default function Footer() {
    const [showScroll, setShowScroll] = useState(false);

    useEffect(() => {
        const onScroll = () => setShowScroll(window.scrollY > 400);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <>
            {/* ── Floating Action Buttons ── */}
            <AnimatePresence>
                {showScroll && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.35 }}
                        className="fixed bottom-8 right-6 z-50 flex flex-col gap-3"
                    >
                        {/* Home button */}
                        <a
                            href="/"
                            className="group w-11 h-11 bg-bosque/90 backdrop-blur-sm border border-ocaso/30 flex items-center justify-center shadow-lg hover:bg-bosque hover:border-ocaso transition-all duration-300"
                            aria-label="Go to Homepage"
                            title="Go to Homepage"
                        >
                            <Home size={14} strokeWidth={1.5} className="text-ocaso" />
                        </a>
                        {/* Scroll to top */}
                        <button
                            onClick={scrollToTop}
                            className="group w-11 h-11 bg-tierra/90 backdrop-blur-sm border border-arcilla/40 flex items-center justify-center shadow-lg hover:bg-arcilla hover:border-arcilla transition-all duration-300"
                            aria-label="Back to top"
                            title="Back to top"
                        >
                            <ArrowUp size={14} strokeWidth={1.5} className="text-white group-hover:text-white" />
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <footer className="relative overflow-hidden" style={{ backgroundColor: '#2d2220' }}>
                {/* Subtle background texture overlay */}
                <div
                    className="absolute inset-0 opacity-[0.04] pointer-events-none"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />

                {/* ── Top CTA Band ── */}
                <div className="relative border-b border-white/5">
                    <div className="max-w-[1200px] mx-auto px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <p className="text-[10px] tracking-[0.3em] uppercase text-ocaso/70 mb-1">Plan Your Journey</p>
                            <h3 className="font-display text-2xl font-semibold text-white tracking-wide">
                                READY TO EXPLORE PERU?
                            </h3>
                        </div>
                        <div className="flex items-center gap-4">
                            <a
                                href="/contact"
                                className="border border-arcilla text-arcilla text-[10px] tracking-[0.25em] uppercase px-7 py-3 hover:bg-arcilla hover:text-white transition-all duration-300"
                            >
                                CONTACT US
                            </a>
                            <a
                                href="/packages"
                                className="bg-bosque border border-bosque text-ocaso text-[10px] tracking-[0.25em] uppercase px-7 py-3 hover:bg-bosque/80 transition-all duration-300"
                            >
                                VIEW PACKAGES
                            </a>
                        </div>
                    </div>
                </div>

                {/* ── Upper Section ── */}
                <div className="relative max-w-[1200px] mx-auto px-8 pt-14 pb-10">
                    {/* Logo */}
                    <div className="text-center mb-12">
                        <a href="/" aria-label="Echoes of the Andes — Home">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src="/LogoCompleto-white.svg"
                                alt="Echoes of the Andes"
                                className="h-12 w-auto mx-auto opacity-80 hover:opacity-100 transition-opacity duration-300"
                                style={{ filter: 'brightness(0) invert(1)' }}
                            />
                        </a>
                        <div className="mt-4 h-px w-24 bg-gradient-to-r from-transparent via-arcilla/60 to-transparent mx-auto" />
                        <p className="mt-4 text-[11px] text-white/30 tracking-[0.2em] max-w-md mx-auto font-light">
                            Authentic Andean experiences connecting travellers with the living spirit of Peru.
                        </p>
                    </div>

                    {/* Links Grid */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-10 md:gap-8">
                        <div>
                            <h4 className="text-white/80 text-[10px] tracking-[0.3em] uppercase mb-5 font-sans">
                                Destinations
                            </h4>
                            <ul className="space-y-3">
                                {destinations.map((dest) => (
                                    <li key={dest.slug}>
                                        <a
                                            href={`/destinations/${dest.slug}`}
                                            className="text-[12px] tracking-wide text-white/35 hover:text-ocaso transition-colors duration-300"
                                        >
                                            {dest.name}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white/80 text-[10px] tracking-[0.3em] uppercase mb-5 font-sans">
                                Official Packages
                            </h4>
                            <ul className="space-y-3">
                                {trips.map((trip) => (
                                    <li key={trip.slug}>
                                        <a
                                            href={`/packages/${trip.slug}`}
                                            className="text-[12px] tracking-wide text-white/35 hover:text-ocaso transition-colors duration-300 block"
                                        >
                                            {trip.title}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white/80 text-[10px] tracking-[0.3em] uppercase mb-5 font-sans">
                                Explore
                            </h4>
                            <ul className="space-y-3">
                                {exploreLinks.map((item) => (
                                    <li key={item.label}>
                                        <a
                                            href={item.href}
                                            className="text-[12px] tracking-wide text-white/35 hover:text-ocaso transition-colors duration-300"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div>
                            <h4 className="text-white/80 text-[10px] tracking-[0.3em] uppercase mb-5 font-sans">
                                Follow Us
                            </h4>
                            <ul className="space-y-3">
                                {socialLinks.map((item) => (
                                    <li key={item.label}>
                                        <a
                                            href={item.href}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="text-[12px] tracking-wide text-white/35 hover:text-ocaso transition-colors duration-300"
                                        >
                                            {item.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* ── Divider ── */}
                <div className="border-t border-white/5 mx-8" />

                {/* ── Bottom Strip ── */}
                <div className="max-w-[1200px] mx-auto px-8 py-5 flex flex-col md:flex-row items-center justify-between gap-3">
                    <p className="text-[10px] text-white/25 tracking-wide">
                        © 2025 Echoes of the Andes. All rights reserved.
                    </p>
                    <div className="flex gap-6">
                        {['Privacy Policy', 'Terms & Conditions', 'Cookie Settings'].map((t) => (
                            <a
                                key={t}
                                href="#"
                                className="text-[10px] text-white/25 hover:text-white/55 tracking-wide transition-colors duration-300"
                            >
                                {t}
                            </a>
                        ))}
                    </div>
                </div>
            </footer>
        </>
    );
}

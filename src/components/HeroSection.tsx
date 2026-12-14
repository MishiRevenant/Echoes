'use client';

import { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Pause, Play, ChevronDown, ArrowRight, Compass } from 'lucide-react';

interface HeroSlide {
    src: string;
    alt: string;
    caption: string;
    elevation: string;
}

/* ── Verified HTTP 200 high-resolution horizontal Machu Picchu photographs ── */
const HERO_SLIDES: HeroSlide[] = [
    {
        src: 'https://images.pexels.com/photos/2356059/pexels-photo-2356059.jpeg?auto=compress&cs=tinysrgb&w=1920',
        alt: 'First morning light breaking over the stone terraces of Machu Picchu and Huayna Picchu',
        caption: 'Machu Picchu Citadel at Dawn',
        elevation: '2,430 m / 7,972 ft',
    },
    {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9f/99_-_Machu_Picchu_-_Juin_2009.edit3.jpg/1920px-99_-_Machu_Picchu_-_Juin_2009.edit3.jpg',
        alt: 'Panoramic view of the Lost City of the Incas framed by Huayna Picchu peak',
        caption: 'Sacred Sanctuary & Huayna Picchu',
        elevation: '2,720 m / 8,924 ft',
    },
    {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f7/Machu_Picchu_as_the_mist%27s_rise_at_dawn.jpg/1920px-Machu_Picchu_as_the_mist%27s_rise_at_dawn.jpg',
        alt: 'Cloud-forest mist rising across the agricultural terraces and temples of Machu Picchu',
        caption: 'Cloud Forest Above the Urubamba Gorge',
        elevation: '2,650 m / 8,694 ft',
    },
    {
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2f/Machu_Picchu_Panorama_2025.jpg/1920px-Machu_Picchu_Panorama_2025.jpg',
        alt: 'Upper Circuit 1 viewpoint overlooking the entire Machu Picchu archaeological complex',
        caption: 'Upper Terraces — Inti Punku Approach',
        elevation: '2,743 m / 9,000 ft',
    },
];

const SLIDE_INTERVAL_MS = 7000;

export default function HeroSection() {
    const [current, setCurrent] = useState(0);
    const [playing, setPlaying] = useState(true);

    const nextSlide = useCallback(() => {
        setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, []);

    useEffect(() => {
        if (!playing) return;
        const timer = setInterval(nextSlide, SLIDE_INTERVAL_MS);
        return () => clearInterval(timer);
    }, [playing, nextSlide]);

    const scrollDown = () => {
        document.getElementById('curated-journeys')?.scrollIntoView({ behavior: 'smooth' });
    };

    const activeSlide = HERO_SLIDES[current];

    return (
        <section className="relative w-full h-screen min-h-[640px] max-h-[1080px] overflow-hidden bg-[#2c221e]">
            {/* ── Ken Burns Cross-Fade Slideshow ── */}
            {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === current;
                const animClass = idx % 2 === 0 ? 'ken-burns-a' : 'ken-burns-b';
                return (
                    <div
                        key={slide.src}
                        aria-hidden={!isActive}
                        className={`absolute inset-0 transition-opacity duration-[1800ms] ease-in-out ${
                            isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
                        }`}
                    >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={slide.src}
                            alt={slide.alt}
                            loading={idx === 0 ? 'eager' : 'lazy'}
                            className={`w-full h-full object-cover ${isActive ? animClass : ''} ${
                                !playing ? 'ken-burns-paused' : ''
                            }`}
                        />
                    </div>
                );
            })}

            {/* ── Editorial Dark Gradient Overlays for Legibility ── */}
            <div className="absolute inset-0 z-10 pointer-events-none bg-gradient-to-b from-[#1a1311]/80 via-[#2c221e]/40 to-[#2c221e]/90" />
            <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                    background:
                        'radial-gradient(ellipse at center, rgba(44,34,30,0.12) 0%, rgba(26,19,17,0.65) 100%)',
                }}
            />

            {/* ── Center Hero Content ── */}
            <div className="relative z-20 h-full max-w-[1200px] mx-auto px-6 md:px-10 flex flex-col items-center justify-center text-center pt-16">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="flex flex-col items-center max-w-3xl"
                >
                    <p className="text-[10px] md:text-[11px] tracking-[0.35em] uppercase text-[#CEAB83] mb-5">
                        Private &amp; Small-Group Expeditions Across Peru
                    </p>

                    {/* Brand Crest / Full Logo */}
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src="/LogoCompleto-white.svg"
                        alt="Echoes of the Andes"
                        className="w-auto mx-auto drop-shadow-[0_6px_24px_rgba(0,0,0,0.45)]"
                        style={{ height: 'clamp(76px, 14vw, 156px)' }}
                    />

                    <div className="mt-6 h-px w-20 bg-[#8b4c39]" />

                    <p className="mt-6 text-white/85 text-base md:text-lg font-light leading-relaxed max-w-xl">
                        Walk the ancient stone highways to Machu Picchu, navigate the Sacred Valley and Lake Titicaca, and wake deep inside the Peruvian Amazon with devoted local guides.
                    </p>

                    {/* ── Dual CTAs -> /packages and /destinations ── */}
                    <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
                        <Link
                            href="/packages"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-[#8b4c39] hover:bg-[#a35b46] text-white text-[11px] tracking-[0.26em] uppercase px-8 py-4 border border-[#8b4c39] transition-all duration-300 shadow-lg"
                        >
                            <span>Explore Official Journeys</span>
                            <ArrowRight size={13} strokeWidth={1.6} />
                        </Link>
                        <Link
                            href="/destinations"
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 border border-white/55 bg-black/20 hover:bg-white text-white hover:text-[#2c221e] text-[11px] tracking-[0.26em] uppercase px-8 py-4 backdrop-blur-sm transition-all duration-300"
                        >
                            <Compass size={13} strokeWidth={1.5} />
                            <span>Discover Peru</span>
                        </Link>
                    </div>
                </motion.div>
            </div>

            {/* ── Bottom Bar: Play/Pause, Slide Caption & Indicators, Scroll Cue ── */}
            <div className="absolute bottom-0 inset-x-0 z-20 max-w-[1400px] mx-auto px-6 md:px-10 pb-6 md:pb-8 flex items-end justify-between gap-4">
                {/* Left: Play/Pause + Live Location Caption */}
                <div className="flex items-center gap-3.5">
                    <button
                        type="button"
                        onClick={() => setPlaying((p) => !p)}
                        className="w-9 h-9 border border-white/35 hover:border-[#CEAB83] bg-black/25 backdrop-blur-sm flex items-center justify-center text-white/80 hover:text-white transition-colors"
                        aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                    >
                        {playing ? (
                            <Pause size={12} strokeWidth={1.5} fill="currentColor" />
                        ) : (
                            <Play size={12} strokeWidth={1.5} fill="currentColor" className="ml-0.5" />
                        )}
                    </button>
                    <div className="hidden sm:block text-left">
                        <p className="text-[10px] tracking-[0.22em] uppercase text-white/90">
                            {activeSlide.caption}
                        </p>
                        <p className="text-[10px] tracking-[0.16em] uppercase text-[#CEAB83]/80">
                            Elevation {activeSlide.elevation}
                        </p>
                    </div>
                </div>

                {/* Center: Scroll Down Cue */}
                <button
                    type="button"
                    onClick={scrollDown}
                    className="hidden md:flex flex-col items-center gap-1.5 text-white/65 hover:text-white transition-colors"
                    aria-label="Scroll to curated journeys"
                >
                    <span className="text-[9px] tracking-[0.28em] uppercase">Scroll</span>
                    <motion.span
                        animate={{ y: [0, 4, 0] }}
                        transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                        className="w-8 h-8 border border-white/35 rounded-full flex items-center justify-center"
                    >
                        <ChevronDown size={14} strokeWidth={1.5} />
                    </motion.span>
                </button>

                {/* Right: Discreet Slide Indicators */}
                <div className="flex items-center gap-2" role="tablist" aria-label="Hero slides">
                    {HERO_SLIDES.map((slide, idx) => {
                        const isActive = idx === current;
                        return (
                            <button
                                key={slide.src}
                                type="button"
                                role="tab"
                                aria-selected={isActive}
                                aria-label={`Show slide ${idx + 1}: ${slide.caption}`}
                                onClick={() => setCurrent(idx)}
                                className="group py-2 flex items-center"
                            >
                                <span
                                    className={`block h-[2px] transition-all duration-500 ${
                                        isActive
                                            ? 'w-9 bg-[#CEAB83]'
                                            : 'w-4 bg-white/35 group-hover:bg-white/70'
                                    }`}
                                />
                            </button>
                        );
                    })}
                    <span className="ml-2 text-[10px] tracking-[0.2em] text-white/60 font-light">
                        0{current + 1} / 0{HERO_SLIDES.length}
                    </span>
                </div>
            </div>

            <div className="absolute bottom-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#CEAB83]/30 to-transparent z-20" />
        </section>
    );
}

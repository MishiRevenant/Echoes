'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import SafeImage from './SafeImage';

export interface CarouselImage {
    src: string;
    alt: string;
    caption?: string;
}

interface PhotoCarouselProps {
    images: CarouselImage[];
}

const SWIPE_THRESHOLD = 50;

function Chevron({ dir }: { dir: 'left' | 'right' }) {
    return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            {dir === 'left' ? <path d="m15 18-6-6 6-6" /> : <path d="m9 18 6-6-6-6" />}
        </svg>
    );
}

export default function PhotoCarousel({ images }: PhotoCarouselProps) {
    const [index, setIndex] = useState(0);
    const [lightbox, setLightbox] = useState(false);
    const touchStartX = useRef<number | null>(null);
    const thumbsRef = useRef<HTMLDivElement>(null);
    const count = images.length;

    const go = useCallback(
        (delta: number) => {
            if (count === 0) return;
            setIndex((i) => (i + delta + count) % count);
        },
        [count]
    );

    // Keyboard support: arrows always while focused in region / lightbox; Escape closes lightbox
    useEffect(() => {
        if (!lightbox) return;
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') setLightbox(false);
            else if (e.key === 'ArrowLeft') go(-1);
            else if (e.key === 'ArrowRight') go(1);
        };
        document.addEventListener('keydown', onKey);
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = prev;
        };
    }, [lightbox, go]);

    // Keep active thumbnail visible
    useEffect(() => {
        const el = thumbsRef.current?.children[index] as HTMLElement | undefined;
        el?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
    }, [index]);

    if (count === 0) return null;
    const current = images[index];

    const onKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'ArrowLeft') {
            e.preventDefault();
            go(-1);
        } else if (e.key === 'ArrowRight') {
            e.preventDefault();
            go(1);
        }
    };

    const onTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
    };
    const onTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        touchStartX.current = null;
        if (Math.abs(dx) > SWIPE_THRESHOLD) go(dx < 0 ? 1 : -1);
    };

    const navBtn =
        'absolute top-1/2 -translate-y-1/2 z-10 w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-tierra/60 hover:bg-arcilla text-white backdrop-blur-sm transition-colors duration-300';

    return (
        <div
            className="w-full focus:outline-none"
            tabIndex={0}
            role="region"
            aria-roledescription="carousel"
            aria-label="Photo gallery"
            onKeyDown={onKeyDown}
        >
            {/* Main slide */}
            <div
                className="relative aspect-[16/10] md:aspect-video bg-tierra overflow-hidden group select-none"
                onTouchStart={onTouchStart}
                onTouchEnd={onTouchEnd}
            >
                <button
                    type="button"
                    onClick={() => setLightbox(true)}
                    className="absolute inset-0 w-full h-full cursor-zoom-in"
                    aria-label="Open photo full screen"
                >
                    <SafeImage
                        key={current.src}
                        src={current.src}
                        alt={current.alt}
                        loading="eager"
                        className="w-full h-full object-cover"
                    />
                </button>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />

                {count > 1 && (
                    <>
                        <button type="button" onClick={() => go(-1)} className={`${navBtn} left-3`} aria-label="Previous photo">
                            <Chevron dir="left" />
                        </button>
                        <button type="button" onClick={() => go(1)} className={`${navBtn} right-3`} aria-label="Next photo">
                            <Chevron dir="right" />
                        </button>
                    </>
                )}

                <div className="pointer-events-none absolute bottom-0 inset-x-0 p-4 md:p-6 flex items-end justify-between gap-4">
                    <p className="text-white/85 text-sm md:text-base font-light leading-snug max-w-[75%]">{current.caption ?? current.alt}</p>
                    <span className="shrink-0 text-[11px] tracking-[0.2em] text-white/80 bg-tierra/60 px-3 py-1" aria-live="polite">
                        {index + 1} / {count}
                    </span>
                </div>
            </div>

            {/* Thumbnails */}
            {count > 1 && (
                <div ref={thumbsRef} className="mt-3 flex gap-2 overflow-x-auto pb-2" role="tablist" aria-label="Photo thumbnails">
                    {images.map((img, i) => (
                        <button
                            key={img.src}
                            type="button"
                            role="tab"
                            aria-selected={i === index}
                            aria-label={`Go to photo ${i + 1}`}
                            onClick={() => setIndex(i)}
                            className={`relative shrink-0 w-24 md:w-32 aspect-[16/10] overflow-hidden border-2 transition-all duration-300 ${
                                i === index ? 'border-arcilla opacity-100' : 'border-transparent opacity-60 hover:opacity-100'
                            }`}
                        >
                            <SafeImage src={img.src} alt={img.alt} compact className="w-full h-full object-cover" />
                        </button>
                    ))}
                </div>
            )}

            {/* Lightbox */}
            {lightbox && (
                <div
                    className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
                    role="dialog"
                    aria-modal="true"
                    aria-label="Photo viewer"
                    onClick={() => setLightbox(false)}
                    onTouchStart={onTouchStart}
                    onTouchEnd={onTouchEnd}
                >
                    <button
                        type="button"
                        onClick={() => setLightbox(false)}
                        className="absolute top-4 right-4 z-10 w-11 h-11 flex items-center justify-center text-white/80 hover:text-white bg-white/10 hover:bg-arcilla transition-colors"
                        aria-label="Close"
                    >
                        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                            <path d="M6 6l12 12M18 6 6 18" />
                        </svg>
                    </button>

                    {count > 1 && (
                        <>
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    go(-1);
                                }}
                                className={`${navBtn} left-3 md:left-6`}
                                aria-label="Previous photo"
                            >
                                <Chevron dir="left" />
                            </button>
                            <button
                                type="button"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    go(1);
                                }}
                                className={`${navBtn} right-3 md:right-6`}
                                aria-label="Next photo"
                            >
                                <Chevron dir="right" />
                            </button>
                        </>
                    )}

                    <figure className="max-w-[92vw] max-h-[88vh] flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
                        <SafeImage
                            key={current.src}
                            src={current.src}
                            alt={current.alt}
                            loading="eager"
                            className="max-w-[92vw] max-h-[78vh] w-auto h-auto object-contain min-w-[60vw] min-h-[40vh]"
                        />
                        <figcaption className="mt-4 text-center text-white/80 text-sm md:text-base font-light">
                            {current.caption ?? current.alt}
                            <span className="ml-3 text-[11px] tracking-[0.2em] text-white/50">
                                {index + 1} / {count}
                            </span>
                        </figcaption>
                    </figure>
                </div>
            )}
        </div>
    );
}

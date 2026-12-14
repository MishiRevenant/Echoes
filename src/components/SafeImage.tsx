'use client';

import { useState } from 'react';

interface SafeImageProps {
    src: string;
    alt: string;
    className?: string;
    /** Compact placeholder (small text) for thumbnails */
    compact?: boolean;
    loading?: 'lazy' | 'eager';
}

export function CameraMountainIcon({ className = 'w-10 h-10' }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
            <path d="M4 7h3l1.5-2h7L17 7h3a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8a1 1 0 0 1 1-1Z" />
            <path d="m6.5 17 3.5-5 2.5 3 2-2.5 3 4.5" />
            <circle cx="15.5" cy="10.5" r="0.8" />
        </svg>
    );
}

/**
 * <img> wrapper that shows a branded placeholder (with the expected file path)
 * when the image file does not exist yet in /public.
 */
export default function SafeImage({ src, alt, className = '', compact = false, loading = 'lazy' }: SafeImageProps) {
    const [failedSrc, setFailedSrc] = useState<string | null>(null);

    if (failedSrc === src) {
        return (
            <div
                role="img"
                aria-label={`Photo pending: ${src}`}
                className={`${className} flex flex-col items-center justify-center text-center bg-gradient-to-br from-tierra via-tierra-light to-cielo text-ocaso overflow-hidden`}
            >
                <CameraMountainIcon className={compact ? 'w-5 h-5' : 'w-10 h-10 mb-3'} />
                {!compact && (
                    <>
                        <p className="text-[10px] tracking-[0.25em] uppercase text-ocaso/90 px-4">Photo pending</p>
                        <p className="mt-2 text-sm text-white/80 px-6 max-w-md leading-snug line-clamp-2">{alt}</p>
                        <p className="mt-2 text-[11px] text-white/50 px-4 font-mono break-all max-w-full">{src}</p>
                    </>
                )}
            </div>
        );
    }

    return (
        // eslint-disable-next-line @next/next/no-img-element
        <img
            src={src}
            alt={alt}
            loading={loading}
            className={className}
            onError={() => setFailedSrc(src)}
        />
    );
}

import type { MetadataRoute } from 'next';
import { trips } from '@/data/trips';
import { destinations } from '@/data/destinations';

export const dynamic = 'force-static';

const SITE_URL = 'https://echoesoftheandeslatam.com';

type Entry = MetadataRoute.Sitemap[number];

const staticRoutes: Array<{ path: string; changeFrequency: Entry['changeFrequency']; priority: number }> = [
    { path: '', changeFrequency: 'weekly', priority: 1 },
    { path: '/destinations', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/packages', changeFrequency: 'weekly', priority: 0.9 },
    { path: '/experiences', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/culture', changeFrequency: 'monthly', priority: 0.8 },
    { path: '/blog', changeFrequency: 'weekly', priority: 0.8 },
    { path: '/contact', changeFrequency: 'yearly', priority: 0.75 },
];

/* Existing blog posts (pages still exist; slugs mirror src/app/blog/[slug]) */
const blogPosts: Array<{ slug: string; date: string }> = [
    { slug: 'dawn-at-machu-picchu', date: '2026-03-28' },
    { slug: 'lima-gastronomy', date: '2026-03-15' },
    { slug: 'andean-condor-colca', date: '2026-03-05' },
    { slug: 'amazon-biodiversity', date: '2026-02-20' },
    { slug: 'titicaca-uros-islands', date: '2026-02-08' },
    { slug: 'nazca-lines-mystery', date: '2026-01-25' },
];

export default function sitemap(): MetadataRoute.Sitemap {
    const now = new Date();

    return [
        // Trailing slash matches next.config.mjs `trailingSlash: true`
        ...staticRoutes.map((r) => ({
            url: `${SITE_URL}${r.path}${r.path ? '/' : ''}`,
            lastModified: now,
            changeFrequency: r.changeFrequency,
            priority: r.priority,
        })),
        ...destinations.map((d) => ({
            url: `${SITE_URL}/destinations/${d.slug}/`,
            lastModified: now,
            changeFrequency: 'monthly' as const,
            priority: 0.85,
        })),
        ...trips.map((t) => ({
            url: `${SITE_URL}/packages/${t.slug}/`,
            lastModified: now,
            changeFrequency: 'monthly' as const,
            priority: 0.85,
        })),
        ...blogPosts.map((p) => ({
            url: `${SITE_URL}/blog/${p.slug}/`,
            lastModified: new Date(p.date),
            changeFrequency: 'monthly' as const,
            priority: 0.7,
        })),
    ];
}

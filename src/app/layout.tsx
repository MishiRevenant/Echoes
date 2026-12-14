import type { Metadata } from 'next';
import Script from 'next/script';
import './globals.css';
import SeasonalTheme from '@/components/SeasonalTheme';

/* ── Canonical domain — change if your domain is different ── */
const SITE_URL = 'https://echoesoftheandeslatam.com';

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),

    title: {
        default: 'Echoes of the Andes | Authentic Andean Luxury Experiences',
        template: '%s | Echoes of the Andes',
    },
    description:
        'Echoes of the Andes offers bespoke luxury journeys through Peru — from Machu Picchu and the Sacred Valley to the Amazon rainforest and Lake Titicaca. Discover authentic Andean experiences.',

    keywords: [
        'Peru travel',
        'luxury Peru tours',
        'Machu Picchu tour',
        'Andean experiences',
        'Peru itinerary',
        'Sacred Valley Peru',
        'Amazon rainforest Peru',
        'Lake Titicaca tours',
        'Colca Canyon',
        'Peru luxury travel agency',
        'best Peru travel company',
        'authentic Peru experiences',
        'Inca Empire tours',
        'Cusco travel',
        'Lima gastronomy tour',
    ],

    authors: [{ name: 'Echoes of the Andes', url: SITE_URL }],
    creator: 'Echoes of the Andes',
    publisher: 'Echoes of the Andes',

    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            'max-snippet': -1,
            'max-image-preview': 'large',
            'max-video-preview': -1,
        },
    },

    openGraph: {
        type: 'website',
        locale: 'en_US',
        url: SITE_URL,
        siteName: 'Echoes of the Andes',
        title: 'Echoes of the Andes | Authentic Andean Luxury Experiences',
        description:
            'Bespoke luxury journeys through Peru — Machu Picchu, Sacred Valley, Amazon, Lake Titicaca. Curated itineraries, exclusive access, authentic encounters.',
        images: [
            {
                url: `${SITE_URL}/og-image.jpg`,
                width: 1200,
                height: 630,
                alt: 'Echoes of the Andes — Luxury Peru Travel',
            },
        ],
    },

    twitter: {
        card: 'summary_large_image',
        title: 'Echoes of the Andes | Authentic Andean Luxury Experiences',
        description:
            'Bespoke luxury journeys through Peru — Machu Picchu, Sacred Valley, Amazon, Lake Titicaca.',
        images: [`${SITE_URL}/og-image.jpg`],
        creator: '@echoesoftheandeslatam',
    },

    alternates: {
        canonical: SITE_URL,
        languages: {
            'en-US': `${SITE_URL}/en`,
            'es-PE': `${SITE_URL}/es`,
        },
    },


    verification: {
        // Add your Google Search Console verification token here
        // google: 'YOUR_GSC_VERIFICATION_TOKEN',
    },
};

/* ── JSON-LD Structured Data for Google ── */
const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
        {
            '@type': 'TravelAgency',
            '@id': SITE_URL,
            name: 'Echoes of the Andes',
            url: SITE_URL,
            logo: `${SITE_URL}/LogoCompleto.svg`,
            description:
                'Bespoke luxury travel experiences in Peru — Machu Picchu, Sacred Valley, Amazon, Lake Titicaca, and beyond.',
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Miraflores',
                addressRegion: 'Lima',
                addressCountry: 'PE',
            },
            contactPoint: {
                '@type': 'ContactPoint',
                email: 'hello@echoesoftheandes.com',
                contactType: 'customer service',
                availableLanguage: ['English', 'Spanish', 'French'],
            },
            sameAs: [
                'https://www.instagram.com/echoesoftheandeslatam',
                'https://www.facebook.com/echoesoftheandeslatam',
            ],
            areaServed: 'PE',
            priceRange: '$$$',
        },
        {
            '@type': 'WebSite',
            '@id': `${SITE_URL}/#website`,
            url: SITE_URL,
            name: 'Echoes of the Andes',
            publisher: { '@id': SITE_URL },
            potentialAction: {
                '@type': 'SearchAction',
                target: {
                    '@type': 'EntryPoint',
                    urlTemplate: `${SITE_URL}/destinations?q={search_term_string}`,
                },
                'query-input': 'required name=search_term_string',
            },
        },
    ],
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="scroll-smooth">
            <head>
                {/* JSON-LD Structured Data */}
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                {/* Geo tags for local SEO */}
                <meta name="geo.region" content="PE" />
                <meta name="geo.placename" content="Lima, Peru" />
                <meta name="geo.position" content="-12.0464;-77.0428" />
                <meta name="ICBM" content="-12.0464, -77.0428" />
            </head>
            <body className="antialiased">
                {/* Seasonal theme injector — pure client-side, no backend needed */}
                <SeasonalTheme />

                {/* Hidden Google Translate element — controlled via googtrans cookie */}
                <div id="google_translate_element" className="hidden" aria-hidden="true" />
                <Script
                    src="//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit"
                    strategy="afterInteractive"
                />
                <Script id="gt-init" strategy="afterInteractive">{`
                    function googleTranslateElementInit() {
                        new google.translate.TranslateElement({
                            pageLanguage: 'en',
                            autoDisplay: false,
                            layout: google.translate.TranslateElement.InlineLayout.SIMPLE
                        }, 'google_translate_element');
                    }
                `}</Script>
                {children}
            </body>
        </html>
    );
}

'use client';

import { useEffect } from 'react';

/* ────────────────────────────────────────────────────────────
   Seasonal Theme — Subtle Andean seasonal accent variables.
   Keeps all accents strictly within Echoes of the Andes'
   earth, terracotta, olive, and ochre luxury palette and
   never blocks pointer interactions.
──────────────────────────────────────────────────────────── */

interface SeasonConfig {
    key: string;
    label: string;
    vars: Record<string, string>;
}

const seasons: Record<string, SeasonConfig> = {
    intiRaymi: {
        key: 'intiRaymi',
        label: 'Inti Raymi — Festival of the Sun',
        vars: {
            '--season-accent': '#b87a2e',
            '--season-secondary': '#4a5335',
            '--season-glow': '0 0 36px rgba(184, 122, 46, 0.22)',
        },
    },
    spring: {
        key: 'spring',
        label: 'Andean Spring Season',
        vars: {
            '--season-accent': '#9e5847',
            '--season-secondary': '#4a5335',
            '--season-glow': '0 0 36px rgba(158, 88, 71, 0.2)',
        },
    },
    summer: {
        key: 'summer',
        label: 'Green Season in the Andes',
        vars: {
            '--season-accent': '#8b4c39',
            '--season-secondary': '#4a5335',
            '--season-glow': '0 0 36px rgba(139, 76, 57, 0.22)',
        },
    },
    autumn: {
        key: 'autumn',
        label: 'Andean Harvest Season',
        vars: {
            '--season-accent': '#8b4c39',
            '--season-secondary': '#2c221e',
            '--season-glow': '0 0 36px rgba(139, 76, 57, 0.22)',
        },
    },
    winter: {
        key: 'winter',
        label: 'Dry Andean Trekking Season',
        vars: {
            '--season-accent': '#a05a44',
            '--season-secondary': '#2c221e',
            '--season-glow': '0 0 36px rgba(160, 90, 68, 0.22)',
        },
    },
};

function detectSeason(): SeasonConfig {
    const now = new Date();
    const month = now.getMonth() + 1;
    const day = now.getDate();

    if (month === 6 && day >= 23 && day <= 25) return seasons.intiRaymi;
    if (month >= 9 && month <= 11) return seasons.spring;
    if (month === 12 || month <= 2) return seasons.summer;
    if (month >= 3 && month <= 5) return seasons.autumn;
    return seasons.winter;
}

export default function SeasonalTheme() {
    useEffect(() => {
        const season = detectSeason();
        const root = document.documentElement;

        Object.entries(season.vars).forEach(([prop, val]) => {
            root.style.setProperty(prop, val);
        });
        root.setAttribute('data-season', season.key);
    }, []);

    return null;
}

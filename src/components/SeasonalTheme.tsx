'use client';

import { useEffect } from 'react';

/* ────────────────────────────────────────────────────────────
   Seasonal Theme — Pure client-side, no backend required.
   Reads the browser's current date and injects CSS custom
   properties on <html> that the rest of the site can use.

   The seasonal emoji/symbol is rendered in a small floating
   badge that appears briefly on page load then fades out.

   Seasons detected (Southern Hemisphere calendar for Peru):
     - Spring      Sep–Nov
     - Summer      Dec–Feb
     - Autumn      Mar–May
     - Winter      Jun–Aug

   Special periods (override the base season):
     - Inti Raymi  June 24
     - Independence Jul 28
     - Halloween   Oct 31  ±2 days
     - Día Muertos Nov 2   ±1 day
     - Christmas   Dec 20–Jan 5
     - New Year    Dec 30–Jan 2
     - Valentine   Feb 14
     - Easter      variable (approx. March/April)
──────────────────────────────────────────────────────────── */

interface SeasonConfig {
    key: string;
    label: string;
    emoji: string;
    /* CSS variable overrides applied to :root */
    vars: Record<string, string>;
    /* Optional accent used for the badge background */
    badge: string;
}

const seasons: Record<string, SeasonConfig> = {
    christmas: {
        key: 'christmas',
        label: "Season's Greetings",
        emoji: '🎄',
        vars: {
            '--season-accent': '#c41e3a',
            '--season-secondary': '#165b33',
            '--season-glow': '0 0 40px rgba(196, 30, 58, 0.25)',
        },
        badge: 'linear-gradient(135deg, #165b33 0%, #c41e3a 100%)',
    },
    halloween: {
        key: 'halloween',
        label: 'Halloween',
        emoji: '🎃',
        vars: {
            '--season-accent': '#ff6b00',
            '--season-secondary': '#1a0a2e',
            '--season-glow': '0 0 40px rgba(255, 107, 0, 0.3)',
        },
        badge: 'linear-gradient(135deg, #1a0a2e 0%, #ff6b00 100%)',
    },
    dayOfDead: {
        key: 'dayOfDead',
        label: 'Día de los Muertos',
        emoji: '💀',
        vars: {
            '--season-accent': '#9b59b6',
            '--season-secondary': '#f39c12',
            '--season-glow': '0 0 40px rgba(155, 89, 182, 0.3)',
        },
        badge: 'linear-gradient(135deg, #9b59b6 0%, #f39c12 100%)',
    },
    intiRaymi: {
        key: 'intiRaymi',
        label: 'Inti Raymi',
        emoji: '☀️',
        vars: {
            '--season-accent': '#f5a623',
            '--season-secondary': '#854E3D',
            '--season-glow': '0 0 40px rgba(245, 166, 35, 0.35)',
        },
        badge: 'linear-gradient(135deg, #854E3D 0%, #f5a623 100%)',
    },
    independence: {
        key: 'independence',
        label: '¡Viva el Perú!',
        emoji: '🇵🇪',
        vars: {
            '--season-accent': '#D91023',
            '--season-secondary': '#ffffff',
            '--season-glow': '0 0 40px rgba(217, 16, 35, 0.3)',
        },
        badge: 'linear-gradient(135deg, #D91023 0%, #cc0000 100%)',
    },
    spring: {
        key: 'spring',
        label: 'Spring in the Andes',
        emoji: '🌸',
        vars: {
            '--season-accent': '#B466A3',
            '--season-secondary': '#41452B',
            '--season-glow': '0 0 40px rgba(180, 102, 163, 0.2)',
        },
        badge: 'linear-gradient(135deg, #B466A3 0%, #d4a0c8 100%)',
    },
    summer: {
        key: 'summer',
        label: 'Andean Summer',
        emoji: '🌞',
        vars: {
            '--season-accent': '#CEAB83',
            '--season-secondary': '#273761',
            '--season-glow': '0 0 40px rgba(206, 171, 131, 0.25)',
        },
        badge: 'linear-gradient(135deg, #273761 0%, #CEAB83 100%)',
    },
    autumn: {
        key: 'autumn',
        label: 'Andean Autumn',
        emoji: '🍂',
        vars: {
            '--season-accent': '#c0732a',
            '--season-secondary': '#5c3317',
            '--season-glow': '0 0 40px rgba(192, 115, 42, 0.25)',
        },
        badge: 'linear-gradient(135deg, #5c3317 0%, #c0732a 100%)',
    },
    winter: {
        key: 'winter',
        label: 'Andean Winter',
        emoji: '❄️',
        vars: {
            '--season-accent': '#7db8d4',
            '--season-secondary': '#273761',
            '--season-glow': '0 0 40px rgba(125, 184, 212, 0.2)',
        },
        badge: 'linear-gradient(135deg, #273761 0%, #7db8d4 100%)',
    },
};

function detectSeason(): SeasonConfig {
    const now = new Date();
    const month = now.getMonth() + 1; // 1-12
    const day = now.getDate();

    // ── Special periods first (highest priority) ──────────────

    // Christmas / New Year: Dec 20 – Jan 5
    if ((month === 12 && day >= 20) || (month === 1 && day <= 5)) {
        return seasons.christmas;
    }

    // Halloween: Oct 29 – Nov 1
    if ((month === 10 && day >= 29) || (month === 11 && day === 1)) {
        return seasons.halloween;
    }

    // Día de los Muertos: Nov 1–3
    if (month === 11 && day >= 1 && day <= 3) {
        return seasons.dayOfDead;
    }

    // Inti Raymi (Festival of the Sun): June 24
    if (month === 6 && day >= 23 && day <= 25) {
        return seasons.intiRaymi;
    }

    // Peru Independence: Jul 28-29
    if (month === 7 && day >= 27 && day <= 30) {
        return seasons.independence;
    }

    // ── Base southern-hemisphere seasons for Peru ─────────────
    // Spring: Sep–Nov
    if (month >= 9 && month <= 11) return seasons.spring;
    // Summer: Dec–Feb
    if (month === 12 || month <= 2) return seasons.summer;
    // Autumn: Mar–May
    if (month >= 3 && month <= 5) return seasons.autumn;
    // Winter: Jun–Aug
    return seasons.winter;
}

export default function SeasonalTheme() {
    useEffect(() => {
        const season = detectSeason();

        // ── Inject CSS variables into :root ───────────────────
        const root = document.documentElement;
        Object.entries(season.vars).forEach(([prop, val]) => {
            root.style.setProperty(prop, val);
        });
        root.setAttribute('data-season', season.key);

        // ── Create floating badge ─────────────────────────────
        const badge = document.createElement('div');
        badge.setAttribute('aria-hidden', 'true');
        badge.style.cssText = `
            position: fixed;
            bottom: 24px;
            right: 24px;
            z-index: 9999;
            background: ${season.badge};
            color: #fff;
            font-size: 11px;
            letter-spacing: 0.15em;
            text-transform: uppercase;
            padding: 8px 14px;
            display: flex;
            align-items: center;
            gap: 8px;
            box-shadow: 0 4px 20px rgba(0,0,0,0.25);
            opacity: 0;
            transform: translateY(10px);
            transition: opacity 0.6s ease, transform 0.6s ease;
            pointer-events: none;
            font-family: sans-serif;
        `;
        badge.innerHTML = `<span style="font-size:16px">${season.emoji}</span>${season.label}`;
        document.body.appendChild(badge);

        // Animate in then out
        const showTimer = setTimeout(() => {
            badge.style.opacity = '1';
            badge.style.transform = 'translateY(0)';
        }, 800);

        const hideTimer = setTimeout(() => {
            badge.style.opacity = '0';
            badge.style.transform = 'translateY(10px)';
        }, 4000);

        const removeTimer = setTimeout(() => {
            badge.remove();
        }, 5000);

        return () => {
            clearTimeout(showTimer);
            clearTimeout(hideTimer);
            clearTimeout(removeTimer);
            badge.remove();
        };
    }, []);

    return null;
}

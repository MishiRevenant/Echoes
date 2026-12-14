'use client';

import { useEffect, useRef } from 'react';

declare global {
    interface Window {
        google?: {
            translate?: {
                TranslateElement?: {
                    new (
                        options: {
                            pageLanguage: string;
                            includedLanguages?: string;
                            autoDisplay?: boolean;
                        },
                        elementId: string
                    ): unknown;
                };
            };
        };
        googleTranslateElementInit?: () => void;
    }
}

const SCRIPT_ID = 'google-translate-script';

/**
 * Isolated, single-mount Google Translate container controlled via the
 * Header's language selector (`googtrans` cookie). Mounted once in RootLayout
 * so it never unmounts on route transitions or overlaps header controls.
 */
export default function GoogleTranslate() {
    const initialized = useRef(false);

    useEffect(() => {
        if (typeof window === 'undefined' || initialized.current) return;
        initialized.current = true;

        const initWidget = () => {
            const container = document.getElementById('google_translate_element');
            if (!container || container.childElementCount > 0) return;

            if (window.google?.translate?.TranslateElement) {
                new window.google.translate.TranslateElement(
                    {
                        pageLanguage: 'en',
                        includedLanguages: 'en,es,fr,pt,de,ja,zh-CN',
                        autoDisplay: false,
                    },
                    'google_translate_element'
                );
            }
        };

        window.googleTranslateElementInit = initWidget;

        if (window.google?.translate?.TranslateElement) {
            initWidget();
            return;
        }

        if (!document.getElementById(SCRIPT_ID)) {
            const script = document.createElement('script');
            script.id = SCRIPT_ID;
            script.src = '//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
            script.async = true;
            document.body.appendChild(script);
        }
    }, []);

    return (
        <div
            id="google_translate_element"
            aria-hidden="true"
            suppressHydrationWarning
            className="fixed bottom-0 right-0 w-0 h-0 overflow-hidden opacity-0 pointer-events-none -z-50"
        />
    );
}

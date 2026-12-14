'use client';

import { useEffect } from 'react';

declare global {
    interface Window {
        __echoesDomTranslateGuarded?: boolean;
    }
}

/**
 * Protects React reconciliation against external DOM mutations caused by
 * Google Translate or browser translation extensions (e.g. wrapping text
 * nodes in <font> tags), which otherwise trigger NotFoundError on
 * removeChild / insertBefore during client-side route navigation.
 */
export default function DomTranslateGuard() {
    useEffect(() => {
        if (typeof window === 'undefined' || typeof Node !== 'function') return;
        if (window.__echoesDomTranslateGuarded) return;
        window.__echoesDomTranslateGuarded = true;

        const originalRemoveChild = Node.prototype.removeChild;
        Node.prototype.removeChild = function <T extends Node>(child: T): T {
            if (child && child.parentNode !== this) {
                return child;
            }
            return originalRemoveChild.apply(this, [child]) as T;
        };

        const originalInsertBefore = Node.prototype.insertBefore;
        Node.prototype.insertBefore = function <T extends Node>(
            newNode: T,
            referenceNode: Node | null
        ): T {
            if (referenceNode && referenceNode.parentNode !== this) {
                return newNode;
            }
            return originalInsertBefore.apply(this, [newNode, referenceNode]) as T;
        };
    }, []);

    return null;
}

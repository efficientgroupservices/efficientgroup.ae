'use client';

import { useEffect, useRef } from 'react';
import { ads } from '@/lib/site';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Google AdSense slot.
 * - Nothing renders until NEXT_PUBLIC_ADSENSE_CLIENT is set (no empty boxes before approval).
 * - A fixed min-height is reserved so the page does not jump when the ad loads (protects Core Web Vitals / CLS).
 * - `slot` is the ad unit ID from AdSense. Without it, Auto ads decide what to show.
 */
export function AdSlot({ slot, className = '', height = 100 }: { slot?: string; className?: string; height?: number }) {
  const ref = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (!ads.client || !ref.current || ref.current.dataset.loaded) return;
    try {
      ref.current.dataset.loaded = '1';
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      /* ad blockers */
    }
  }, []);

  if (!ads.client) {
    if (!ads.showPlaceholders) return null;
    return (
      <div className={`mx-auto max-w-5xl px-4 ${className}`}>
        <div
          className="grid place-items-center rounded-lg bg-[#e9edf4] text-center text-navy-900"
          style={{ minHeight: Math.min(height, 70) }}
        >
          <div className="flex items-center gap-3">
            <span className="rounded bg-[#8a94a6] px-1.5 py-0.5 text-[0.65rem] font-bold text-white">Ad</span>
            <span className="text-left">
              <span className="block text-sm font-bold">Advertisement</span>
              <span className="block text-[0.7rem] text-muted">Ad space (Google AdSense)</span>
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`mx-auto max-w-5xl px-4 ${className}`} aria-label="Advertisement">
      <ins
        ref={ref}
        className="adsbygoogle block"
        style={{ display: 'block', minHeight: height }}
        data-ad-client={ads.client}
        {...(slot ? { 'data-ad-slot': slot } : {})}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}

'use client';

/**
 * Hero video (vertical, 4:5 like the old hero photo): a click-to-play facade.
 *
 * The video is 4:5 (Vimeo reports 240x300), the same frame as the old hero
 * photo, which is now its poster, so it fills the frame with no black bars.
 *
 * The page first paints only the poster (a ~63KB WebP, preloaded), so the
 * Vimeo player's ~1MB of scripts never slows the first view. Clicking swaps in
 * the real player with autoplay on, so it starts in one tap.
 */
import { Play } from '@phosphor-icons/react/dist/ssr';
import Image from 'next/image';
import { useState } from 'react';

import { asset } from './asset-version';
import { legoDelay } from './lego-style';
import { C } from './shared';

const VIMEO_ID = '1251568395';

export function HeroVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <div
      data-lego=""
      className="lego-hover group relative mx-auto w-full max-w-[420px] overflow-hidden rounded-[28px] lg:max-w-[400px]"
      style={{
        ...legoDelay(1, 90),
        aspectRatio: '4 / 5',
        background: C.ink,
        border: `1px solid ${C.lineStrong}`,
        boxShadow: '0 0 0 8px rgba(248, 113, 134,0.10), 0 30px 64px -34px rgba(31, 16, 20,0.38)',
      }}
    >
      {playing ? (
        <iframe
          src={`https://player.vimeo.com/video/${VIMEO_ID}?autoplay=1&dnt=1&title=0&byline=0&portrait=0`}
          title="Ankita Singh: 2-Day Fertility Reset Masterclass"
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label="Play video: 2-Day Fertility Reset Masterclass"
          className="absolute inset-0 h-full w-full cursor-pointer"
        >
          <Image
            src={asset('/system-images/hero-ankita.webp')}
            alt="Ankita Singh: 2-Day Live Masterclass, Period-Sync Yoga, trusted by 1000+ women"
            fill
            priority
            sizes="(min-width: 480px) 420px, 92vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
          />
          <span
            aria-hidden
            className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20"
            style={{
              background: C.ctaFill,
              color: C.onAccent,
              boxShadow: '0 0 0 8px rgba(255,255,255,0.35), 0 14px 30px -10px rgba(31, 16, 20,0.55)',
            }}
          >
            <Play weight="fill" className="ml-1 h-7 w-7 sm:h-8 sm:w-8" />
          </span>
        </button>
      )}
    </div>
  );
}

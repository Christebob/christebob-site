'use client';

// The scroll reader: one beat per screen, swipe (or scroll, or arrow keys) to turn.
// No accounts, no cookies, no tracking: nothing about the reader is collected.

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { Andika } from 'next/font/google';
import { BEATS, BOOK, NARRATION_READY } from './story';

const andika = Andika({ subsets: ['latin'], weight: ['400', '700'] });

export default function Reader() {
  const scroller = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  // Where the keyboard is heading; lets quick repeated presses keep counting
  // while a smooth scroll is still moving.
  const target = useRef(0);
  const keyAt = useRef(0);
  // The picture shown big (spread number), or null. On a phone held upright it
  // is turned sideways so a 16:9 spread fills the screen.
  const [big, setBig] = useState<number | null>(null);

  // Track which beat is on screen.
  useEffect(() => {
    const root = scroller.current;
    if (!root) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.i);
            setActive(i);
            // Don't let pages passing by mid-scroll undo quick key presses.
            if (Date.now() - keyAt.current > 900) target.current = i;
          }
        }
      },
      { root, threshold: 0.6 },
    );
    root.querySelectorAll('[data-i]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const goTo = useCallback((i: number) => {
    target.current = i;
    const el = scroller.current?.querySelector(`[data-i="${i}"]`);
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // Read to me: play the narration for the page on screen, then turn the page.
  const [reading, setReading] = useState(false);
  const player = useRef<HTMLAudioElement | null>(null);
  useEffect(() => {
    if (!reading) {
      player.current?.pause();
      return;
    }
    // One element, reused, so phones keep allowing playback after the first tap.
    const a = (player.current ??= new Audio());
    let turn: ReturnType<typeof setTimeout> | undefined;
    a.src = BOOK.audio(active);
    a.onended = () => {
      if (active < BEATS.length - 1) turn = setTimeout(() => goTo(active + 1), 700);
      else setReading(false);
    };
    a.play().catch(() => setReading(false));
    return () => {
      clearTimeout(turn);
      a.onended = null;
      a.pause();
    };
  }, [reading, active, goTo]);

  // Keyboard: arrows, space, page keys.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (big !== null) {
        if (e.key === 'Escape') setBig(null);
        return;
      }
      keyAt.current = Date.now();
      if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key)) {
        e.preventDefault();
        goTo(Math.min(target.current + 1, BEATS.length - 1));
      } else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) {
        e.preventDefault();
        goTo(Math.max(target.current - 1, 0));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [goTo, big]);

  return (
    <main className={`${andika.className} fixed inset-0 bg-[#10233f] text-white`}>
      {/* Top bar */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-20 flex items-center justify-between p-3 sm:p-4">
        <Link
          href="/"
          aria-label="Close the book"
          className="pointer-events-auto rounded-full bg-black/40 px-4 py-2 text-sm font-bold backdrop-blur hover:bg-black/60"
        >
          ✕ Close
        </Link>
        <div className="flex items-center gap-2">
          {NARRATION_READY && (
            <button
              onClick={() => setReading((r) => !r)}
              aria-pressed={reading}
              className="pointer-events-auto rounded-full bg-[#FBBF24] px-4 py-2 text-sm font-bold text-[#10233f] hover:bg-[#f5b30f]"
            >
              {reading ? '❚❚ Pause' : '▶ Read to me'}
            </button>
          )}
          <span className="rounded-full bg-black/40 px-3 py-1.5 text-sm tabular-nums backdrop-blur">
            {active + 1} / {BEATS.length}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="absolute inset-x-0 top-0 z-30 h-1 bg-white/10">
        <div
          className="h-full bg-[#FBBF24] transition-[width] duration-300"
          style={{ width: `${((active + 1) / BEATS.length) * 100}%` }}
        />
      </div>

      <div
        ref={scroller}
        className="h-full snap-y snap-mandatory overflow-y-scroll overscroll-contain"
        style={{ scrollbarWidth: 'none' }}
      >
        {BEATS.map((beat, i) => {
          const near = Math.abs(i - active) <= 2;
          const on = i === active;
          // The slow zoom leans toward the half of the spread these words belong to.
          const origin = beat.side === 'left' ? '25% 50%' : beat.side === 'right' ? '75% 50%' : '50% 50%';
          return (
            <section
              key={i}
              data-i={i}
              className="relative flex h-full w-full snap-start snap-always flex-col overflow-hidden landscape:flex-row"
            >
              {/* Picture: always the whole spread. A soft, blurred copy fills the
                  space behind it so a 16:9 picture sits well on an upright phone. */}
              <button
                type="button"
                onClick={() => setBig(beat.spread)}
                aria-label="See the picture big"
                className="relative min-h-0 flex-1 cursor-zoom-in overflow-hidden bg-[#0b1a30]"
              >
                {near && (
                  <>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={BOOK.art(beat.spread)}
                      alt=""
                      aria-hidden
                      decoding="async"
                      className="absolute inset-0 h-full w-full scale-110 object-cover opacity-50 blur-2xl landscape:hidden"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={BOOK.art(beat.spread)}
                      alt=""
                      decoding="async"
                      className={`reader-art absolute inset-0 h-full w-full object-contain ${on ? 'reader-art-on' : ''}`}
                      style={{ transformOrigin: origin }}
                    />
                  </>
                )}
                <span className="pointer-events-none absolute bottom-3 right-3 rounded-full bg-black/45 px-3 py-1.5 text-xs font-bold backdrop-blur landscape:hidden">
                  ⤢ Tap to see it big
                </span>
              </button>

              {/* Words */}
              {beat.kind === 'cover' ? (
                <div className="flex shrink-0 flex-col items-center gap-2 bg-[#FFF8F0] px-6 py-8 text-center text-[#10233f] landscape:w-[38%] landscape:justify-center">
                  <h1 className="text-4xl font-bold leading-tight sm:text-5xl">{BOOK.title}</h1>
                  <p className="text-lg">by {BOOK.author}</p>
                  <p className="mt-4 animate-bounce text-base font-bold text-[#1E40AF]">
                    Swipe up to start ↑
                  </p>
                </div>
              ) : beat.kind === 'end' ? (
                <div className="flex shrink-0 flex-col items-center gap-4 bg-[#FFF8F0] px-6 py-8 text-center text-[#10233f] landscape:w-[38%] landscape:justify-center">
                  <p className="text-5xl font-bold">The End</p>
                  <button
                    onClick={() => goTo(0)}
                    className="rounded-full bg-[#1E40AF] px-6 py-3 text-lg font-bold text-white hover:bg-[#1b3a9e]"
                  >
                    Read it again
                  </button>
                </div>
              ) : (
                <div className="flex shrink-0 items-center justify-center bg-[#FFF8F0] px-6 py-6 text-[#10233f] sm:px-10 landscape:w-[38%]">
                  <p
                    className={`reader-words text-[1.35rem] leading-snug sm:text-2xl lg:text-[2rem] lg:leading-normal ${on ? 'reader-words-on' : ''}`}
                  >
                    {beat.lines.map((ln, k) => (
                      <span key={k} className="block">
                        {ln}
                      </span>
                    ))}
                  </p>
                </div>
              )}
            </section>
          );
        })}
      </div>

      {/* Big picture: sideways on an upright phone, plain on anything wider. */}
      {big !== null && (
        <div
          role="dialog"
          aria-label="The picture, big"
          onClick={() => setBig(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={BOOK.art(big)} alt="" className="reader-big max-h-full max-w-full object-contain" />
          <span className="absolute left-3 top-3 rounded-full bg-white/15 px-4 py-2 text-sm font-bold">
            ✕ Tap to close
          </span>
        </div>
      )}

      <style jsx global>{`
        @media (orientation: portrait) {
          .reader-big {
            width: 100dvh;
            height: 100dvw;
            max-width: none;
            max-height: none;
            transform: rotate(90deg);
          }
        }
        .reader-art {
          transform: scale(1.02);
          transition: transform 6s ease-out;
        }
        .reader-art-on {
          transform: scale(1.08);
        }
        .reader-words {
          opacity: 0;
          transform: translateY(8px);
          transition:
            opacity 0.5s ease 0.15s,
            transform 0.5s ease 0.15s;
        }
        .reader-words-on {
          opacity: 1;
          transform: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .reader-art,
          .reader-art-on {
            transform: none;
            transition: none;
          }
          .reader-words {
            opacity: 1;
            transform: none;
            transition: none;
          }
        }
        [style*='scrollbar-width']::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </main>
  );
}

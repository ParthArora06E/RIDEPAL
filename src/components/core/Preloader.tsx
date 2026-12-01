'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BRAND_NAME } from '@/config/site';
import { EASE_EDITORIAL } from '@/lib/motion';

export function Preloader() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  const dismiss = () => {
    sessionStorage.setItem('ridepal_preloader_seen', '1');
    setVisible(false);
  };

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = sessionStorage.getItem('ridepal_preloader_seen');
    if (reduced || seen) {
      return;
    }

    let frame = 0;
    let timerId: ReturnType<typeof setTimeout> | null = null;
    const start = performance.now();
    const duration = 1150;

    const step = (now: number) => {
      setVisible(true);
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        frame = requestAnimationFrame(step);
      } else {
        timerId = setTimeout(() => {
          sessionStorage.setItem('ridepal_preloader_seen', '1');
          setVisible(false);
        }, 180);
      }
    };

    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      if (timerId) clearTimeout(timerId);
    };
  }, []);

  const letters = BRAND_NAME.split('');

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-label={`Loading ${BRAND_NAME}`}
          role="status"
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 0.75, ease: EASE_EDITORIAL },
          }}
          className="fixed inset-0 z-[70] flex flex-col items-center justify-between bg-[#14301F] px-6 py-8 text-[#F6F1E7] sm:py-10"
        >
          <div className="flex w-full max-w-7xl items-center justify-between">
            <span className="font-mono-label text-[10px] uppercase tracking-[0.26em] text-[#B08D57]">
              Editorial Travel House
            </span>
            <button
              type="button"
              onClick={dismiss}
              className="font-mono-label rounded-full border border-[#F6F1E7]/20 px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#F6F1E7]/80 transition-colors hover:border-[#B08D57] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
            >
              Skip
            </button>
          </div>

          <div className="flex flex-col items-center">
            <div className="flex overflow-hidden pb-[0.15em]">
              {letters.map((char, i) => (
                <motion.span
                  key={`${char}-${i}`}
                  initial={{ y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: i * 0.055,
                    ease: EASE_EDITORIAL,
                  }}
                  className="font-display text-5xl font-light leading-[1.1] tracking-[0.26em] text-[#F6F1E7] sm:text-7xl"
                >
                  {char}
                </motion.span>
              ))}
            </div>

            <div className="mt-8 h-[1px] w-52 overflow-hidden bg-[#F6F1E7]/15 sm:w-64">
              <div
                className="h-full bg-[#B08D57] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex w-full max-w-7xl items-center justify-between">
            <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#F6F1E7]/50">
              Volume IV · 2026
            </span>
            <span className="font-mono-label text-xs tabular-nums tracking-[0.2em] text-[#B08D57]">
              {String(progress).padStart(3, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

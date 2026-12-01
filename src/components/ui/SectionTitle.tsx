'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from '@/lib/motion';

interface SectionTitleProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
  className?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  italicWord,
  subtitle,
  align = 'left',
  theme = 'dark',
  className = '',
}: SectionTitleProps) {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || revealed) return;

    const checkPosition = () => {
      const rect = el.getBoundingClientRect();
      if (rect.top <= window.innerHeight + 180) {
        setRevealed(true);
        return true;
      }
      return false;
    };

    const rafId = requestAnimationFrame(() => {
      checkPosition();
    });

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setRevealed(true);
          obs.disconnect();
        }
      },
      { rootMargin: '180px 0px 180px 0px', threshold: 0.01 }
    );

    obs.observe(el);
    window.addEventListener('scroll', checkPosition, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener('scroll', checkPosition);
    };
  }, [revealed]);

  const textColor = theme === 'dark' ? 'text-[#14301F]' : 'text-[#F6F1E7]';
  const mutedColor = theme === 'dark' ? 'text-[#68706A]' : 'text-[#F6F1E7]/75';
  const eyebrowColor = 'text-[#B08D57]';

  const renderTitle = () => {
    if (!italicWord || !title.includes(italicWord)) {
      return title;
    }
    const parts = title.split(italicWord);
    return (
      <>
        {parts[0]}
        <em className="italic text-[#B08D57]">{italicWord}</em>
        {parts.slice(1).join(italicWord)}
      </>
    );
  };

  const show = Boolean(reduced || revealed);

  return (
    <div
      ref={rootRef}
      className={`flex flex-col gap-4 ${
        align === 'center' ? 'mx-auto max-w-3xl items-center text-center' : 'max-w-3xl items-start'
      } ${className}`}
    >
      <motion.div
        initial={false}
        animate={{ opacity: show ? 1 : 0.2, y: show ? 0 : 8 }}
        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
        className={`font-mono-label flex items-center gap-3 text-[10px] font-medium uppercase tracking-[0.28em] ${eyebrowColor}`}
      >
        <span className="h-[1px] w-7 bg-current opacity-70" aria-hidden="true" />
        <span>{eyebrow}</span>
      </motion.div>

      <div className="w-full overflow-hidden pb-[0.15em]">
        <motion.h2
          initial={false}
          animate={{ y: show ? '0%' : '28%', opacity: show ? 1 : 0.35 }}
          transition={{ duration: 0.75, ease: EASE_EDITORIAL }}
          className={`font-display text-[clamp(2.35rem,4.6vw,4.25rem)] font-light leading-[1.1] tracking-[-0.02em] ${textColor}`}
        >
          {renderTitle()}
        </motion.h2>
      </div>

      {subtitle && (
        <motion.p
          initial={false}
          animate={{ opacity: show ? 1 : 0.35, y: show ? 0 : 10 }}
          transition={{ duration: 0.65, delay: 0.06, ease: EASE_EDITORIAL }}
          className={`text-base leading-relaxed sm:text-lg ${mutedColor}`}
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}

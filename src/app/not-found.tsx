'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { EASE_EDITORIAL } from '@/lib/motion';

export default function NotFound() {
  const reduced = useReducedMotion();

  return (
    <section className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#F6F1E7] px-6 py-32 text-center text-[#14301F]">
      <div className="relative z-10 flex max-w-xl flex-col items-center gap-6">
        {/* Drawn Compass / Route Line */}
        <svg
          viewBox="0 0 180 90"
          className="h-20 w-44 overflow-visible"
          aria-hidden="true"
        >
          <circle
            cx="90"
            cy="45"
            r="34"
            fill="none"
            stroke="rgba(20, 48, 31, 0.16)"
            strokeWidth="1"
          />
          <motion.path
            d="M 15 65 Q 75 10, 165 35"
            fill="none"
            stroke="#B08D57"
            strokeWidth="1.75"
            strokeDasharray="4 4"
            initial={reduced ? undefined : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.4, ease: EASE_EDITORIAL }}
          />
          <circle cx="90" cy="45" r="3.5" fill="#14301F" />
        </svg>

        <span className="font-mono-label text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
          404 · Uncharted Trail
        </span>

        <h1 className="font-display text-[clamp(2.8rem,7vw,5.5rem)] font-light leading-[1.08] tracking-[-0.025em]">
          Off the printed <em className="italic text-[#B08D57]">map.</em>
        </h1>

        <p className="text-sm leading-relaxed text-[#68706A] sm:text-base">
          The page you sought lies beyond our current coordinates. Return home or speak with our concierge directly.
        </p>

        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <MagneticButton href="/" variant="forest" size="lg">
            Back to Home
          </MagneticButton>
          <WhatsAppButton
            context={{ type: 'general' }}
            label="Plan With an Expert"
            variant="outline"
            size="lg"
          />
        </div>
      </div>
    </section>
  );
}

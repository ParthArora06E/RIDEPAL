'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { EASE_EDITORIAL } from '@/lib/motion';

interface JourneyCtaBandProps {
  eyebrow?: string;
  titleBefore?: string;
  titleItalic?: string;
  subtitle?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

export function JourneyCtaBand({
  eyebrow = 'Private Commissioning',
  titleBefore = 'Your journey, designed by ',
  titleItalic = 'us.',
  subtitle = 'Share your dates, travel mood, or favorite destination—our architects reply personally with curated possibilities.',
  primaryLabel = 'Design my journey',
  secondaryHref = '/contact',
  secondaryLabel = 'Open Enquiry Form',
}: JourneyCtaBandProps) {
  const reduced = Boolean(useReducedMotion());
  const waHref = buildWhatsAppLink({ type: 'general' });

  return (
    <section
      aria-label="Design your journey"
      className="relative overflow-hidden bg-[#14301F] py-20 text-[#F6F1E7] sm:py-28 lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse at 85% 20%, rgba(176, 141, 87, 0.18), transparent 55%), radial-gradient(ellipse at 15% 85%, rgba(13, 33, 21, 0.9), transparent 60%)',
        }}
      />
      <div
        aria-hidden="true"
        className="grain-overlay pointer-events-none absolute inset-0 opacity-80"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="flex flex-col justify-between gap-10 rounded-3xl border border-[#B08D57]/35 bg-gradient-to-b from-[#173526] to-[#08150E] p-8 shadow-[inset_0_1px_0_rgba(246,241,231,0.12),0_24px_60px_rgba(3,10,7,0.5)] sm:p-12 lg:flex-row lg:items-center lg:p-14"
        >
          <div className="max-w-2xl">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                {!reduced && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D6B67E] opacity-70" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ECD19D]" />
              </span>
              <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.22em] text-[#ECD19D]">
                {eyebrow}
              </span>
            </div>

            <h2 className="font-display mt-4 text-[36px] font-light leading-[1.08] tracking-[-0.02em] text-[#F6F1E7] sm:text-[48px] lg:text-[56px]">
              {titleBefore}
              <em className="italic text-[#D6B67E]">{titleItalic}</em>
            </h2>

            <p className="mt-3 max-w-[50ch] font-sans text-base leading-[1.6] text-[#F6F1E7]/78">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center lg:shrink-0">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group/btn inline-flex h-[52px] items-center justify-between gap-3 rounded-full bg-[#F6F1E7] pl-6 pr-2 text-[#14301F] shadow-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#EDE4D3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B67E]"
            >
              <span className="inline-flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="font-mono-label whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em]">
                  {primaryLabel}
                </span>
              </span>
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#14301F] text-[#F6F1E7] transition-colors duration-200 group-hover/btn:bg-[#B08D57] group-hover/btn:text-[#0D2115]"
              >
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:rotate-45" />
              </span>
            </a>

            <Link
              href={secondaryHref}
              className="inline-flex h-[52px] items-center justify-center rounded-full border border-[#F6F1E7]/25 px-6 font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F6F1E7] transition-colors duration-200 hover:border-[#D6B67E] hover:text-[#ECD19D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B67E]"
            >
              {secondaryLabel}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

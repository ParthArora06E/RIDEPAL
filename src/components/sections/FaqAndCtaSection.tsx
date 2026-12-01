'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { FAQS } from '@/data/home';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Accordion } from '@/components/ui/Accordion';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { BlurImage } from '@/components/ui/BlurImage';

export function FaqAndCtaSection() {
  const ctaRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ctaRef,
    offset: ['start end', 'end start'],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  return (
    <section className="relative bg-[#EDE4D3] pt-24 text-[#14301F] sm:pt-32">
      {/* 5-Question FAQ */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-7 lg:col-span-5">
            <SectionTitle
              eyebrow="Practical Clarity"
              title="Notes before departure."
              italicWord="departure."
              subtitle="Essential details on WhatsApp route planning, tailoring, regional aviation, and timing."
              theme="dark"
            />
            <WhatsAppButton
              context={{ type: 'general' }}
              label="Ask on WhatsApp"
              variant="forest"
              size="md"
            />
          </div>

          <div className="lg:col-span-7">
            <Accordion
              theme="dark"
              items={FAQS.slice(0, 5).map((f) => ({
                id: f.id,
                tag: f.category,
                title: f.question,
                content: f.answer,
              }))}
            />
          </div>
        </div>
      </div>

      {/* Full-Width Closing Parallax Photo CTA */}
      <div ref={ctaRef} className="relative mt-24 overflow-hidden bg-[#14301F] py-28 text-center text-[#F6F1E7] sm:py-36">
        <motion.div
          style={reduced ? undefined : { y: yImg }}
          className="absolute inset-0 -bottom-16 -top-16 opacity-40"
        >
          <BlurImage
            src="/images/travel/yacht.jpg"
            alt="Open ocean horizon at sunset"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#14301F] via-[#14301F]/60 to-[#14301F]/80"
        />

        <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center gap-6 px-6">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
            Private Commissioning
          </span>
          <h2 className="font-display text-[clamp(3rem,7vw,6rem)] font-light leading-[1.06] tracking-[-0.025em]">
            Where to <em className="italic text-[#B08D57]">next?</em>
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#F6F1E7]/85">
            Share your dates and travel mood—an architect from our house will reply directly on WhatsApp with curated possibilities.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <WhatsAppButton
              context={{ type: 'general' }}
              label="Plan With an Expert"
              variant="brass"
              size="lg"
            />
            <MagneticButton href="/contact" variant="ivory" size="lg">
              Open Trip Builder
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}

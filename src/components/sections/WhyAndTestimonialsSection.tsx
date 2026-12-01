'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { TESTIMONIALS, WHY_CHOOSE_US } from '@/data/home';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { BlurImage } from '@/components/ui/BlurImage';
import { EASE_EDITORIAL } from '@/lib/motion';

const AUTO_ADVANCE_MS = 6500;

export function WhyAndTestimonialsSection() {
  const reduced = useReducedMotion();
  const [activePillar, setActivePillar] = useState(0);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  const [slideIdx, setSlideIdx] = useState(0);
  const [direction, setDirection] = useState(1);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    itemRefs.current.forEach((el, idx) => {
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          if (entries[0]?.isIntersecting) {
            setActivePillar(idx);
          }
        },
        { rootMargin: '-38% 0px -42% 0px', threshold: 0.1 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  // Slow auto-advance for testimonials
  useEffect(() => {
    if (reduced) return;
    const timer = setInterval(() => {
      setDirection(1);
      setSlideIdx((i) => (i + 1) % TESTIMONIALS.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [reduced, slideIdx]);

  const nextSlide = () => {
    setDirection(1);
    setSlideIdx((i) => (i + 1) % TESTIMONIALS.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setSlideIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const currentPillar = WHY_CHOOSE_US[activePillar];
  const currentQuote = TESTIMONIALS[slideIdx];

  return (
    <section className="relative bg-[#F6F1E7] py-24 text-[#14301F] sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Part A: Three Sequential Principles + Sticky Crossfade Image */}
        <SectionTitle
          eyebrow="The RidePal House"
          title="Three quiet convictions we travel by."
          italicWord="quiet"
          theme="dark"
        />

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="divide-y divide-[#14301F]/14 border-y border-[#14301F]/14 lg:col-span-6">
            {WHY_CHOOSE_US.map((item, idx) => {
              const isActive = idx === activePillar;
              return (
                <div
                  key={item.number}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  onClick={() => setActivePillar(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActivePillar(idx);
                    }
                  }}
                  className={`cursor-pointer py-8 transition-opacity duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                    isActive ? 'opacity-100' : 'opacity-45 hover:opacity-80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono-label text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
                      {item.number}
                    </span>
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#68706A]">
                      {item.metric}
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-3xl font-normal leading-[1.12] tracking-tight text-[#14301F]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#68706A] sm:text-base">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-6">
            <div className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-[#14301F]/12 bg-[#14301F] sm:h-[470px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPillar.number}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                  className="absolute inset-0"
                >
                  <BlurImage
                    src={currentPillar.image}
                    alt={currentPillar.title}
                    fill
                    sizes="(max-width: 1024px) 92vw, 45vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2115]/75 via-transparent to-transparent" />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-6 left-6 right-6 z-10 flex items-end justify-between text-[#F6F1E7]">
                <div>
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                    Principle {currentPillar.number}
                  </span>
                  <p className="font-display mt-1 text-2xl font-light">
                    {currentPillar.title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Part B: Minimal Auto-Advancing Testimonial Slider */}
        <div className="mt-28 border-t border-[#14301F]/14 pt-20">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionTitle
              eyebrow="Reader & Guest Notes"
              title="Words brought back from the horizon."
              italicWord="horizon."
              theme="dark"
            />

            <div className="flex items-center gap-3">
              <span className="font-mono-label mr-2 text-xs tabular-nums text-[#68706A]">
                {String(slideIdx + 1).padStart(2, '0')} /{' '}
                {String(TESTIMONIALS.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#14301F]/20 transition-colors hover:bg-[#14301F] hover:text-[#F6F1E7]"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next testimonial"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#14301F]/20 transition-colors hover:bg-[#14301F] hover:text-[#F6F1E7]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="relative mt-12 overflow-hidden" data-cursor="Drag">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentQuote.id}
                custom={direction}
                initial={{ opacity: 0, x: direction * 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 50 }}
                transition={{ duration: 0.5, ease: EASE_EDITORIAL }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -50) nextSlide();
                  else if (info.offset.x > 50) prevSlide();
                }}
                className="cursor-grab rounded-2xl border border-[#14301F]/14 bg-white p-8 active:cursor-grabbing sm:p-12 lg:p-14"
              >
                <Quote className="h-8 w-8 text-[#B08D57]" aria-hidden="true" />
                <blockquote className="font-display mt-6 text-2xl font-light leading-snug tracking-tight text-[#14301F] sm:text-3xl lg:text-4xl">
                  “{currentQuote.quote}”
                </blockquote>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#14301F]/12 pt-6">
                  <div>
                    <p className="font-display text-2xl font-medium text-[#14301F]">
                      {currentQuote.author}
                    </p>
                    <p className="text-xs text-[#68706A]">
                      {currentQuote.role} · {currentQuote.location}
                    </p>
                  </div>

                  <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                    {currentQuote.trip}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Thin Auto-Advance Progress Line */}
          <div className="mt-6 h-[1px] w-full overflow-hidden bg-[#14301F]/14">
            <motion.div
              key={slideIdx}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
              style={{ transformOrigin: 'left' }}
              className="h-[2px] w-full bg-[#B08D57]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

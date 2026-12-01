'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { ArrowRight, Calendar, MapPin, MessageCircle, Users } from 'lucide-react';
import { HERO_MEDIA } from '@/data/home';
import { DESTINATIONS } from '@/data/destinations';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { AnimatedText } from '@/components/ui/AnimatedText';
import { BlurImage } from '@/components/ui/BlurImage';
import { EASE_EDITORIAL } from '@/lib/motion';

const TRUST_TICKER = [
  'RATED 4.9 / 5 BY 4,800+ TRAVELERS',
  '10+ YEARS CRAFTING PRIVATE VOYAGES',
  '180+ UNLISTED SANCTUARY ESTATES',
  'DIRECT ARCHITECT CONCIERGE ON WHATSAPP',
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const [destination, setDestination] = useState('');
  const [travelDate, setTravelDate] = useState('');
  const [travelers, setTravelers] = useState(2);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const yArch = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const yBackLeft = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const yBackRight = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  const handleQuickWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppLink({
      type: 'quick-bar',
      destination: destination || 'Open to recommendations',
      dates: travelDate || 'Flexible dates',
      travelers,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[#F6F1E7] pb-8 pt-[86px] text-[#14301F] sm:pb-12 sm:pt-24"
    >
      {/* Thin Top Trust Ticker */}
      <div className="border-y border-[#14301F]/12 bg-[#EDE4D3]/55 py-2.5">
        <div className="marquee-pause overflow-hidden">
          <div className="animate-marquee-left flex w-max items-center gap-10 px-4">
            {[...TRUST_TICKER, ...TRUST_TICKER, ...TRUST_TICKER].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="font-mono-label flex items-center gap-4 text-[10px] uppercase tracking-[0.26em] text-[#14301F]/75"
              >
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-[#B08D57]" aria-hidden="true" />
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Split Editorial Composition */}
      <div className="relative z-30 mx-auto my-auto grid w-full max-w-7xl items-center gap-12 px-6 py-10 lg:grid-cols-12 lg:gap-10 lg:px-10">
        {/* Left Column: Normal-Flow Serif Headline, Subtitle & CTAs */}
        <div className="flex flex-col items-start gap-6 lg:col-span-6">
          <span className="font-mono-label inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
            <span className="h-[1px] w-7 bg-[#B08D57]" aria-hidden="true" />
            Issue IV · Private Collection
          </span>

          <h1 className="font-display text-[clamp(2.9rem,6vw,5.4rem)] font-light leading-[1.08] tracking-[-0.025em] text-[#14301F]">
            <AnimatedText text="Voyages crafted in quiet" mode="words" immediate delay={0.04} />{' '}
            <em className="italic text-[#B08D57]">
              <AnimatedText text="wonder." mode="words" immediate delay={0.22} />
            </em>
          </h1>

          <motion.p
            initial={reduced ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.28, ease: EASE_EDITORIAL }}
            className="max-w-lg text-base leading-relaxed text-[#68706A] sm:text-lg"
          >
            Architectural alpine refuges, sun-warmed Mediterranean villas, and private island passages—composed calmly around your pace.
          </motion.p>

          <motion.div
            initial={reduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.38, ease: EASE_EDITORIAL }}
            className="flex flex-wrap items-center gap-6 pt-2"
          >
            <WhatsAppButton
              context={{ type: 'general' }}
              label="Plan With an Expert"
              variant="forest"
              size="lg"
            />
            <Link
              href="/destinations"
              className="hover-underline inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#14301F] transition-colors hover:text-[#B08D57]"
            >
              <span>Explore Territories</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </motion.div>
        </div>

        {/* Right Column: Tall Arched Video/Photo Frame + Two Offset Parallax Photos */}
        <div className="relative mx-auto flex h-[430px] w-full max-w-md items-center justify-center sm:h-[520px] lg:col-span-6 lg:max-w-none">
          {/* Offset Photo Behind Top-Left */}
          <motion.div
            style={reduced ? undefined : { y: yBackLeft }}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-4 z-0 hidden h-52 w-40 overflow-hidden rounded-2xl border border-[#14301F]/10 shadow-lg sm:block lg:left-4"
          >
            <BlurImage
              src="/images/travel/santorini.jpg"
              alt="Santorini cliffside sunlight"
              fill
              loading="eager"
              sizes="180px"
              className="object-cover opacity-85"
            />
          </motion.div>

          {/* Offset Photo Behind Bottom-Right */}
          <motion.div
            style={reduced ? undefined : { y: yBackRight }}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-4 right-0 z-0 hidden h-48 w-44 overflow-hidden rounded-2xl border border-[#14301F]/10 shadow-lg sm:block lg:right-2"
          >
            <BlurImage
              src="/images/travel/morocco.jpg"
              alt="Sahara golden dunes"
              fill
              loading="eager"
              sizes="180px"
              className="object-cover opacity-85"
            />
          </motion.div>

          {/* Central Arched Editorial Frame with Clip-Path Reveal & Poster Underlay */}
          <motion.div
            style={reduced ? undefined : { y: yArch }}
            initial={
              reduced
                ? false
                : { clipPath: 'inset(18% 0% 0% 0% round 9999px 9999px 1rem 1rem)', opacity: 0.8 }
            }
            animate={{
              clipPath: 'inset(0% 0% 0% 0% round 9999px 9999px 1rem 1rem)',
              opacity: 1,
            }}
            transition={{ duration: 1.15, ease: EASE_EDITORIAL }}
            className="relative z-10 h-[400px] w-[280px] overflow-hidden rounded-t-full rounded-b-2xl border border-[#14301F]/12 bg-[#14301F] shadow-2xl shadow-[#14301F]/15 sm:h-[490px] sm:w-[340px]"
          >
            <BlurImage
              src={HERO_MEDIA.posterUrl}
              alt="Alpine peaks in early morning light"
              fill
              priority
              sizes="340px"
              className="object-cover"
            />
            <video
              autoPlay={!reduced}
              loop
              muted
              playsInline
              poster={HERO_MEDIA.posterUrl}
              className="relative z-10 h-full w-full object-cover"
            >
              <source src={HERO_MEDIA.videoUrl} type="video/mp4" />
            </video>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#14301F]/45 via-transparent to-transparent"
            />
            <span className="font-mono-label absolute bottom-4 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap text-[9px] uppercase tracking-[0.24em] text-[#F6F1E7]/90">
              46.02° N · Valais & Horizons
            </span>
          </motion.div>
        </div>
      </div>

      {/* Bottom Slim Enquiry Bar + Scroll Indicator */}
      <div className="relative z-30 mx-auto flex w-full max-w-7xl flex-col gap-5 px-6 lg:px-10">
        <form
          onSubmit={handleQuickWhatsApp}
          aria-label="Quick WhatsApp enquiry bar"
          className="grid gap-3 rounded-2xl border border-[#14301F]/15 bg-white/85 p-3 shadow-sm backdrop-blur-md sm:grid-cols-2 lg:grid-cols-12 lg:items-center lg:rounded-full lg:p-2"
        >
          <label className="flex items-center gap-3 px-4 py-2 lg:col-span-4">
            <MapPin className="h-4 w-4 shrink-0 text-[#B08D57]" aria-hidden="true" />
            <div className="w-full">
              <span className="font-mono-label block text-[9px] uppercase tracking-[0.22em] text-[#68706A]">
                Destination
              </span>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                aria-label="Choose destination"
                className="mt-0.5 w-full bg-transparent text-sm font-medium text-[#14301F] focus:outline-none"
              >
                <option value="">Open to recommendations</option>
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={`${d.name}, ${d.country}`}>
                    {d.name}, {d.country}
                  </option>
                ))}
              </select>
            </div>
          </label>

          <label className="flex items-center gap-3 border-t border-[#14301F]/10 px-4 py-2 sm:border-t-0 lg:col-span-3 lg:border-l">
            <Calendar className="h-4 w-4 shrink-0 text-[#B08D57]" aria-hidden="true" />
            <div className="w-full">
              <span className="font-mono-label block text-[9px] uppercase tracking-[0.22em] text-[#68706A]">
                Travel Month
              </span>
              <input
                type="month"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                aria-label="Preferred travel month"
                className="mt-0.5 w-full bg-transparent text-sm font-medium text-[#14301F] focus:outline-none"
              />
            </div>
          </label>

          <div className="flex items-center justify-between gap-3 border-t border-[#14301F]/10 px-4 py-2 lg:col-span-3 lg:border-l lg:border-t-0">
            <div className="flex items-center gap-3">
              <Users className="h-4 w-4 shrink-0 text-[#B08D57]" aria-hidden="true" />
              <div>
                <span className="font-mono-label block text-[9px] uppercase tracking-[0.22em] text-[#68706A]">
                  Travelers
                </span>
                <span className="text-sm font-medium text-[#14301F]">
                  {travelers} {travelers === 1 ? 'Guest' : 'Guests'}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                aria-label="Decrease travelers"
                onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#14301F]/20 text-sm hover:bg-[#14301F] hover:text-white"
              >
                -
              </button>
              <button
                type="button"
                aria-label="Increase travelers"
                onClick={() => setTravelers((n) => Math.min(12, n + 1))}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-[#14301F]/20 text-sm hover:bg-[#14301F] hover:text-white"
              >
                +
              </button>
            </div>
          </div>

          <div className="lg:col-span-2 lg:flex lg:justify-end">
            <button
              type="submit"
              data-cursor="WhatsApp"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[#14301F] px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F6F1E7] transition-colors hover:bg-[#B08D57] lg:w-auto"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Enquire</span>
            </button>
          </div>
        </form>

        {/* Drawing Scroll Line Indicator */}
        <div className="hidden items-center justify-center gap-3 pt-1 sm:flex" aria-hidden="true">
          <span className="font-mono-label text-[9px] uppercase tracking-[0.26em] text-[#68706A]">
            Scroll to discover
          </span>
          <motion.span
            initial={reduced ? undefined : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: EASE_EDITORIAL }}
            className="h-[1px] w-12 origin-left bg-[#B08D57]"
          />
        </div>
      </div>
    </section>
  );
}

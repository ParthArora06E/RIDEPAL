'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  Check,
  ChevronDown,
  MapPin,
  MessageCircle,
  Minus,
  Plus,
  Users,
} from 'lucide-react';
import { HERO_MEDIA } from '@/data/home';
import { DESTINATIONS } from '@/data/destinations';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { EASE_EDITORIAL } from '@/lib/motion';

// Concise, scannable trust signals for the 36px top marquee bar
const TRUST_TICKER = [
  'Rated 4.9/5 by 4,800+ travelers',
  '180+ unlisted estates',
  'Direct architect concierge on WhatsApp',
];

interface MonthOption {
  value: string;
  label: string;
  shortLabel: string;
}

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const monthDropdownRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const [destination, setDestination] = useState('');
  const [travelMonth, setTravelMonth] = useState('');
  const [monthMenuOpen, setMonthMenuOpen] = useState(false);
  const [travelers, setTravelers] = useState(2);

  // Dynamically generate next 12 months for the custom month picker dropdown
  const monthOptions = useMemo<MonthOption[]>(() => {
    const now = new Date();
    const list: MonthOption[] = [];
    for (let i = 0; i < 12; i++) {
      const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
      const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
      const label = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      const shortLabel = d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      list.push({ value, label, shortLabel });
    }
    return list;
  }, []);

  const selectedMonthLabel = useMemo(() => {
    const found = monthOptions.find((m) => m.value === travelMonth);
    return found ? found.label : 'Flexible month';
  }, [monthOptions, travelMonth]);

  // Close custom month dropdown on outside click or Escape
  useEffect(() => {
    if (!monthMenuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (monthDropdownRef.current && !monthDropdownRef.current.contains(e.target as Node)) {
        setMonthMenuOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMonthMenuOpen(false);
    };
    document.addEventListener('mousedown', handleOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [monthMenuOpen]);

  // Subtle parallax capped within ±20px max for editorial restraint
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const yArch = useTransform(scrollYProgress, [0, 1], [0, 14]);
  const yTopLeft = useTransform(scrollYProgress, [0, 1], [0, -18]);
  const yBottomRight = useTransform(scrollYProgress, [0, 1], [0, 18]);

  const expertHref = buildWhatsAppLink({ type: 'general' });

  const handleQuickWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const url = buildWhatsAppLink({
      type: 'quick-bar',
      destination: destination || 'Open to recommendations',
      dates: travelMonth ? selectedMonthLabel : 'Flexible dates',
      travelers,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="hero-section"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-[#F6F1E7] pt-[74px] text-[#14301F]"
    >
      {/* Subtle radial depth wash & paper grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse at 72% 42%, rgba(176, 141, 87, 0.09), transparent 58%), radial-gradient(ellipse at 18% 72%, rgba(20, 48, 31, 0.04), transparent 55%)',
        }}
      />
      <div
        aria-hidden="true"
        className="grain-overlay pointer-events-none absolute inset-0 z-0 opacity-65"
      />

      {/* Slim 36px Deep Forest-Green Trust Ticker Bar with Edge Fade Mask & Pause on Hover */}
      <div className="relative z-20 flex h-9 w-full items-center bg-[#14301F] text-[#F6F1E7]">
        <div
          className="marquee-pause mx-auto flex h-full w-full max-w-[1280px] items-center overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
          }}
        >
          <div className="animate-marquee-left flex w-max items-center gap-10 whitespace-nowrap px-4">
            {[...TRUST_TICKER, ...TRUST_TICKER, ...TRUST_TICKER, ...TRUST_TICKER].map(
              (item, idx) => (
                <span
                  key={`${item}-${idx}`}
                  className="font-mono-label flex shrink-0 items-center gap-4 whitespace-nowrap text-[11px] uppercase tracking-[0.18em] text-[#F6F1E7]/95"
                >
                  <span>{item}</span>
                  <span className="h-1 w-1 shrink-0 rounded-full bg-[#B08D57]" aria-hidden="true" />
                </span>
              )
            )}
          </div>
        </div>
      </div>

      {/* Main 1280px Hero Content Container — Consistent 24-48px Padding & 12-Col Grid */}
      <div className="relative z-30 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-center px-6 py-6 md:px-12 lg:py-6">
        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left 6 Columns: Typographic Lockup, High-Contrast Sans Copy & Differentiated CTAs */}
          <div className="order-2 flex flex-col items-start gap-6 lg:order-1 lg:col-span-6">
            <span className="font-mono-label inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#7D6030]">
              <span className="h-[1px] w-7 bg-[#B08D57]" aria-hidden="true" />
              <span>Issue IV · Private Collection</span>
            </span>

            <h1 className="font-display [text-wrap:balance] text-[clamp(2.75rem,6vw,5.5rem)] font-light leading-[1.06] tracking-[-0.02em] text-[#14301F]">
              <span className="block">Voyages crafted</span>
              <span className="block">
                in <em className="italic text-[#9A7842]">quiet wonder.</em>
              </span>
            </h1>

            <p className="font-sans max-w-[46ch] text-base leading-[1.65] text-[#4a5148] sm:text-[17px]">
              Architectural alpine refuges, sun-warmed Mediterranean villas, and private island passages—composed calmly around your pace.
            </p>

            {/* Primary & Secondary CTAs cleanly differentiated from Nav & Search Bar */}
            <div className="flex flex-wrap items-center gap-8 pt-2">
              <a
                href={expertHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="WhatsApp"
                className="group inline-flex items-center gap-3 rounded-full bg-[#14301F] px-7 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F1E7] shadow-lg shadow-[#14301F]/15 transition-all duration-300 hover:bg-[#0D2115] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F1E7]"
              >
                <MessageCircle className="h-4 w-4 text-[#D6B67E]" aria-hidden="true" />
                <span>Plan with an expert</span>
                <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
                  <ArrowUpRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-4 group-hover:translate-x-4"
                    aria-hidden="true"
                  />
                  <ArrowUpRight
                    className="absolute h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0"
                    aria-hidden="true"
                  />
                </span>
              </a>

              <Link
                href="/destinations"
                className="hover-underline group inline-flex min-h-[44px] items-center gap-2 rounded-sm py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#14301F] transition-colors hover:text-[#7D6030] active:opacity-80 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F6F1E7]"
              >
                <span>Explore territories</span>
                <ArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          {/* Right 6 Columns: Cohesive Layered Arch Composition (Mobile renders arch only) */}
          <div className="order-1 relative mx-auto flex h-[380px] w-full max-w-[360px] items-center justify-center md:h-[460px] md:max-w-[540px] lg:order-2 lg:col-span-6 lg:h-[476px] lg:max-w-none">
            {/* Supporting Card 1 — Santorini (overlapping upper-left cleanly on md+) */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: EASE_EDITORIAL }}
              style={reduced ? undefined : { y: yTopLeft }}
              className="pointer-events-none absolute left-0 top-5 z-20 hidden h-[176px] w-[140px] overflow-hidden rounded-[20px] border-[6px] border-[#F6F1E7] bg-[#14301F] shadow-[0_18px_40px_rgba(20,40,30,0.16)] md:block lg:left-2 lg:h-[188px] lg:w-[148px]"
            >
              <Image
                src="/images/travel/santorini.jpg"
                alt="Sunlit Cycladic windmill overlooking the Aegean caldera at dusk"
                width={296}
                height={376}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* Supporting Card 2 — Sahara Dunes (elevated well clear of frosted pill caption & arch base corner) */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: EASE_EDITORIAL }}
              style={reduced ? undefined : { y: yBottomRight }}
              className="pointer-events-none absolute bottom-24 right-0 z-20 hidden h-[134px] w-[162px] overflow-hidden rounded-[20px] border-[6px] border-[#F6F1E7] bg-[#14301F] shadow-[0_18px_40px_rgba(20,40,30,0.16)] md:block lg:right-0 lg:h-[144px] lg:w-[174px]"
            >
              <Image
                src="/images/travel/morocco.jpg"
                alt="Golden Sahara desert dunes curving toward a palm oasis"
                width={348}
                height={288}
                loading="eager"
                className="h-full w-full object-cover"
              />
            </motion.div>

            {/* Main Arch Composition Wrapper with Deliberate 14px Offset Gold Outline */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0, ease: EASE_EDITORIAL }}
              style={reduced ? undefined : { y: yArch }}
              className="relative z-10 h-[356px] w-[264px] sm:h-[416px] sm:w-[304px] lg:h-[448px] lg:w-[330px]"
            >
              {/* Deliberate 14px offset 1px antique gold outline at 40% opacity */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-[14px] rounded-b-none rounded-t-[999px] border border-[#B08D57]/40"
              />

              {/* Arch-Shaped Image & Looping Video */}
              <div className="relative h-full w-full overflow-hidden rounded-b-none rounded-t-[999px] bg-[#14301F] shadow-[0_24px_60px_rgba(20,40,30,0.18)]">
                <Image
                  src={HERO_MEDIA.posterUrl}
                  alt="Snow-draped Swiss Alps mountain peaks rising through morning clouds"
                  width={660}
                  height={896}
                  priority
                  className="h-full w-full object-cover"
                />
                <video
                  autoPlay={!reduced}
                  loop
                  muted
                  playsInline
                  poster={HERO_MEDIA.posterUrl}
                  aria-hidden="true"
                  className="absolute inset-0 z-10 h-full w-full object-cover"
                >
                  <source src={HERO_MEDIA.videoUrl} type="video/mp4" />
                </video>

                {/* Soft Inner Bottom Gradient Overlay for Frosted Pill Caption Legibility */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#0D2115]/75 via-[#0D2115]/15 to-transparent"
                />

                {/* 12px Frosted-Glass Coordinate Pill */}
                <div className="absolute bottom-4 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#F6F1E7]/30 bg-[#0D2115]/60 px-3.5 py-1.5 backdrop-blur-md shadow-md">
                  <span className="font-mono-label block text-[12px] uppercase tracking-[0.14em] text-[#F6F1E7] sm:tracking-[0.18em]">
                    46.02° N · Valais &amp; Horizons
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue (Well Clear Above the Bar) + Anchored Overlapping Enquiry Bar */}
      <div className="relative z-40 mx-auto w-full max-w-[1280px] px-6 md:px-12">
        {/* Scroll to Discover with Animated Vertical Line Indicator */}
        <div
          aria-hidden="true"
          className="mb-4 hidden flex-col items-center justify-center gap-2 lg:flex"
        >
          <span className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#4a5148]">
            Scroll to discover
          </span>
          <div className="relative h-6 w-[1px] overflow-hidden bg-[#14301F]/15">
            {reduced ? (
              <span className="block h-full w-full bg-[#B08D57]" />
            ) : (
              <motion.span
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="block h-1/2 w-full bg-[#B08D57]"
              />
            )}
          </div>
        </div>

        {/* Equal-Width Segmented Enquiry Bar Overlapping Cleanly into Next Section */}
        <form
          onSubmit={handleQuickWhatsApp}
          aria-label="Quick trip availability check"
          className="-mb-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#14301F]/15 bg-[#FBF8F2] p-5 shadow-[0_20px_60px_rgba(20,40,30,0.12)] sm:p-6 md:-mb-10 md:grid-cols-2 md:gap-5 lg:-mb-12 lg:grid-cols-4 lg:items-center lg:gap-0 lg:divide-x lg:divide-[#14301F]/12"
        >
          {/* Segment 1: Destination Select */}
          <label className="flex min-w-0 items-center gap-3 lg:pr-5">
            <MapPin className="h-4 w-4 shrink-0 text-[#9A7842]" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <span className="font-mono-label block text-[11px] uppercase tracking-[0.18em] text-[#4a5148]">
                Destination
              </span>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                aria-label="Choose destination"
                className="font-sans mt-1 w-full cursor-pointer truncate rounded-md bg-transparent py-0.5 text-sm font-medium text-[#14301F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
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

          {/* Segment 2: Bespoke Custom 12-Month Picker Dropdown */}
          <div
            ref={monthDropdownRef}
            className="relative flex min-w-0 items-center gap-3 border-t border-[#14301F]/10 pt-4 md:border-t-0 md:pt-0 lg:px-5"
          >
            <Calendar className="h-4 w-4 shrink-0 text-[#9A7842]" aria-hidden="true" />
            <div className="min-w-0 flex-1">
              <span
                id="hero-month-label"
                className="font-mono-label block text-[11px] uppercase tracking-[0.18em] text-[#4a5148]"
              >
                Travel Month
              </span>
              <button
                type="button"
                aria-labelledby="hero-month-label"
                aria-haspopup="listbox"
                aria-expanded={monthMenuOpen}
                onClick={() => setMonthMenuOpen((open) => !open)}
                className="font-sans mt-1 flex w-full items-center justify-between gap-2 rounded-md py-0.5 text-left text-sm font-medium text-[#14301F] transition-colors hover:text-[#7D6030] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
              >
                <span className="truncate">{selectedMonthLabel}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-[#4a5148] transition-transform duration-200 ${
                    monthMenuOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {monthMenuOpen && (
              <ul
                role="listbox"
                aria-label="Select travel month"
                className="absolute bottom-full left-0 z-50 mb-3 max-h-64 w-full min-w-[230px] overflow-y-auto rounded-2xl border border-[#14301F]/15 bg-[#FBF8F2] p-1.5 shadow-[0_20px_50px_rgba(20,40,30,0.16)]"
              >
                <li role="option" aria-selected={travelMonth === ''}>
                  <button
                    type="button"
                    onClick={() => {
                      setTravelMonth('');
                      setMonthMenuOpen(false);
                    }}
                    className={`font-sans flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                      travelMonth === ''
                        ? 'bg-[#14301F] font-medium text-[#F6F1E7]'
                        : 'text-[#14301F] hover:bg-[#EDE4D3]'
                    }`}
                  >
                    <span>Flexible month</span>
                    {travelMonth === '' && <Check className="h-3.5 w-3.5 text-[#D6B67E]" />}
                  </button>
                </li>
                {monthOptions.map((opt) => {
                  const selected = travelMonth === opt.value;
                  return (
                    <li key={opt.value} role="option" aria-selected={selected}>
                      <button
                        type="button"
                        onClick={() => {
                          setTravelMonth(opt.value);
                          setMonthMenuOpen(false);
                        }}
                        className={`font-sans flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                          selected
                            ? 'bg-[#14301F] font-medium text-[#F6F1E7]'
                            : 'text-[#14301F] hover:bg-[#EDE4D3]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {selected && <Check className="h-3.5 w-3.5 text-[#D6B67E]" />}
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {/* Segment 3: Proper 32px Circular Guests Stepper Aligned to Same Baseline */}
          <div className="flex min-w-0 items-center justify-between gap-3 border-t border-[#14301F]/10 pt-4 md:border-t lg:border-t-0 lg:px-5 lg:pt-0">
            <div className="flex min-w-0 items-center gap-3">
              <Users className="h-4 w-4 shrink-0 text-[#9A7842]" aria-hidden="true" />
              <div className="min-w-0">
                <span className="font-mono-label block text-[11px] uppercase tracking-[0.18em] text-[#4a5148]">
                  Guests
                </span>
                <span className="font-sans mt-1 block whitespace-nowrap py-0.5 text-sm font-medium text-[#14301F] tabular-nums">
                  {travelers} {travelers === 1 ? 'Guest' : 'Guests'}
                </span>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                aria-label="Decrease guests"
                disabled={travelers <= 1}
                onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#14301F]/25 text-[#14301F] transition-all hover:border-[#14301F] hover:bg-[#14301F] hover:text-[#F6F1E7] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#14301F]"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                aria-label="Increase guests"
                disabled={travelers >= 12}
                onClick={() => setTravelers((n) => Math.min(12, n + 1))}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-[#14301F]/25 text-[#14301F] transition-all hover:border-[#14301F] hover:bg-[#14301F] hover:text-[#F6F1E7] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[#14301F]"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Segment 4: Submit CTA */}
          <div className="border-t border-[#14301F]/10 pt-4 md:border-t lg:border-t-0 lg:pl-5 lg:pt-0">
            <button
              type="submit"
              data-cursor="WhatsApp"
              className="group flex min-h-[48px] w-full items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#14301F] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F1E7] transition-all duration-300 hover:bg-[#7A5D2E] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FBF8F2]"
            >
              <span>Check availability</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Clock,
  CloudSun,
  Coins,
  Languages,
  MapPin,
  MessageCircle,
  Star,
} from 'lucide-react';
import type { Destination, TravelPackage } from '@/types/travel';
import { FAQS } from '@/data/home';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { BlurImage } from '@/components/ui/BlurImage';
import { Accordion } from '@/components/ui/Accordion';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { JourneyCtaBand } from '@/components/ui/JourneyCtaBand';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { Lightbox } from '@/components/ui/Lightbox';
import { EASE_EDITORIAL } from '@/lib/motion';

const InteractiveMap = dynamic(
  () => import('@/components/ui/InteractiveMap').then((m) => m.InteractiveMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[400px] items-center justify-center rounded-2xl bg-[#EDE4D3] text-xs uppercase tracking-[0.2em] text-[#14301F]">
        Loading Map...
      </div>
    ),
  }
);

export function DestinationDetailClient({
  destination,
  relatedPackages,
}: {
  destination: Destination;
  relatedPackages: TravelPackage[];
}) {
  const heroRef = useRef<HTMLElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [dates, setDates] = useState('');
  const [travelers, setTravelers] = useState(2);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const yHero = useTransform(heroScroll, [0, 1], ['0%', '20%']);

  const { scrollYProgress: timelineScroll } = useScroll({
    target: timelineRef,
    offset: ['start 0.75', 'end 0.75'],
  });

  const gallerySlides = destination.gallery.map((src, i) => ({
    src,
    alt: `${destination.name} gallery ${i + 1}`,
    title: destination.name,
    subtitle: `${destination.country} · Frame 0${i + 1}`,
  }));

  const quickFacts = [
    { icon: Calendar, label: 'Best Season', value: destination.bestTime },
    { icon: Clock, label: 'Ideal Stay', value: destination.idealDuration },
    { icon: CloudSun, label: 'Climate', value: destination.climate },
    { icon: Coins, label: 'Currency', value: destination.currency },
    { icon: Languages, label: 'Language', value: destination.language },
  ];

  const waHref = buildWhatsAppLink({
    type: 'destination',
    destination: `${destination.name}, ${destination.country}`,
    dates: dates || undefined,
    travelers,
  });

  return (
    <div className="bg-[#F6F1E7] pb-20 text-[#14301F] md:pb-0">
      {/* Full-Bleed Parallax Hero */}
      <section
        ref={heroRef}
        className="relative flex min-h-[82svh] items-end overflow-hidden bg-[#14301F] pb-16 pt-32 text-[#F6F1E7]"
      >
        <motion.div
          style={reduced ? undefined : { y: yHero }}
          className="absolute inset-0 -bottom-16 z-0"
        >
          <BlurImage
            src={destination.heroImage}
            alt={`${destination.name}, ${destination.country}`}
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D2115] via-[#0D2115]/35 to-[#0D2115]/60" />
        </motion.div>

        <div className="relative z-30 mx-auto w-full max-w-7xl px-6 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="font-mono-label flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#F6F1E7]/75">
              <li>
                <Link href="/" className="hover:text-[#ECD19D]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#B08D57]">
                /
              </li>
              <li>
                <Link href="/destinations" className="hover:text-[#ECD19D]">
                  Destinations
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#B08D57]">
                /
              </li>
              <li aria-current="page" className="text-[#ECD19D]">
                {destination.name}
              </li>
            </ol>
          </nav>

          <Link
            href="/destinations"
            className="font-mono-label inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#F6F1E7]/25 bg-[#14301F]/65 px-4 py-1.5 text-[10px] uppercase tracking-[0.22em] text-[#F6F1E7] backdrop-blur-md hover:border-[#B08D57]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Destinations</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div className="flex flex-col gap-3">
              <div className="font-mono-label flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#B08D57]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                <span>
                  {destination.country} · {destination.region}
                </span>
              </div>
              <h1 className="font-display text-[clamp(3.2rem,8vw,6.4rem)] font-light leading-[1.05] tracking-[-0.025em]">
                {destination.name}
              </h1>
              <p className="max-w-2xl text-lg text-[#F6F1E7]/85">
                {destination.tagline}
              </p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#F6F1E7]/20 bg-[#14301F]/80 px-5 py-3.5 backdrop-blur-md">
              <Star className="h-5 w-5 fill-[#B08D57] text-[#B08D57]" />
              <div>
                <p className="font-display text-2xl font-medium leading-none">
                  {destination.rating}
                </p>
                <p className="font-mono-label mt-1 text-[10px] uppercase tracking-[0.18em] text-[#B08D57]">
                  {destination.reviewsCount} Verified Reviews
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Facts Hairline Strip */}
      <section className="border-b border-[#14301F]/14 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-7 sm:grid-cols-3 lg:grid-cols-5 lg:px-10">
          {quickFacts.map((fact) => {
            const Icon = fact.icon;
            return (
              <div key={fact.label} className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F6F1E7] text-[#B08D57]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#68706A]">
                    {fact.label}
                  </span>
                  <span className="mt-0.5 block text-sm font-medium text-[#14301F]">
                    {fact.value}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Main Split Content + Sticky WhatsApp Panel */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-16 lg:col-span-8">
            <div>
              <span className="font-mono-label text-[10px] uppercase tracking-[0.26em] text-[#B08D57]">
                Editorial Dispatch
              </span>
              <h2 className="font-display mt-3 text-4xl font-light leading-[1.1] text-[#14301F] sm:text-5xl">
                The essence of <em className="italic text-[#B08D57]">{destination.name}.</em>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#68706A] sm:text-lg">
                {destination.description}
              </p>
            </div>

            {/* Gallery with Lightbox */}
            <div>
              <h3 className="font-display text-3xl font-light text-[#14301F]">
                Visual Archive
              </h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-3">
                {destination.gallery.map((img, i) => (
                  <button
                    key={`${img}-${i}`}
                    type="button"
                    data-cursor="View"
                    onClick={() => setLightboxIdx(i)}
                    className={`group relative overflow-hidden rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                      i === 0 ? 'h-72 sm:col-span-2 sm:h-80' : 'h-72 sm:h-80'
                    }`}
                  >
                    <BlurImage
                      src={img}
                      alt={`${destination.name} view ${i + 1}`}
                      fill
                      sizes="(max-width: 768px) 92vw, 40vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-106"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Highlights */}
            <div>
              <span className="font-mono-label text-[10px] uppercase tracking-[0.26em] text-[#B08D57]">
                Signature Access
              </span>
              <h3 className="font-display mt-2 text-4xl font-light text-[#14301F]">
                Curated Highlights
              </h3>
              <div className="mt-8 grid gap-5 sm:grid-cols-3">
                {destination.highlights.map((hl, idx) => (
                  <motion.div
                    key={hl.title}
                    initial={reduced ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.65,
                      delay: idx * 0.08,
                      ease: EASE_EDITORIAL,
                    }}
                    className="rounded-2xl border border-[#14301F]/14 bg-white p-6"
                  >
                    <span className="font-mono-label inline-block rounded-full bg-[#F6F1E7] px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#B08D57]">
                      {hl.metric}
                    </span>
                    <h4 className="font-display mt-4 text-2xl font-normal text-[#14301F]">
                      {hl.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#68706A]">
                      {hl.detail}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Interactive Map */}
            <div>
              <span className="font-mono-label text-[10px] uppercase tracking-[0.26em] text-[#B08D57]">
                Territory Coordinates
              </span>
              <h3 className="font-display mt-2 text-4xl font-light text-[#14301F]">
                Points of Interest
              </h3>
              <div className="mt-6">
                <InteractiveMap
                  center={destination.coordinates}
                  zoom={8}
                  markers={destination.pointsOfInterest}
                />
              </div>
            </div>

            {/* Scroll-Drawn Day-by-Day Itinerary Timeline */}
            <div ref={timelineRef}>
              <span className="font-mono-label text-[10px] uppercase tracking-[0.26em] text-[#B08D57]">
                Sample Blueprint
              </span>
              <h3 className="font-display mt-2 text-4xl font-light text-[#14301F]">
                Day-by-Day Rhythm
              </h3>

              <div className="relative mt-10 pl-8 sm:pl-12">
                <div
                  aria-hidden="true"
                  className="absolute bottom-2 left-3 top-2 w-[1px] bg-[#14301F]/15 sm:left-4"
                />
                <motion.div
                  aria-hidden="true"
                  style={reduced ? undefined : { scaleY: timelineScroll }}
                  className="absolute bottom-2 left-3 top-2 w-[2px] origin-top bg-[#B08D57] sm:left-4"
                />

                <div className="space-y-8">
                  {destination.itinerary.map((day) => (
                    <motion.div
                      key={day.day}
                      initial={reduced ? false : { opacity: 0, x: -16 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.35 }}
                      transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                      className="relative rounded-2xl border border-[#14301F]/14 bg-white p-6"
                    >
                      <span className="font-mono-label absolute -left-[34px] top-6 flex h-7 w-7 items-center justify-center rounded-full bg-[#14301F] text-[10px] font-bold text-[#F6F1E7] ring-4 ring-[#F6F1E7] sm:-left-[44px]">
                        {day.day}
                      </span>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
                          Day 0{day.day} · {day.subtitle}
                        </span>
                        <span className="font-mono-label rounded-full bg-[#F6F1E7] px-3 py-1 text-[10px] text-[#14301F]">
                          {day.highlight}
                        </span>
                      </div>
                      <h4 className="font-display mt-2 text-2xl font-normal text-[#14301F]">
                        {day.title}
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-[#68706A]">
                        {day.description}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Enquire on WhatsApp Panel */}
          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl bg-[#14301F] p-8 text-[#F6F1E7] shadow-xl shadow-[#14301F]/20">
              <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#B08D57]">
                WhatsApp Concierge
              </span>
              <h3 className="font-display mt-3 text-3xl font-light leading-[1.12]">
                Design your {destination.name} journey.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F6F1E7]/75">
                Pick optional dates and party size below—WhatsApp opens prefilled with your {destination.name} brief.
              </p>

              <div className="mt-6 space-y-4">
                <label className="block">
                  <span className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#B08D57]">
                    Preferred Month / Dates
                  </span>
                  <input
                    type="text"
                    value={dates}
                    onChange={(e) => setDates(e.target.value)}
                    placeholder="e.g. October 2027"
                    className="mt-1.5 w-full rounded-xl border border-[#F6F1E7]/20 bg-[#0D2115]/60 px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#B08D57] focus:outline-none"
                  />
                </label>

                <div className="flex items-center justify-between rounded-xl border border-[#F6F1E7]/20 bg-[#0D2115]/60 px-4 py-2.5">
                  <span className="text-sm">
                    {travelers} {travelers === 1 ? 'Traveler' : 'Travelers'}
                  </span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      aria-label="Decrease travelers"
                      onClick={() => setTravelers((n) => Math.max(1, n - 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 hover:bg-white/15"
                    >
                      -
                    </button>
                    <button
                      type="button"
                      aria-label="Increase travelers"
                      onClick={() => setTravelers((n) => Math.min(12, n + 1))}
                      className="flex h-7 w-7 items-center justify-center rounded-full border border-white/20 hover:bg-white/15"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <WhatsAppButton
                  context={{
                    type: 'destination',
                    destination: `${destination.name}, ${destination.country}`,
                    dates: dates || undefined,
                    travelers,
                  }}
                  label="Enquire on WhatsApp"
                  variant="brass"
                  size="lg"
                  className="w-full"
                />
              </div>

              <div className="mt-5 border-t border-[#F6F1E7]/15 pt-4 text-center">
                <Link
                  href={`/packages?destination=${destination.slug}`}
                  className="text-xs font-medium text-[#B08D57] hover:underline"
                >
                  Browse {destination.name} Packages →
                </Link>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Packages */}
        {relatedPackages.length > 0 && (
          <div className="mt-24 border-t border-[#14301F]/14 pt-16">
            <SectionHeader
              eyebrow="Paired Itineraries"
              title="Related Curated Journeys."
              italicWord="Curated"
              actionLabel="View All Packages"
              actionHref="/packages"
            />
            <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {relatedPackages.map((pkg) => (
                <Link
                  key={pkg.id}
                  href={`/packages/${pkg.slug}`}
                  className="group overflow-hidden rounded-2xl border border-[#14301F]/14 bg-white p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="relative h-56 overflow-hidden rounded-xl">
                    <BlurImage
                      src={pkg.heroImage}
                      alt={pkg.title}
                      fill
                      sizes="360px"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
                      {pkg.durationLabel}
                    </span>
                    <h4 className="font-display mt-1.5 text-2xl font-normal text-[#14301F] group-hover:text-[#967440]">
                      {pkg.title}
                    </h4>
                    <p className="mt-2 font-display text-xl font-medium text-[#14301F]">
                      From ${pkg.price.toLocaleString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Territory FAQ Accordion */}
        <div className="mt-24 border-t border-[#14301F]/14 pt-16">
          <SectionHeader
            eyebrow="Practical Clarity"
            title={`Planning notes for ${destination.name}.`}
            italicWord={destination.name}
          />
          <div className="mt-10 max-w-4xl">
            <Accordion
              theme="dark"
              items={FAQS.slice(0, 4).map((f) => ({
                id: f.id,
                tag: f.category,
                title: f.question,
                content: f.answer,
              }))}
            />
          </div>
        </div>
      </section>

      <JourneyCtaBand
        titleBefore={`Design your ${destination.name} voyage with `}
        titleItalic="us."
      />

      {/* Mobile Sticky Bottom WhatsApp Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-[45] border-t border-[#F6F1E7]/15 bg-[#14301F]/95 px-4 py-3 backdrop-blur-md md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-lg font-medium text-[#F6F1E7]">
              {destination.name}
            </p>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#B08D57]">
              {destination.idealDuration}
            </p>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#B08D57] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F1E7]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      <Lightbox
        slides={gallerySlides}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}

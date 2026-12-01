'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Compass, MapPin, Search, Sparkles, Star, X } from 'lucide-react';
import { DESTINATIONS } from '@/data/destinations';
import { PACKAGES } from '@/data/packages';
import { BlurImage } from '@/components/ui/BlurImage';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { JourneyCtaBand } from '@/components/ui/JourneyCtaBand';
import { EASE_EDITORIAL } from '@/lib/motion';

const FILTER_CHIPS = [
  'All',
  'India',
  'Asia',
  'Europe',
  'Africa',
  'Americas',
  'Mountains',
  'Beach',
  'Heritage & Culture',
  'Wellness',
] as const;

type FilterChip = (typeof FILTER_CHIPS)[number];

export function DestinationsClient() {
  const reduced = Boolean(useReducedMotion());
  const [search, setSearch] = useState('');
  const [activeChip, setActiveChip] = useState<FilterChip>('All');

  const destinationMeta = useMemo(() => {
    return new Map(
      DESTINATIONS.map((dest) => {
        const matchingPkgs = PACKAGES.filter((p) => p.destinationSlug === dest.slug);
        const minPrice =
          matchingPkgs.length > 0
            ? Math.min(...matchingPkgs.map((p) => p.price))
            : 3200;
        const toursCount = Math.max(1, matchingPkgs.length);
        return [dest.slug, { minPrice, toursCount }];
      })
    );
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      if (activeChip === 'India' && d.country !== 'India') return false;
      if (activeChip === 'Asia' && d.region !== 'Asia') return false;
      if (activeChip === 'Europe' && d.region !== 'Europe') return false;
      if (activeChip === 'Africa' && d.region !== 'Africa') return false;
      if (activeChip === 'Americas' && d.region !== 'Americas') return false;
      if (
        activeChip === 'Mountains' &&
        !['swiss-alps', 'patagonia', 'ladakh'].includes(d.slug)
      ) {
        return false;
      }
      if (
        activeChip === 'Beach' &&
        !['maldives', 'bali', 'santorini', 'thailand'].includes(d.slug) &&
        d.type !== 'Island Holiday'
      ) {
        return false;
      }
      if (activeChip === 'Heritage & Culture' && d.type !== 'Cultural Journey') {
        return false;
      }
      if (activeChip === 'Wellness' && d.type !== 'Wellness Retreat') {
        return false;
      }

      if (
        q &&
        !d.name.toLowerCase().includes(q) &&
        !d.country.toLowerCase().includes(q) &&
        !d.tagline.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [search, activeChip]);

  const editorPickSlug = filtered.find((d) => d.featured)?.slug ?? null;

  return (
    <div className="bg-[#F6F1E7] text-[#14301F]">
      <PageHero
        eyebrow={`Global Archive · ${DESTINATIONS.length} Sanctuaries`}
        title="Horizons crafted in stillness."
        italicWord="stillness."
        subtitle="Filter by continent, landscape, or search any territory to explore our personally scouted sanctuaries around the world."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Destinations' }]}
        image={{
          src: '/images/travel/swiss-alps2.jpg',
          alt: 'Alpine snow-draped peaks glowing softly at sunrise',
        }}
      />

      {/* Filter Bar & Editorial Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-10 lg:py-28">
        <SectionHeader
          eyebrow="Selected Territories"
          title="Places defined by architecture and light."
          italicWord="architecture"
          description="Every destination includes private aviation routing, vetted regional estates, and flexible seasonal windows."
          actionLabel="View All Packages"
          actionHref="/packages"
        />

        {/* Filter Bar */}
        <div className="mt-10 rounded-2xl border border-[#14301F]/14 bg-white p-5 shadow-sm sm:p-7">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="relative w-full lg:max-w-sm">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68706A]"
                aria-hidden="true"
              />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Ladakh, Morocco, Kerala..."
                aria-label="Search destinations"
                className="min-h-[44px] w-full rounded-full border border-[#14301F]/15 bg-[#F6F1E7]/60 py-2.5 pl-11 pr-4 font-sans text-sm text-[#14301F] placeholder:text-[#68706A] focus:border-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
              />
            </div>

            <div className="font-mono-label flex items-center gap-3 text-[11px] uppercase tracking-[0.18em] text-[#68706A]">
              <span>
                Showing <strong className="text-[#14301F]">{filtered.length}</strong> of{' '}
                {DESTINATIONS.length}
              </span>
              {(activeChip !== 'All' || search.trim().length > 0) && (
                <button
                  type="button"
                  onClick={() => {
                    setActiveChip('All');
                    setSearch('');
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-full border border-[#14301F]/15 px-3 py-1 text-[10px] font-semibold text-[#14301F] transition-colors hover:border-[#B08D57] hover:text-[#B08D57]"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              )}
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Filter destinations"
            className="mt-5 flex flex-wrap gap-2 border-t border-[#14301F]/10 pt-5"
          >
            {FILTER_CHIPS.map((chip) => {
              const isSelected = activeChip === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveChip(chip)}
                  className={`relative min-h-[44px] rounded-full px-4 py-2 font-sans text-xs font-medium tracking-wide transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                    isSelected
                      ? 'text-[#F6F1E7]'
                      : 'border border-[#14301F]/15 bg-[#F6F1E7]/50 text-[#14301F] hover:border-[#B08D57]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="dest-chip-pill"
                      transition={{ duration: 0.3, ease: EASE_EDITORIAL }}
                      className="absolute inset-0 rounded-full bg-[#14301F]"
                    />
                  )}
                  <span className="relative z-10">{chip}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column Desktop Grid with Featured Editor's Pick Spanning 2 Columns */}
        <motion.div
          layout={!reduced}
          className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((dest, idx) => {
              const isEditorsPick = editorPickSlug === dest.slug && filtered.length > 1;
              const stats = destinationMeta.get(dest.slug) ?? { minPrice: 3200, toursCount: 1 };

              return (
                <motion.article
                  key={dest.id}
                  layout={!reduced}
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: EASE_EDITORIAL,
                  }}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-[#14301F]/14 bg-white p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B08D57]/45 hover:shadow-xl hover:shadow-[#14301F]/10 ${
                    isEditorsPick ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className={`relative block w-full overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                      isEditorsPick ? 'h-72 sm:h-[340px]' : 'h-72'
                    }`}
                  >
                    <BlurImage
                      src={dest.heroImage}
                      alt={`${dest.name}, ${dest.country}`}
                      fill
                      sizes={
                        isEditorsPick
                          ? '(max-width: 1024px) 95vw, 64vw'
                          : '(max-width: 768px) 95vw, 32vw'
                      }
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#0D2115]/60 via-transparent to-transparent"
                    />

                    {/* Top Tags */}
                    <div className="absolute left-3.5 top-3.5 flex flex-wrap items-center gap-2">
                      {isEditorsPick && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#B08D57] px-3 py-1 font-mono-label text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FFFFFF]">
                          <Sparkles className="h-3 w-3" aria-hidden="true" />
                          Editor&apos;s Pick
                        </span>
                      )}
                      <span className="rounded-full bg-[#F6F1E7]/95 px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#14301F]">
                        {dest.country} · {dest.region}
                      </span>
                    </div>

                    <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-[#14301F]/90 px-3 py-1 text-xs font-medium text-[#F6F1E7] backdrop-blur-sm">
                      <Star className="h-3.5 w-3.5 fill-[#B08D57] text-[#B08D57]" aria-hidden="true" />
                      <span>{dest.rating}</span>
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-label inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{dest.type}</span>
                        </span>
                        <span className="font-mono-label text-[10px] uppercase tracking-[0.18em] text-[#68706A]">
                          {dest.bestTime}
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-start justify-between gap-3">
                        <Link
                          href={`/destinations/${dest.slug}`}
                          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                        >
                          <h2 className="font-display text-3xl font-normal leading-[1.08] text-[#14301F] transition-colors group-hover:text-[#967440] sm:text-[34px]">
                            {dest.name}
                          </h2>
                        </Link>
                        <Link
                          href={`/destinations/${dest.slug}`}
                          aria-label={`Explore ${dest.name}`}
                          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#14301F]/18 bg-[#F6F1E7]/60 text-[#14301F] transition-all duration-300 group-hover:border-[#14301F] group-hover:bg-[#14301F] group-hover:text-[#F6F1E7] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                        >
                          <ArrowUpRight
                            className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>

                      <p className="mt-2.5 line-clamp-2 font-sans text-sm leading-[1.6] text-[#68706A]">
                        {dest.tagline}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#14301F]/12 pt-4">
                      <div>
                        <span className="font-mono-label block text-[9px] uppercase tracking-[0.18em] text-[#68706A]">
                          From Price
                        </span>
                        <span className="font-display text-xl font-medium text-[#14301F]">
                          ${stats.minPrice.toLocaleString()}
                        </span>
                      </div>
                      <Link
                        href={`/packages?destination=${dest.slug}`}
                        className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full bg-[#EDE4D3] px-3.5 py-1.5 font-mono-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#14301F] transition-colors hover:bg-[#B08D57] hover:text-white"
                      >
                        <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>
                          {stats.toursCount} {stats.toursCount === 1 ? 'Tour' : 'Tours'}
                        </span>
                      </Link>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {filtered.length === 0 && (
          <div className="mt-12 rounded-2xl border border-[#14301F]/14 bg-white p-12 text-center">
            <p className="font-display text-3xl font-light text-[#14301F]">
              No sanctuaries match your filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveChip('All');
                setSearch('');
              }}
              className="mt-6 min-h-[44px] rounded-full bg-[#14301F] px-7 py-3 font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F6F1E7] transition-colors hover:bg-[#B08D57]"
            >
              Show All Destinations
            </button>
          </div>
        )}
      </section>

      <JourneyCtaBand
        titleBefore="Chart a bespoke route to any "
        titleItalic="horizon."
      />
    </div>
  );
}

'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Clock,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { PACKAGES } from '@/data/packages';
import { DESTINATIONS } from '@/data/destinations';
import type { TravelType } from '@/types/travel';
import { BlurImage } from '@/components/ui/BlurImage';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { JourneyCtaBand } from '@/components/ui/JourneyCtaBand';
import { EASE_EDITORIAL } from '@/lib/motion';

const TYPES: ('All' | TravelType)[] = [
  'All',
  'Honeymoon',
  'Adventure',
  'Wellness Retreat',
  'Cultural Journey',
  'Island Holiday',
  'Safari',
];

type DurationFilter = 'all' | 'short' | 'extended';
type SortOption = 'popular' | 'price-asc' | 'price-desc' | 'duration-asc' | 'duration-desc';

export function PackagesClient() {
  const reduced = Boolean(useReducedMotion());
  const searchParams = useSearchParams();
  const initialType = searchParams.get('type') as TravelType | null;
  const initialDest = searchParams.get('destination') || '';

  const [selectedType, setSelectedType] = useState<'All' | TravelType>(
    initialType && TYPES.includes(initialType) ? initialType : 'All'
  );
  const [duration, setDuration] = useState<DurationFilter>('all');
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [destFilter, setDestFilter] = useState(initialDest);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);

  const activeFilterCount =
    Number(selectedType !== 'All') +
    Number(duration !== 'all') +
    Number(maxPrice < 10000) +
    Number(Boolean(destFilter));

  const filtered = useMemo(() => {
    let list = PACKAGES.filter((pkg) => {
      if (selectedType !== 'All' && pkg.type !== selectedType) return false;
      if (destFilter && pkg.destinationSlug !== destFilter) return false;
      if (pkg.price > maxPrice) return false;
      if (duration === 'short' && pkg.durationDays > 7) return false;
      if (duration === 'extended' && pkg.durationDays < 8) return false;
      return true;
    });

    if (sortBy === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    } else if (sortBy === 'duration-asc') {
      list = [...list].sort((a, b) => a.durationDays - b.durationDays);
    } else if (sortBy === 'duration-desc') {
      list = [...list].sort((a, b) => b.durationDays - a.durationDays);
    } else {
      list = [...list].sort(
        (a, b) => Number(b.featured) - Number(a.featured) || b.reviewsCount - a.reviewsCount
      );
    }

    return list;
  }, [selectedType, duration, maxPrice, sortBy, destFilter]);

  const clearFilters = () => {
    setSelectedType('All');
    setDuration('all');
    setMaxPrice(10000);
    setSortBy('popular');
    setDestFilter('');
  };

  const renderFilterControls = () => (
    <div className="space-y-6">
      <div>
        <label
          htmlFor="pkg-sort"
          className="font-mono-label block text-[10px] uppercase tracking-[0.2em] text-[#B08D57]"
        >
          Sort By
        </label>
        <select
          id="pkg-sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as SortOption)}
          className="mt-2 min-h-[44px] w-full rounded-xl border border-[#14301F]/18 bg-[#F6F1E7]/50 px-3.5 py-2 font-sans text-sm text-[#14301F] focus:border-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
        >
          <option value="popular">Popular First</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
          <option value="duration-asc">Duration: Shortest</option>
          <option value="duration-desc">Duration: Longest</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="pkg-dest"
          className="font-mono-label block text-[10px] uppercase tracking-[0.2em] text-[#B08D57]"
        >
          Destination
        </label>
        <select
          id="pkg-dest"
          value={destFilter}
          onChange={(e) => setDestFilter(e.target.value)}
          className="mt-2 min-h-[44px] w-full rounded-xl border border-[#14301F]/18 bg-[#F6F1E7]/50 px-3.5 py-2 font-sans text-sm text-[#14301F] focus:border-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
        >
          <option value="">All Destinations</option>
          {DESTINATIONS.map((d) => (
            <option key={d.slug} value={d.slug}>
              {d.name} ({d.country})
            </option>
          ))}
        </select>
      </div>

      <div>
        <span className="font-mono-label block text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
          Duration
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {(
            [
              { id: 'all', label: 'Any Length' },
              { id: 'short', label: '4–7 Days' },
              { id: 'extended', label: '8+ Days' },
            ] as const
          ).map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setDuration(opt.id)}
              className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                duration === opt.id
                  ? 'bg-[#14301F] text-[#F6F1E7]'
                  : 'border border-[#14301F]/15 bg-[#F6F1E7]/50 text-[#14301F] hover:border-[#B08D57]'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="pkg-budget"
          className="font-mono-label flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#B08D57]"
        >
          <span>Max Budget</span>
          <span className="font-semibold text-[#14301F]">
            Up to ${maxPrice.toLocaleString()}
          </span>
        </label>
        <input
          id="pkg-budget"
          type="range"
          min={3000}
          max={10000}
          step={500}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="mt-3 h-2 w-full cursor-pointer accent-[#B08D57]"
        />
        <div className="font-mono-label mt-1.5 flex justify-between text-[10px] text-[#68706A]">
          <span>$3,000</span>
          <span>$10,000</span>
        </div>
      </div>

      <div>
        <span className="font-mono-label block text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
          Travel Style
        </span>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {TYPES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setSelectedType(item)}
              className={`min-h-[40px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                selectedType === item
                  ? 'bg-[#14301F] text-[#F6F1E7]'
                  : 'border border-[#14301F]/15 bg-[#F6F1E7]/50 text-[#14301F] hover:border-[#B08D57]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={clearFilters}
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-[#14301F]/20 px-4 py-2 font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#14301F] transition-colors hover:border-[#B08D57] hover:text-[#B08D57]"
        >
          <X className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset All Filters</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-[#F6F1E7] text-[#14301F]">
      <PageHero
        eyebrow={`Curated Blueprints · ${PACKAGES.length} Journeys`}
        title="Signature voyages ready to make yours."
        italicWord="yours."
        subtitle="Filter by duration, budget, destination, or journey mood—each itinerary adapts privately around your dates."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Packages' }]}
        image={{
          src: '/images/travel/patagonia.jpg',
          alt: 'Patagonia glacial valley bathed in golden afternoon light',
        }}
      />

      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-10 lg:py-28">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeader
            eyebrow="Route Archive"
            title="Hand-tuned multi-day blueprints."
            italicWord="multi-day"
            className="w-full"
          />
        </div>

        {/* Mobile Filter Bottom-Sheet Trigger */}
        <div className="mt-8 flex items-center justify-between gap-4 lg:hidden">
          <p className="font-mono-label text-xs uppercase tracking-[0.18em] text-[#68706A]">
            Showing <strong className="text-[#14301F]">{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'journey' : 'journeys'}
          </p>
          <button
            type="button"
            onClick={() => setMobileSheetOpen(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#14301F]/25 bg-white px-5 py-2.5 font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#14301F] shadow-sm"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
            <span>Filter &amp; Sort</span>
            {activeFilterCount > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#B08D57] text-[10px] text-white">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          {/* Desktop Sticky Sidebar */}
          <aside className="hidden lg:col-span-3 lg:block">
            <div className="sticky top-28 rounded-2xl border border-[#14301F]/14 bg-white p-6 shadow-sm">
              <div className="mb-5 flex items-center justify-between border-b border-[#14301F]/12 pb-4">
                <span className="font-mono-label flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#14301F]">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
                  <span>Refine Search</span>
                </span>
                <span className="font-mono-label text-[10px] text-[#68706A]">
                  {filtered.length} found
                </span>
              </div>
              {renderFilterControls()}
            </div>
          </aside>

          {/* Main 2-Column Package Grid */}
          <div className="lg:col-span-9">
            <motion.div layout={!reduced} className="grid gap-7 md:grid-cols-2">
              <AnimatePresence mode="popLayout">
                {filtered.map((pkg, idx) => (
                  <motion.article
                    key={pkg.id}
                    layout={!reduced}
                    initial={reduced ? false : { opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, scale: 0.96 }}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.04, 0.2),
                      ease: EASE_EDITORIAL,
                    }}
                    className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#14301F]/14 bg-white p-3.5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B08D57]/45 hover:shadow-xl hover:shadow-[#14301F]/10"
                  >
                    <Link
                      href={`/packages/${pkg.slug}`}
                      className="relative block h-64 w-full overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                    >
                      <BlurImage
                        src={pkg.heroImage}
                        alt={pkg.title}
                        fill
                        sizes="(max-width: 768px) 95vw, (max-width: 1200px) 46vw, 35vw"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <span className="font-mono-label absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#F6F1E7]/95 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#14301F]">
                        <Clock className="h-3 w-3 text-[#B08D57]" aria-hidden="true" />
                        <span>{pkg.durationLabel}</span>
                      </span>
                      <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-1 rounded-full bg-[#14301F]/90 px-3 py-1 text-xs font-medium text-[#F6F1E7]">
                        <Star className="h-3.5 w-3.5 fill-[#B08D57] text-[#B08D57]" aria-hidden="true" />
                        <span>
                          {pkg.rating} ({pkg.reviewsCount})
                        </span>
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                      <div>
                        <div className="font-mono-label flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
                          <span>{pkg.destinationName}</span>
                          <span className="text-[#68706A]">{pkg.type}</span>
                        </div>

                        <Link
                          href={`/packages/${pkg.slug}`}
                          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                        >
                          <h2 className="font-display mt-2 text-2xl font-normal leading-[1.12] text-[#14301F] transition-colors group-hover:text-[#967440] sm:text-[28px]">
                            {pkg.title}
                          </h2>
                        </Link>

                        {/* 3 Short Inclusions with Check Icons */}
                        <ul
                          aria-label="Key inclusions"
                          className="mt-4 space-y-2 border-t border-[#14301F]/10 pt-4 text-xs text-[#68706A]"
                        >
                          {pkg.included.slice(0, 3).map((inc) => (
                            <li key={inc} className="flex items-start gap-2">
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B08D57]"
                                aria-hidden="true"
                              />
                              <span className="line-clamp-1">{inc}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#14301F]/12 pt-4">
                        <div>
                          <span className="font-mono-label block text-[9px] uppercase tracking-[0.18em] text-[#68706A]">
                            From
                          </span>
                          <span className="font-display text-2xl font-medium text-[#14301F]">
                            ${pkg.price.toLocaleString()}
                          </span>
                        </div>

                        <Link
                          href={`/packages/${pkg.slug}`}
                          className="group/btn inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#14301F] pl-4 pr-2 font-mono-label text-[10px] font-semibold uppercase tracking-[0.16em] text-[#F6F1E7] transition-colors hover:bg-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                        >
                          <span>View details</span>
                          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F6F1E7]/15">
                            <ArrowUpRight
                              className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:rotate-45"
                              aria-hidden="true"
                            />
                          </span>
                        </Link>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>

            {filtered.length === 0 && (
              <div className="rounded-2xl border border-[#14301F]/14 bg-white p-12 text-center">
                <p className="font-display text-3xl font-light text-[#14301F]">
                  No curated routes match those exact filters.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-6 min-h-[44px] rounded-full bg-[#14301F] px-7 py-3 font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F6F1E7] transition-colors hover:bg-[#B08D57]"
                >
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Mobile Bottom Sheet Filter Drawer */}
      <AnimatePresence>
        {mobileSheetOpen && (
          <motion.div
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-end bg-[#0D2115]/60 backdrop-blur-sm lg:hidden"
            onClick={() => setMobileSheetOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Filter and sort packages"
              initial={reduced ? false : { y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
              onClick={(e) => e.stopPropagation()}
              className="max-h-[85vh] w-full overflow-y-auto rounded-t-3xl border-t border-[#14301F]/15 bg-white p-6 pb-8 shadow-2xl"
            >
              <div className="mb-5 flex items-center justify-between border-b border-[#14301F]/12 pb-4">
                <span className="font-mono-label text-xs font-semibold uppercase tracking-[0.2em] text-[#14301F]">
                  Filter &amp; Sort ({filtered.length})
                </span>
                <button
                  type="button"
                  aria-label="Close filters"
                  onClick={() => setMobileSheetOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#14301F]/20 text-[#14301F]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              {renderFilterControls()}
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="mt-6 min-h-[48px] w-full rounded-full bg-[#14301F] font-mono-label text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F1E7]"
              >
                Apply Filters ({filtered.length})
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <JourneyCtaBand
        titleBefore="Looking for a custom multi-country "
        titleItalic="itinerary?"
      />
    </div>
  );
}

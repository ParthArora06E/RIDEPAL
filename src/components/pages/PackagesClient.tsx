'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, MessageCircle, SlidersHorizontal, Star, X } from 'lucide-react';
import { PACKAGES } from '@/data/packages';
import type { TravelType } from '@/types/travel';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { BlurImage } from '@/components/ui/BlurImage';
import { AnimatedText } from '@/components/ui/AnimatedText';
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
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export function PackagesClient() {
  const searchParams = useSearchParams();
  const initialType = searchParams.get('type') as TravelType | null;
  const initialDest = searchParams.get('destination') || '';

  const [selectedType, setSelectedType] = useState<'All' | TravelType>(
    initialType && TYPES.includes(initialType) ? initialType : 'All'
  );
  const [duration, setDuration] = useState<DurationFilter>('all');
  const [maxPrice, setMaxPrice] = useState<number>(10000);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [destFilter, setDestFilter] = useState(initialDest);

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
    } else if (sortBy === 'rating') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else {
      list = [...list].sort((a, b) => Number(b.featured) - Number(a.featured));
    }

    return list;
  }, [selectedType, duration, maxPrice, sortBy, destFilter]);

  const clearFilters = () => {
    setSelectedType('All');
    setDuration('all');
    setMaxPrice(10000);
    setSortBy('featured');
    setDestFilter('');
  };

  return (
    <div className="bg-[#F6F1E7] text-[#14301F]">
      {/* Editorial Light Header */}
      <section className="border-b border-[#14301F]/14 pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-6 lg:px-10">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
            Curated Blueprints · {PACKAGES.length} Journeys
          </span>
          <h1 className="font-display max-w-4xl text-[clamp(2.8rem,6.4vw,5.4rem)] font-light leading-[1.08] tracking-[-0.025em]">
            <AnimatedText text="Signature journeys ready to make" mode="words" immediate />{' '}
            <em className="italic text-[#B08D57]">
              <AnimatedText text="yours." mode="words" immediate delay={0.18} />
            </em>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#68706A] sm:text-lg">
            Refine by duration, budget, or journey style, then open WhatsApp directly to tailor any itinerary.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="rounded-2xl border border-[#14301F]/14 bg-white p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            {TYPES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setSelectedType(item)}
                className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                  selectedType === item
                    ? 'text-[#F6F1E7]'
                    : 'bg-[#F6F1E7] text-[#68706A] hover:text-[#14301F]'
                }`}
              >
                {selectedType === item && (
                  <motion.span
                    layoutId="packageTypeChip"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#14301F]"
                  />
                )}
                <span className="relative z-10">{item}</span>
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-6 border-t border-[#14301F]/12 pt-6 md:grid-cols-3 md:items-center">
            <div>
              <span className="font-mono-label block text-[10px] uppercase tracking-[0.2em] text-[#68706A]">
                Duration
              </span>
              <div className="mt-2 flex gap-2">
                {[
                  { id: 'all', label: 'Any Length' },
                  { id: 'short', label: '5–7 Days' },
                  { id: 'extended', label: '8+ Days' },
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setDuration(opt.id as DurationFilter)}
                    className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                      duration === opt.id
                        ? 'bg-[#B08D57] font-medium text-[#F6F1E7]'
                        : 'bg-[#F6F1E7] text-[#68706A] hover:text-[#14301F]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                  htmlFor="max-price-slider"
                  className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#68706A]"
                >
                  Max Budget / Guest
                </label>
                <span className="font-display text-xl font-medium text-[#14301F]">
                  ${maxPrice.toLocaleString()}
                </span>
              </div>
              <input
                id="max-price-slider"
                type="range"
                min={3000}
                max={10000}
                step={250}
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#EDE4D3] accent-[#14301F]"
              />
            </div>

            <div className="flex items-center justify-between gap-3 md:justify-end">
              <div className="flex items-center gap-2 text-xs text-[#68706A]">
                <SlidersHorizontal className="h-4 w-4 text-[#B08D57]" />
                <span>Sort:</span>
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort packages"
                className="rounded-full border border-[#14301F]/15 bg-[#F6F1E7] px-4 py-2 text-xs font-medium text-[#14301F] focus:border-[#B08D57] focus:outline-none"
              >
                <option value="featured">Recommended</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <p className="font-mono-label text-[11px] uppercase tracking-[0.2em] text-[#68706A]">
              {filtered.length} {filtered.length === 1 ? 'Journey' : 'Journeys'} Found
            </p>
            {destFilter && (
              <button
                type="button"
                onClick={() => setDestFilter('')}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#14301F] px-3 py-1 text-xs text-[#F6F1E7]"
              >
                <span>Destination: {destFilter}</span>
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {(selectedType !== 'All' || duration !== 'all' || maxPrice < 10000 || destFilter) && (
            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14301F] hover:text-[#B08D57]"
            >
              <X className="h-3.5 w-3.5" />
              Clear all filters
            </button>
          )}
        </div>

        <motion.div layout className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filtered.map((pkg, idx) => {
              const waHref = buildWhatsAppLink({
                type: 'package',
                title: pkg.title,
                duration: pkg.durationLabel,
              });
              return (
                <motion.article
                  key={pkg.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{
                    duration: 0.5,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: EASE_EDITORIAL,
                  }}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#14301F]/14 bg-white p-3.5 transition-shadow duration-500 hover:shadow-xl hover:shadow-[#14301F]/10"
                >
                  <Link
                    href={`/packages/${pkg.slug}`}
                    data-cursor="View"
                    className="relative block h-64 w-full overflow-hidden rounded-xl"
                  >
                    <BlurImage
                      src={pkg.heroImage}
                      alt={pkg.title}
                      fill
                      sizes="(max-width: 768px) 92vw, 32vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-106"
                    />
                    <span className="font-mono-label absolute left-3.5 top-3.5 rounded-full bg-[#F6F1E7]/95 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#14301F]">
                      {pkg.type}
                    </span>
                    <span className="absolute bottom-3.5 left-3.5 flex items-center gap-1 rounded-full bg-[#14301F]/90 px-3 py-1 text-xs font-medium text-[#F6F1E7]">
                      <Star className="h-3.5 w-3.5 fill-[#B08D57] text-[#B08D57]" />
                      {pkg.rating} ({pkg.reviewsCount})
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="font-mono-label flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#B08D57]">
                        <span>{pkg.destinationName}</span>
                        <span className="flex items-center gap-1 text-[#68706A]">
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          {pkg.durationLabel}
                        </span>
                      </div>
                      <Link href={`/packages/${pkg.slug}`}>
                        <h2 className="font-display mt-2 text-2xl font-normal leading-[1.12] text-[#14301F] transition-colors group-hover:text-[#B08D57]">
                          {pkg.title}
                        </h2>
                      </Link>
                      <p className="mt-2 line-clamp-2 text-sm text-[#68706A]">
                        {pkg.shortDescription}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#14301F]/12 pt-4">
                      <div>
                        <span className="font-mono-label block text-[9px] uppercase tracking-[0.18em] text-[#68706A]">
                          From
                        </span>
                        <span className="font-display text-2xl font-medium text-[#14301F]">
                          ${pkg.price.toLocaleString()}
                        </span>
                      </div>

                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="WhatsApp"
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#14301F] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F6F1E7] transition-colors group-hover:bg-[#B08D57]"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enquire</span>
                      </a>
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
              No curated routes match those exact filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-full bg-[#14301F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F1E7]"
            >
              Reset Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

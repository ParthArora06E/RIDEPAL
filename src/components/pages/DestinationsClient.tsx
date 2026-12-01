'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, MapPin, MessageCircle, Search, Star, X } from 'lucide-react';
import { DESTINATIONS } from '@/data/destinations';
import type { Region, Season, TravelType } from '@/types/travel';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { BlurImage } from '@/components/ui/BlurImage';
import { AnimatedText } from '@/components/ui/AnimatedText';
import { EASE_EDITORIAL } from '@/lib/motion';

const REGIONS: ('All' | Region)[] = ['All', 'Asia', 'Europe', 'Africa', 'Americas'];
const TYPES: ('All' | TravelType)[] = [
  'All',
  'Adventure',
  'Wellness Retreat',
  'Cultural Journey',
  'Island Holiday',
  'Honeymoon',
];
const SEASONS: ('All' | Season)[] = ['All', 'Spring', 'Summer', 'Autumn', 'Winter'];

export function DestinationsClient() {
  const [search, setSearch] = useState('');
  const [region, setRegion] = useState<'All' | Region>('All');
  const [type, setType] = useState<'All' | TravelType>('All');
  const [season, setSeason] = useState<'All' | Season>('All');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DESTINATIONS.filter((d) => {
      if (region !== 'All' && d.region !== region) return false;
      if (type !== 'All' && d.type !== type) return false;
      if (season !== 'All' && d.season !== season) return false;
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
  }, [search, region, type, season]);

  const resetAll = () => {
    setSearch('');
    setRegion('All');
    setType('All');
    setSeason('All');
  };

  return (
    <div className="bg-[#F6F1E7] text-[#14301F]">
      {/* Editorial Light Header */}
      <section className="border-b border-[#14301F]/14 pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-6 lg:px-10">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
            Territories · {DESTINATIONS.length} Sanctuaries
          </span>
          <h1 className="font-display max-w-4xl text-[clamp(2.8rem,6.4vw,5.4rem)] font-light leading-[1.08] tracking-[-0.025em]">
            <AnimatedText text="Horizons curated for quiet" mode="words" immediate />{' '}
            <em className="italic text-[#B08D57]">
              <AnimatedText text="stillness." mode="words" immediate delay={0.18} />
            </em>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#68706A] sm:text-lg">
            Filter by continent, journey mood, or optimal season to discover our ten vetted sanctuaries across the globe.
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-10">
        <div className="rounded-2xl border border-[#14301F]/14 bg-white p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="relative w-full lg:max-w-sm">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#68706A]" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search Swiss Alps, Iceland, Ladakh..."
                aria-label="Search destinations"
                className="w-full rounded-full border border-[#14301F]/15 bg-[#F6F1E7]/50 py-3 pl-11 pr-4 text-sm text-[#14301F] placeholder:text-[#68706A]/70 focus:border-[#B08D57] focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {REGIONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setRegion(item)}
                  className={`relative rounded-full px-4 py-2 text-xs font-medium tracking-wide transition-colors ${
                    region === item
                      ? 'text-[#F6F1E7]'
                      : 'bg-[#F6F1E7] text-[#68706A] hover:text-[#14301F]'
                  }`}
                >
                  {region === item && (
                    <motion.span
                      layoutId="regionChip"
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#14301F]"
                    />
                  )}
                  <span className="relative z-10">{item}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[#14301F]/12 pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-label mr-2 text-[10px] uppercase tracking-[0.2em] text-[#68706A]">
                Mood:
              </span>
              {TYPES.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setType(item)}
                  className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                    type === item
                      ? 'bg-[#B08D57] font-medium text-[#F6F1E7]'
                      : 'border border-[#14301F]/12 bg-white text-[#68706A] hover:border-[#14301F]/35'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-label mr-2 text-[10px] uppercase tracking-[0.2em] text-[#68706A]">
                Season:
              </span>
              {SEASONS.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setSeason(item)}
                  className={`rounded-full px-3.5 py-1.5 text-xs transition-colors ${
                    season === item
                      ? 'bg-[#14301F] text-[#F6F1E7]'
                      : 'border border-[#14301F]/12 bg-white text-[#68706A] hover:border-[#14301F]/35'
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-between">
          <p className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#68706A]">
            Showing {filtered.length} {filtered.length === 1 ? 'Destination' : 'Destinations'}
          </p>
          {(search || region !== 'All' || type !== 'All' || season !== 'All') && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#14301F] hover:text-[#B08D57]"
            >
              <X className="h-3.5 w-3.5" />
              Reset filters
            </button>
          )}
        </div>

        <motion.div layout className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence>
            {filtered.map((dest, idx) => {
              const waHref = buildWhatsAppLink({
                type: 'destination',
                destination: `${dest.name}, ${dest.country}`,
              });
              return (
                <motion.article
                  key={dest.id}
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
                    href={`/destinations/${dest.slug}`}
                    data-cursor="View"
                    className="relative block h-64 w-full overflow-hidden rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                  >
                    <BlurImage
                      src={dest.heroImage}
                      alt={`${dest.name}, ${dest.country}`}
                      fill
                      sizes="(max-width: 768px) 92vw, 32vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                    />
                    <span className="font-mono-label absolute left-3.5 top-3.5 rounded-full bg-[#F6F1E7]/95 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#14301F]">
                      {dest.region} · {dest.season}
                    </span>
                    <span className="absolute bottom-3.5 left-3.5 flex items-center gap-1 rounded-full bg-[#14301F]/90 px-3 py-1 text-xs font-medium text-[#F6F1E7]">
                      <Star className="h-3.5 w-3.5 fill-[#B08D57] text-[#B08D57]" />
                      {dest.rating}
                    </span>
                  </Link>

                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <div className="font-mono-label flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{dest.country}</span>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-2">
                        <Link href={`/destinations/${dest.slug}`}>
                          <h2 className="font-display text-3xl font-normal leading-[1.1] text-[#14301F] transition-colors group-hover:text-[#B08D57]">
                            {dest.name}
                          </h2>
                        </Link>
                        <Link
                          href={`/destinations/${dest.slug}`}
                          aria-label={`Explore ${dest.name}`}
                          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#14301F]/15 text-[#14301F] transition-colors group-hover:bg-[#14301F] group-hover:text-[#F6F1E7]"
                        >
                          <ArrowUpRight className="h-4 w-4" />
                        </Link>
                      </div>
                      <p className="mt-2 line-clamp-2 text-sm text-[#68706A]">
                        {dest.summary}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#14301F]/12 pt-3.5 text-xs">
                      <span className="text-[#68706A]">{dest.bestTime}</span>
                      <a
                        href={waHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="WhatsApp"
                        className="inline-flex items-center gap-1.5 font-semibold text-[#14301F] hover:text-[#B08D57]"
                      >
                        <MessageCircle className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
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
          <div className="mt-14 rounded-2xl border border-[#14301F]/14 bg-white p-12 text-center">
            <p className="font-display text-3xl font-light text-[#14301F]">
              No matching territories found.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="mt-6 rounded-full bg-[#14301F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F1E7]"
            >
              Show All Destinations
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

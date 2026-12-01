'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import type { Destination } from '@/types/travel';
import { BlurImage } from './BlurImage';

export function ExpandPanel({ items }: { items: Destination[] }) {
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <>
      {/* Desktop Accordion-Style Expanding Vertical Panels */}
      <div
        className="hidden h-[560px] w-full gap-3 lg:flex"
        data-cursor="View"
      >
        {items.map((dest, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={dest.id}
              onMouseEnter={() => setActiveIdx(idx)}
              onFocus={() => setActiveIdx(idx)}
              className={`group relative h-full overflow-hidden rounded-2xl bg-[#14301F] transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive ? 'flex-[3.2]' : 'flex-[0.9]'
              }`}
            >
              <BlurImage
                src={dest.heroImage}
                alt={`${dest.name}, ${dest.country}`}
                fill
                loading="eager"
                sizes="(max-width: 1280px) 40vw, 560px"
                className={`object-cover transition-transform duration-1000 ease-out ${
                  isActive ? 'scale-105' : 'scale-100 opacity-80'
                }`}
              />
              <div
                aria-hidden="true"
                className={`absolute inset-0 bg-gradient-to-t from-[#0D2115]/90 via-[#0D2115]/20 to-transparent transition-opacity duration-500 ${
                  isActive ? 'opacity-95' : 'opacity-70'
                }`}
              />

              {/* Top Index Numeral */}
              <span className="font-mono-label absolute left-5 top-5 text-[11px] uppercase tracking-[0.24em] text-[#F6F1E7]/80">
                0{idx + 1}
              </span>

              {/* Collapsed Vertical Label */}
              <div
                className={`pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 transition-opacity duration-300 ${
                  isActive ? 'opacity-0' : 'opacity-100'
                }`}
              >
                <span className="font-display block whitespace-nowrap text-xl font-light tracking-wider text-[#F6F1E7] [writing-mode:vertical-rl] rotate-180">
                  {dest.name}
                </span>
              </div>

              {/* Expanded Editorial Overlay */}
              <div
                className={`absolute inset-x-7 bottom-7 flex flex-col gap-2 text-[#F6F1E7] transition-all duration-500 ${
                  isActive
                    ? 'translate-y-0 opacity-100'
                    : 'pointer-events-none translate-y-4 opacity-0'
                }`}
              >
                <div className="font-mono-label flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#B08D57]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{dest.country}</span>
                </div>
                <h3 className="font-display text-4xl font-light leading-[1.08]">
                  {dest.name}
                </h3>
                <p className="max-w-md text-sm text-[#F6F1E7]/80">
                  {dest.tagline}
                </p>
                <div className="pt-2">
                  <Link
                    href={`/destinations/${dest.slug}`}
                    className="inline-flex items-center gap-2 border-b border-[#B08D57] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[#F6F1E7] transition-colors hover:text-[#B08D57]"
                  >
                    <span>Explore {dest.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile / Tablet Horizontal Snap Carousel */}
      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4 lg:hidden">
        {items.map((dest, idx) => (
          <Link
            key={dest.id}
            href={`/destinations/${dest.slug}`}
            className="group relative h-[430px] w-[82vw] shrink-0 snap-start overflow-hidden rounded-2xl bg-[#14301F] sm:w-[360px]"
          >
            <BlurImage
              src={dest.heroImage}
              alt={`${dest.name}, ${dest.country}`}
              fill
              loading="eager"
              sizes="(max-width: 768px) 82vw, 360px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D2115]/90 via-[#0D2115]/20 to-transparent" />
            <span className="font-mono-label absolute left-5 top-5 text-[11px] uppercase tracking-[0.22em] text-[#B08D57]">
              0{idx + 1} · {dest.region}
            </span>
            <div className="absolute inset-x-6 bottom-6 flex flex-col gap-1.5 text-[#F6F1E7]">
              <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                {dest.country}
              </span>
              <h3 className="font-display text-3xl font-light leading-[1.1]">
                {dest.name}
              </h3>
              <span className="mt-1 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F6F1E7]/90">
                Explore <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}

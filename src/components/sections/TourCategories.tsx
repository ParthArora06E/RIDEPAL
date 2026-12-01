'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import { motion, useReducedMotion } from 'framer-motion';
import { Flower2 } from 'lucide-react';
import { BlurImage } from '@/components/ui/BlurImage';

interface CategoryItem {
  id: string;
  label: string;
  image: string;
  alt: string;
  href: string;
}

const TOUR_CATEGORIES: CategoryItem[] = [
  {
    id: 'cities',
    label: 'Cities',
    image: '/images/travel/cat-cities-tram.jpg',
    alt: 'Historic yellow streetcar winding along a sunlit European street',
    href: '/packages?type=Cultural%20Journey',
  },
  {
    id: 'nature',
    label: 'Nature',
    image: '/images/travel/cat-nature-tea.jpg',
    alt: 'Misty emerald green terraced tea hills bathed in dawn fog',
    href: '/packages?type=Wellness%20Retreat',
  },
  {
    id: 'adventure',
    label: 'Adventure',
    image: '/images/travel/cat-adventure-tent.jpg',
    alt: 'Red alpine expedition tent pitched beside a tranquil mountain river',
    href: '/packages?type=Adventure',
  },
  {
    id: 'wellness',
    label: 'Wellness',
    image: '/images/travel/wellness.jpg',
    alt: 'Serene sanctuary retreat nestled in dense highland greenery',
    href: '/packages?type=Wellness%20Retreat',
  },
  {
    id: 'islands',
    label: 'Islands',
    image: '/images/travel/krabi.jpg',
    alt: 'Limestone cliffs rising beside turquoise island waters at sunrise',
    href: '/packages?type=Island%20Holiday',
  },
];

function JapanStampSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 210"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      {/* Perforated Postage Frame */}
      <rect
        x="8"
        y="8"
        width="164"
        height="194"
        rx="6"
        fill="#F6F1E7"
        stroke="#B08D57"
        strokeWidth="2.5"
        strokeDasharray="6 6"
      />
      <rect
        x="20"
        y="20"
        width="140"
        height="170"
        rx="3"
        fill="#EDE4D3"
        stroke="#14301F"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      {/* Japan Pagoda Silhouette in Theme Forest & Brass */}
      <circle cx="118" cy="64" r="18" fill="#B08D57" fillOpacity="0.35" />
      <path
        d="M52 152 H128 L120 132 H60 Z M62 132 L68 112 H112 L118 132 M52 112 L90 96 L128 112 M68 96 L90 78 L112 96 M87 78 V52 L93 52 V78"
        fill="#14301F"
        fillOpacity="0.82"
      />
      <text
        x="90"
        y="176"
        textAnchor="middle"
        fill="#14301F"
        fontSize="10"
        letterSpacing="3"
        fontWeight="600"
      >
        KYOTO · JP
      </text>
    </svg>
  );
}

function ParisStampSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 210"
      className={className}
      aria-hidden="true"
      fill="none"
    >
      {/* Perforated Postage Frame */}
      <rect
        x="8"
        y="8"
        width="164"
        height="194"
        rx="6"
        fill="#F6F1E7"
        stroke="#B08D57"
        strokeWidth="2.5"
        strokeDasharray="6 6"
      />
      <rect
        x="20"
        y="20"
        width="140"
        height="170"
        rx="3"
        fill="#EDE4D3"
        stroke="#14301F"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
      {/* Eiffel Tower Silhouette in Theme Forest & Brass */}
      <circle cx="62" cy="62" r="15" fill="#B08D57" fillOpacity="0.35" />
      <path
        d="M88 42 L92 42 L95 92 L114 152 H102 C100 138 95 130 90 130 C85 130 80 138 78 152 H66 L85 92 Z"
        fill="#14301F"
        fillOpacity="0.82"
      />
      <line x1="74" y1="112" x2="106" y2="112" stroke="#EDE4D3" strokeWidth="2.5" />
      <line x1="81" y1="88" x2="99" y2="88" stroke="#EDE4D3" strokeWidth="2" />
      <text
        x="90"
        y="176"
        textAnchor="middle"
        fill="#14301F"
        fontSize="10"
        letterSpacing="3"
        fontWeight="600"
      >
        PARIS · FR
      </text>
    </svg>
  );
}

export function TourCategories() {
  const reduced = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
    dragFree: false,
  });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const rafId = requestAnimationFrame(onSelect);
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      cancelAnimationFrame(rafId);
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  // Subtle optional autoplay that pauses on hover and disables under prefers-reduced-motion
  useEffect(() => {
    if (!emblaApi || reduced || isPaused) return;
    const timer = setInterval(() => {
      emblaApi.scrollNext();
    }, 4500);
    return () => clearInterval(timer);
  }, [emblaApi, reduced, isPaused]);

  const scrollTo = (index: number) => {
    if (!emblaApi) return;
    emblaApi.scrollTo(index);
  };

  return (
    <section
      id="tour-categories"
      aria-label="Tour Categories"
      className="relative overflow-hidden bg-[#FFFFFF] pb-24 pt-20 text-[#14301F] sm:pb-32 sm:pt-28"
    >
      {/* Decorative Far-Left Japan Postage Stamp (Hidden on Mobile, Shrunk on Tablet) */}
      <motion.div
        initial={reduced ? false : { rotate: -10, y: 0 }}
        animate={reduced ? undefined : { rotate: -10, y: [-6, 6, -6] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -left-8 top-12 z-10 hidden w-28 opacity-90 md:block lg:-left-6 lg:top-16 lg:w-36 xl:left-4 xl:w-44"
      >
        <JapanStampSvg className="h-auto w-full drop-shadow-md" />
      </motion.div>

      {/* Decorative Far-Right Paris Postage Stamp (Hidden on Mobile, Shrunk on Tablet) */}
      <motion.div
        initial={reduced ? false : { rotate: 8, y: 0 }}
        animate={reduced ? undefined : { rotate: 8, y: [6, -6, 6] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute -right-8 top-14 z-10 hidden w-28 opacity-90 md:block lg:-right-6 lg:top-16 lg:w-36 xl:right-4 xl:w-44"
      >
        <ParisStampSvg className="h-auto w-full drop-shadow-md" />
      </motion.div>

      <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Header Stack */}
        <div className="flex flex-col items-center text-center">
          {/* Dashed Border Badge with Flower Icons on Both Sides */}
          <div className="inline-flex items-center gap-2 rounded-full border border-dashed border-[#B08D57]/75 bg-[#F6F1E7] px-4 py-1.5 font-sans text-xs font-medium tracking-wide text-[#14301F]">
            <Flower2 className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
            <span>Tour Categories</span>
            <Flower2 className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
          </div>

          <h2 className="mt-5 font-sans text-[40px] font-semibold leading-[1.06] tracking-[-0.025em] text-[#14301F] md:text-[56px] lg:text-[64px] xl:text-[72px]">
            <span className="block">
              Discover{' '}
              <em className="font-display italic font-normal text-[#B08D57]">
                Adventures
              </em>
            </span>
            <span className="block">That Fit You</span>
          </h2>
        </div>

        {/* Embla Stadium/Oval Carousel with Outer White Edge Fade Mask */}
        <div
          className="relative mx-auto mt-14 max-w-[1160px]"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Left & Right Soft White Fade Masks on Desktop/Tablet */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-16 bg-gradient-to-r from-[#FFFFFF] via-[#FFFFFF]/65 to-transparent md:block lg:w-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-16 bg-gradient-to-l from-[#FFFFFF] via-[#FFFFFF]/65 to-transparent md:block lg:w-24"
          />

          <div
            ref={emblaRef}
            className="overflow-hidden cursor-grab active:cursor-grabbing"
          >
            <div className="-ml-[15px] flex">
              {TOUR_CATEGORIES.map((cat) => (
                <div
                  key={cat.id}
                  className="min-w-0 shrink-0 basis-[82%] pl-[15px] pr-[15px] sm:basis-[56%] md:basis-1/2 lg:basis-1/3"
                >
                  <Link
                    href={cat.href}
                    className="group flex flex-col items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] focus-visible:ring-offset-4"
                  >
                    {/* Tall Stadium / Oval Card (~350 x 480 on Desktop) */}
                    <div className="relative h-[390px] w-full max-w-[350px] overflow-hidden rounded-[175px] bg-[#EDE4D3] shadow-[0_14px_36px_rgba(20,48,31,0.08)] transition-shadow duration-500 group-hover:shadow-[0_22px_50px_rgba(20,48,31,0.16)] sm:h-[440px] lg:h-[480px]">
                      <BlurImage
                        src={cat.image}
                        alt={cat.alt}
                        fill
                        sizes="(max-width: 767px) 80vw, (max-width: 1023px) 45vw, 350px"
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    </div>
                    <h3 className="mt-5 text-center font-sans text-[24px] font-medium tracking-[-0.01em] text-[#14301F] transition-colors group-hover:text-[#967440] sm:text-[28px]">
                      {cat.label}
                    </h3>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* Centered Pill Pagination Bar with 5 Clickable Dots */}
          <div className="mt-10 flex justify-center">
            <div
              role="tablist"
              aria-label="Tour category slides"
              className="inline-flex items-center gap-2 rounded-full bg-[#EDE4D3] px-4 py-2.5 shadow-sm"
            >
              {TOUR_CATEGORIES.map((cat, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${cat.label} category`}
                    onClick={() => scrollTo(idx)}
                    className={`h-2.5 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                      isActive
                        ? 'w-6 bg-[#14301F]'
                        : 'w-2.5 bg-[#14301F]/25 hover:bg-[#14301F]/50'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

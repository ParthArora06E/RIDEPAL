'use client';

import { Fragment, useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronRight, Flower2 } from 'lucide-react';
import { BlurImage } from '@/components/ui/BlurImage';
import { EASE_EDITORIAL } from '@/lib/motion';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface PageHeroProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  subtitle: string;
  breadcrumb: BreadcrumbItem[];
  image?: {
    src: string;
    alt: string;
  };
  compact?: boolean;
  children?: React.ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  italicWord,
  subtitle,
  breadcrumb,
  image,
  compact = false,
  children,
}: PageHeroProps) {
  const heroRef = useRef<HTMLElement>(null);
  const reduced = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);

  const renderTitle = () => {
    if (!italicWord || !title.includes(italicWord)) {
      return title;
    }
    const parts = title.split(italicWord);
    return (
      <>
        {parts[0]}
        <em className="font-display italic font-normal text-[#ECD19D]">
          {italicWord}
        </em>
        {parts.slice(1).join(italicWord)}
      </>
    );
  };

  return (
    <section
      ref={heroRef}
      className={`relative flex w-full flex-col justify-end overflow-hidden bg-[#14301F] text-[#F6F1E7] ${
        compact
          ? 'min-h-[48svh] pb-16 pt-32 sm:min-h-[52svh] sm:pb-20 sm:pt-36'
          : 'min-h-[56svh] pb-20 pt-36 sm:min-h-[62svh] sm:pb-24 sm:pt-40'
      }`}
    >
      {/* Background Photograph with Subtle Scroll Parallax */}
      {image && (
        <motion.div
          aria-hidden="true"
          style={reduced ? undefined : { y: yImg }}
          className="pointer-events-none absolute inset-0 -bottom-16 z-0 will-change-transform"
        >
          <BlurImage
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-55"
          />
        </motion.div>
      )}

      {/* Layered Forest Gradient Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#0D2115]/78 via-[#14301F]/62 to-[#0D2115]/92"
      />
      <div
        aria-hidden="true"
        className="grain-overlay pointer-events-none absolute inset-0 z-[1] opacity-70"
      />

      {/* Smooth Bottom Mist Dissolve into Cream Content Canvas (--bg-ivory) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-[2] h-16 sm:h-24"
        style={{
          background:
            'linear-gradient(to top, #F6F1E7 0%, rgba(246, 241, 231, 0.72) 45%, rgba(246, 241, 231, 0) 100%)',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="font-mono-label flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#F6F1E7]/75">
            {breadcrumb.map((item, idx) => {
              const isLast = idx === breadcrumb.length - 1;
              return (
                <Fragment key={item.label}>
                  {idx > 0 && (
                    <ChevronRight
                      className="h-3 w-3 text-[#B08D57]"
                      aria-hidden="true"
                    />
                  )}
                  <li>
                    {item.href && !isLast ? (
                      <Link
                        href={item.href}
                        className="rounded-sm transition-colors hover:text-[#ECD19D] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                      >
                        {item.label}
                      </Link>
                    ) : (
                      <span
                        aria-current={isLast ? 'page' : undefined}
                        className="text-[#ECD19D]"
                      >
                        {item.label}
                      </span>
                    )}
                  </li>
                </Fragment>
              );
            })}
          </ol>
        </nav>

        {/* Eyebrow Pill */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="inline-flex items-center gap-2 rounded-full border border-[#B08D57]/50 bg-[#0D2115]/75 px-4 py-1.5 backdrop-blur-md"
        >
          <Flower2 className="h-3.5 w-3.5 text-[#D6B67E]" aria-hidden="true" />
          <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#ECD19D]">
            {eyebrow}
          </span>
        </motion.div>

        {/* Single H1 Display Headline */}
        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.06, ease: EASE_EDITORIAL }}
          className="font-display mt-5 max-w-4xl text-[38px] font-light leading-[1.06] tracking-[-0.025em] text-[#FFFFFF] sm:text-[54px] lg:text-[74px]"
        >
          {renderTitle()}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.14, ease: EASE_EDITORIAL }}
          className="mt-4 max-w-2xl font-sans text-base leading-[1.6] text-[#F6F1E7]/85 sm:text-lg"
        >
          {subtitle}
        </motion.p>

        {children && <div className="mt-6">{children}</div>}
      </div>
    </section>
  );
}

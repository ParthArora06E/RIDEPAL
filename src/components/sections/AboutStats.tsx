'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Coins, ListChecks, ShieldCheck } from 'lucide-react';
import { BlurImage } from '@/components/ui/BlurImage';
import { Counter } from '@/components/ui/Counter';
import { EASE_EDITORIAL } from '@/lib/motion';

interface StatCardItem {
  value: number;
  suffix: string;
  label: string;
  highlighted?: boolean;
  icon: typeof ShieldCheck;
}

const ABOUT_STAT_CARDS: StatCardItem[] = [
  {
    value: 189,
    suffix: 'K+',
    label: 'HAPPY CLIENTS SERVED',
    icon: ShieldCheck,
  },
  {
    value: 16,
    suffix: 'K+',
    label: 'ACTIVE TRAVELLING PEOPLE',
    highlighted: true,
    icon: Coins,
  },
  {
    value: 120,
    suffix: '+',
    label: 'AVAILABLE COUNTRIES',
    icon: ListChecks,
  },
];

export function AboutStats() {
  const reduced = useReducedMotion();

  return (
    <section
      id="about-stats"
      aria-label="About RidePal and global travel statistics"
      className="relative overflow-hidden border-t border-[#14301F]/12 bg-[#F6F1E7] pb-24 pt-28 text-[#14301F] sm:pb-32 sm:pt-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Top Row: Staggered 3-Column Layout on Desktop; Text First + Side-by-Side Images on Mobile */}
        <div className="flex flex-col gap-8 lg:grid lg:grid-cols-[240px_1fr_205px] lg:items-start lg:gap-10 xl:grid-cols-[290px_1fr_235px] xl:gap-12">
          {/* Center Editorial Statement + Pill Button (Order 1 on Mobile/Tablet, Order 2 on Desktop) */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
            className="order-1 mx-auto flex w-full max-w-[620px] flex-col items-start gap-7 lg:order-2 lg:self-center lg:py-2"
          >
            <p className="font-sans text-[22px] font-normal leading-[1.28] tracking-[-0.015em] text-[#14301F] sm:text-[26px] lg:text-[28px]">
              RidePal creates personalized travel experiences for clients who value
              thoughtful planning, handpicked stays, private experiences, and a journey
              designed around the way they actually want to travel.
            </p>

            <Link
              href="/about"
              className="group inline-flex items-center gap-4 rounded-full border border-[#14301F]/12 bg-[#FFFFFF] py-2 pl-6 pr-2 text-sm font-semibold tracking-wide text-[#14301F] shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#B08D57]/45 hover:shadow-[0_12px_30px_rgba(20,48,31,0.12)] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F1E7]"
            >
              <span>About RidePal</span>
              <span
                aria-hidden="true"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B08D57] text-[#FFFFFF] transition-colors duration-300 group-hover:bg-[#14301F]"
              >
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </span>
            </Link>
          </motion.div>

          {/* Paired Images: Side-by-side 2-col row on Mobile/Tablet, Staggered Outer Columns on Desktop */}
          <div className="order-2 grid grid-cols-2 gap-4 lg:contents">
            {/* Left Image (~290x290): Hiker on Snowy Mountain Seen from Behind */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_EDITORIAL }}
              className="relative aspect-square w-full overflow-hidden rounded-[20px] shadow-[0_16px_38px_rgba(20,48,31,0.10)] lg:order-1 lg:h-[240px] lg:w-[240px] xl:h-[290px] xl:w-[290px]"
            >
              <BlurImage
                src="/images/travel/about-snow-hiker.jpg"
                alt="Hiker seen from behind standing in fresh snow facing sunlit mountain peaks"
                fill
                sizes="(max-width: 1023px) 45vw, 290px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.div>

            {/* Right Image (~235x215): Hiker in Blue Jacket with Trekking Poles (Staggered Lower on Desktop) */}
            <motion.div
              initial={reduced ? false : { opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: 0.16, ease: EASE_EDITORIAL }}
              className="relative aspect-square w-full overflow-hidden rounded-[20px] shadow-[0_16px_38px_rgba(20,48,31,0.10)] sm:aspect-[235/215] lg:order-3 lg:mt-24 lg:h-[195px] lg:w-[205px] lg:self-end xl:h-[215px] xl:w-[235px]"
            >
              <BlurImage
                src="/images/travel/about-blue-trekker.jpg"
                alt="Hiker in a slate-blue jacket holding trekking poles along a sunlit mountain trail"
                fill
                sizes="(max-width: 1023px) 45vw, 235px"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />
            </motion.div>
          </div>
        </div>

        {/* Bottom Row: Three Equal-Width Stat Cards with 20px (gap-5) Grid Spacing */}
        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3 lg:mt-16">
          {ABOUT_STAT_CARDS.map((card, idx) => {
            const Icon = card.icon;
            const isHighlighted = Boolean(card.highlighted);

            return (
              <motion.article
                key={card.label}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.09, ease: EASE_EDITORIAL }}
                className={`group flex min-h-[220px] flex-col justify-between rounded-[24px] p-6 transition-all duration-300 hover:-translate-y-1 sm:h-[260px] ${
                  isHighlighted
                    ? 'bg-[#14301F] text-[#FFFFFF] shadow-[0_20px_50px_rgba(20,48,31,0.22)] hover:shadow-[0_26px_60px_rgba(20,48,31,0.28)]'
                    : 'border border-[#14301F]/10 bg-[#FFFFFF] text-[#14301F] shadow-[0_12px_36px_rgba(20,48,31,0.06)] hover:border-[#B08D57]/35 hover:shadow-[0_20px_48px_rgba(20,48,31,0.11)]'
                }`}
              >
                {/* Top-Right 52px Circular Icon Badge */}
                <div className="flex justify-end">
                  <div
                    className={`flex h-[52px] w-[52px] items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105 ${
                      isHighlighted ? 'bg-[#FFFFFF]' : 'bg-[#EDE4D3]'
                    }`}
                  >
                    <Icon
                      className="h-5 w-5 text-[#14301F]"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Bottom-Left Large Count-Up Numeral + Uppercase Label */}
                <div>
                  <div
                    className={`font-display text-[48px] font-light leading-[0.95] tracking-[-0.03em] sm:text-[56px] lg:text-[72px] xl:text-[80px] ${
                      isHighlighted ? 'text-[#FFFFFF]' : 'text-[#14301F]'
                    }`}
                  >
                    <Counter value={card.value} suffix={card.suffix} />
                  </div>
                  <p
                    className={`font-mono-label mt-3 text-[14px] uppercase tracking-[0.1em] md:text-[13px] lg:text-[15px] xl:text-[18px] xl:tracking-[0.12em] ${
                      isHighlighted ? 'text-[#F6F1E7]/90' : 'text-[#4a5148]'
                    }`}
                  >
                    {card.label}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion, type MotionValue } from 'framer-motion';
import { BlurImage } from '@/components/ui/BlurImage';
import { Counter } from '@/components/ui/Counter';
import { HOME_STATS } from '@/data/home';

const MANIFESTO =
  'True luxury lives in unhurried mornings, quiet light across ancient stone, and passages curated by people who know each mountain trail and island cove by heart.';

function ManifestoWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = (index / total) * 0.65;
  const end = Math.min(start + 0.14, 0.9);
  const color = useTransform(progress, [start, end], ['#9BA19B', '#14301F']);

  return (
    <motion.span style={{ color }} className="mr-[0.25em] inline-block">
      {word}
    </motion.span>
  );
}

export function AboutIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.45'],
  });

  const yLeft = useTransform(scrollYProgress, [0, 1], [35, -45]);
  const yRight = useTransform(scrollYProgress, [0, 1], [-20, 45]);

  const words = MANIFESTO.split(' ');

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-t border-[#14301F]/12 bg-[#F6F1E7] pb-24 pt-28 text-[#14301F] sm:pb-32 sm:pt-36"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-16 lg:grid-cols-12">
          <div className="flex flex-col gap-7 lg:col-span-7">
            <span className="font-mono-label inline-flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
              <span className="h-[1px] w-7 bg-[#B08D57]" aria-hidden="true" />
              Editorial Manifesto
            </span>

            <p className="font-display text-[clamp(1.85rem,3.4vw,2.95rem)] font-light leading-[1.26] tracking-[-0.015em] text-[#14301F]">
              {reduced
                ? MANIFESTO
                : words.map((word, idx) => (
                    <ManifestoWord
                      key={`${word}-${idx}`}
                      word={word}
                      index={idx}
                      total={words.length}
                      progress={scrollYProgress}
                    />
                  ))}
            </p>
          </div>

          {/* Overlapping Pair of Photos Drifting in Margins */}
          <div className="relative mx-auto h-[410px] w-full max-w-md sm:h-[470px] lg:col-span-5 lg:max-w-none">
            <motion.div
              style={reduced ? undefined : { y: yLeft }}
              className="absolute left-0 top-0 z-10 h-[70%] w-[66%] overflow-hidden rounded-2xl shadow-xl shadow-[#14301F]/10"
            >
              <BlurImage
                src="/images/travel/story-far.jpg"
                alt="Misty Dolomite peaks at first light"
                fill
                sizes="(max-width: 1024px) 60vw, 28vw"
                className="object-cover"
              />
            </motion.div>

            <motion.div
              style={reduced ? undefined : { y: yRight }}
              className="absolute bottom-0 right-0 z-20 h-[58%] w-[62%] overflow-hidden rounded-2xl border-4 border-[#F6F1E7] shadow-xl shadow-[#14301F]/15"
            >
              <BlurImage
                src="/images/travel/kerala.jpg"
                alt="Quiet morning along Kerala backwaters"
                fill
                sizes="(max-width: 1024px) 55vw, 25vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>

        {/* 4 Count-Up Numerals Separated by Hairlines */}
        <div className="mt-20 grid grid-cols-2 border-y border-[#14301F]/14 sm:grid-cols-4">
          {HOME_STATS.map((stat, idx) => (
            <div
              key={stat.label}
              className={`px-4 py-8 sm:px-8 ${
                idx > 0 ? 'border-l border-[#14301F]/14' : ''
              } ${idx >= 2 ? 'border-t border-[#14301F]/14 sm:border-t-0' : ''}`}
            >
              <div className="font-display text-4xl font-light tracking-tight text-[#14301F] sm:text-5xl">
                <Counter
                  value={stat.value}
                  prefix={stat.prefix || ''}
                  suffix={stat.suffix}
                />
              </div>
              <p className="font-mono-label mt-2 text-[10px] uppercase tracking-[0.2em] text-[#68706A]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

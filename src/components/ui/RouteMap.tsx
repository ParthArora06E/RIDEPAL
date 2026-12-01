'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Check, Compass, MessageCircle } from 'lucide-react';
import { BRAND_NAME } from '@/config/site';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { useSmoothScroll } from '@/components/core/SmoothScrollProvider';
import { BlurImage } from './BlurImage';
import { EASE_EDITORIAL } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

export interface ItineraryStepData {
  step: string;
  title: string;
  accent: string;
  titleAfter?: string;
  description: string;
  meta: string[];
  image: {
    src: string;
    alt: string;
  };
}

export interface ItineraryCtaData {
  eyebrow?: string;
  titleBefore?: string;
  titleItalic?: string;
  label: string;
  href: string;
  isComplete?: boolean;
}

export interface ItineraryStepAndCtaProps {
  step: string;
  title: string;
  accent: string;
  titleAfter?: string;
  description: string;
  meta: string[];
  image: {
    src: string;
    alt: string;
  };
  cta: ItineraryCtaData;
}

function CardSurfaceAccents({ strongerGlow = false }: { strongerGlow?: boolean }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl"
        style={{
          background: strongerGlow
            ? 'radial-gradient(circle at 92% 10%, rgba(176, 141, 87, 0.16), transparent 58%)'
            : 'radial-gradient(circle at 92% 10%, rgba(176, 141, 87, 0.11), transparent 55%)',
        }}
      />
      <div
        aria-hidden="true"
        className="grain-overlay pointer-events-none absolute inset-0 rounded-2xl opacity-85"
      />
    </>
  );
}

export function ItineraryStepCard({
  data,
  reduced = false,
}: {
  data: ItineraryStepData;
  reduced?: boolean;
}) {
  const [primaryMeta, ...restMeta] = data.meta;

  return (
    <article className="group relative flex h-full w-full flex-col justify-center overflow-hidden rounded-2xl border border-[#B08D57]/25 bg-gradient-to-b from-[#132B1F] via-[#0D2115] to-[#08150E] p-6 shadow-[inset_0_1px_0_rgba(246,241,231,0.09),0_20px_50px_rgba(3,10,7,0.55)] transition-[transform,border-color,box-shadow] duration-[250ms] ease-out hover:-translate-y-0.5 hover:border-[#D6B67E]/48 hover:shadow-[inset_0_1px_0_rgba(246,241,231,0.14),0_24px_60px_rgba(3,10,7,0.72)] motion-reduce:transform-none sm:p-8">
      <CardSurfaceAccents />

      <div className="relative z-[1] flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-7">
        {/* Copy Column */}
        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex items-baseline gap-3.5 sm:gap-4">
            <span className="font-display shrink-0 text-[24px] font-light leading-none tracking-[-0.02em] text-[#D6B67E] tabular-nums sm:text-[28px]">
              {data.step}
            </span>
            <span
              aria-hidden="true"
              className="h-6 w-[1px] shrink-0 self-center bg-[#B08D57]/40 sm:h-7"
            />
            <h3 className="font-display text-[28px] font-light leading-[1.1] tracking-[-0.02em] text-[#F6F1E7] sm:text-[34px] lg:text-[36px] xl:text-[40px]">
              {data.title}
              <motion.em
                initial={reduced ? false : { opacity: 0.45 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.14, ease: EASE_EDITORIAL }}
                className="italic text-[#D6B67E]"
              >
                {data.accent}
              </motion.em>
              {data.titleAfter ?? ''}
            </h3>
          </div>

          <p className="max-w-[52ch] font-sans text-[15px] leading-[1.6] text-[#F6F1E7]/75 sm:text-[16px]">
            {data.description}
          </p>

          <ul
            aria-label="Step details"
            className="font-mono-label flex flex-wrap items-center gap-x-3 gap-y-2 pt-1 text-[12px] uppercase tracking-[0.14em]"
          >
            {primaryMeta && (
              <li className="rounded-full border border-[#B08D57]/55 bg-[#B08D57]/12 px-2.5 py-0.5 text-[#ECD19D]">
                {primaryMeta}
              </li>
            )}
            {restMeta.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-3 text-[#F6F1E7]/72"
              >
                <span
                  aria-hidden="true"
                  className="h-1 w-1 rounded-full bg-[#B08D57]/80"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Circular Gold-Ringed Photo */}
        <div className="order-first shrink-0 self-start sm:order-last sm:self-center">
          <div className="relative h-24 w-24 rounded-full border border-[#B08D57]/45 p-[6px] transition-[transform,border-color,box-shadow] duration-300 ease-out group-hover:rotate-6 group-hover:border-[#D6B67E]/85 group-hover:shadow-[0_0_24px_rgba(176,141,87,0.22)] motion-reduce:transform-none sm:h-[140px] sm:w-[140px] lg:h-[154px] lg:w-[154px] xl:h-[168px] xl:w-[168px]">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-[#0D2115]">
              <BlurImage
                src={data.image.src}
                alt={data.image.alt}
                fill
                sizes="(max-width: 639px) 96px, (max-width: 1279px) 154px, 168px"
                className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transform-none"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_20px_rgba(4,12,9,0.62)]"
              />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ItineraryRouteCtaCard({
  data,
  reduced = false,
}: {
  data: ItineraryCtaData;
  reduced?: boolean;
}) {
  const isComplete = data.isComplete ?? false;

  return (
    <article
      className={`group relative flex h-full w-full flex-col justify-between gap-5 overflow-hidden rounded-2xl border p-6 shadow-[inset_0_1px_0_rgba(246,241,231,0.12),0_20px_50px_rgba(3,10,7,0.58)] transition-[transform,border-color,box-shadow] duration-[250ms] ease-out hover:-translate-y-0.5 hover:border-[#D6B67E]/60 hover:shadow-[inset_0_1px_0_rgba(246,241,231,0.16),0_24px_60px_rgba(3,10,7,0.75)] motion-reduce:transform-none sm:p-8 ${
        isComplete
          ? 'border-[#D6B67E]/50 bg-gradient-to-b from-[#173526] via-[#10261B] to-[#08150E]'
          : 'border-[#B08D57]/32 bg-gradient-to-b from-[#152E20] via-[#0E2217] to-[#08150E]'
      }`}
    >
      <CardSurfaceAccents strongerGlow />

      <div className="relative z-[1] flex flex-col gap-3">
        <div className="flex items-center gap-2.5">
          <span aria-hidden="true" className="relative flex h-2 w-2">
            {!reduced && (
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D6B67E] opacity-70" />
            )}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#ECD19D]" />
          </span>
          <span className="font-mono-label text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ECD19D]">
            {data.eyebrow ?? 'Route Complete'}
          </span>
        </div>

        <p className="font-display text-[28px] font-light leading-[1.12] tracking-[-0.015em] text-[#F6F1E7] xl:text-[32px]">
          {data.titleBefore ?? 'Your journey, designed by '}
          <em className="italic text-[#D6B67E]">{data.titleItalic ?? 'us.'}</em>
        </p>
      </div>

      <div className="relative z-[1]">
        <a
          href={data.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Design my journey with our travel concierges"
          className="group/btn inline-flex h-[50px] w-full items-center justify-between gap-3 rounded-full bg-[#F6F1E7] pl-5 pr-2 text-[#14301F] shadow-[0_10px_28px_rgba(0,0,0,0.3)] transition-all duration-[250ms] ease-out hover:-translate-y-0.5 hover:bg-[#EDE4D3] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B67E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#091812] motion-reduce:transform-none sm:w-auto sm:justify-start sm:pl-6"
        >
          <span className="inline-flex items-center gap-2.5">
            <MessageCircle className="h-4 w-4 shrink-0 text-[#14301F]" aria-hidden="true" />
            <span className="font-mono-label whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.16em]">
              {data.label}
            </span>
          </span>
          <span
            aria-hidden="true"
            className="ml-auto flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#14301F] text-[#F6F1E7] transition-colors duration-[250ms] group-hover/btn:bg-[#B08D57] group-hover/btn:text-[#0D2115] sm:ml-2"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-[250ms] ease-out group-hover/btn:rotate-45 motion-reduce:transform-none" />
          </span>
        </a>
      </div>
    </article>
  );
}

export function ItineraryStepAndCta({
  step,
  title,
  accent,
  titleAfter,
  description,
  meta,
  image,
  cta,
}: ItineraryStepAndCtaProps) {
  const reduced = Boolean(useReducedMotion());

  return (
    <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
        className="flex"
      >
        <ItineraryStepCard
          data={{ step, title, accent, titleAfter, description, meta, image }}
          reduced={reduced}
        />
      </motion.div>

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, delay: reduced ? 0 : 0.12, ease: EASE_EDITORIAL }}
        className="flex"
      >
        <ItineraryRouteCtaCard data={cta} reduced={reduced} />
      </motion.div>
    </div>
  );
}

interface JourneyChapter {
  step: string;
  label: string;
  titleBefore: string;
  titleItalic: string;
  titleAfter: string;
  description: string;
  dayMeta: string;
  locationMeta: string;
  pacingMeta: string;
  bgImage: string;
  bgAlt: string;
  thumbImage: string;
  thumbAlt: string;
  t: number;
  preferredSide: -1 | 1;
  lightLeak: string;
  shaftOpacity: number;
}

const CHAPTERS: JourneyChapter[] = [
  {
    step: '01',
    label: 'Arrive',
    titleBefore: 'A welcome worth ',
    titleItalic: 'remembering.',
    titleAfter: '',
    description:
      'Step off an unhurried private transfer to fresh marigold garlands and quiet sandstone morning air beneath ancient Delhi trees.',
    dayMeta: 'Day 1',
    locationMeta: 'New Delhi',
    pacingMeta: 'Private transfer',
    bgImage: '/images/journey/chapter-01-bg.jpg',
    bgAlt: "Misty morning light across Humayun's Tomb gardens in New Delhi",
    thumbImage: '/images/journey/chapter-01-thumb.jpg',
    thumbAlt: 'Fresh woven orange marigold welcome garlands in India',
    t: 0.04,
    preferredSide: -1,
    lightLeak:
      'radial-gradient(ellipse at 18% 24%, rgba(235, 198, 126, 0.22), transparent 58%)',
    shaftOpacity: 0.11,
  },
  {
    step: '02',
    label: 'Stay',
    titleBefore: 'Where palaces ',
    titleItalic: 'become home.',
    titleAfter: '',
    description:
      'Glide across still Lake Pichola waters to a marble sanctuary where scalloped jharokhas open onto soft amber dusk.',
    dayMeta: 'Days 2–3',
    locationMeta: 'Udaipur',
    pacingMeta: 'Heritage stay',
    bgImage: '/images/journey/chapter-02-bg.jpg',
    bgAlt: 'Golden sunset glowing on Lake Palace across Lake Pichola, Udaipur',
    thumbImage: '/images/journey/chapter-02-thumb.jpg',
    thumbAlt: 'Illuminated Rajasthani heritage palace arched colonnade and brass lanterns',
    t: 0.27,
    preferredSide: 1,
    lightLeak:
      'radial-gradient(ellipse at 36% 34%, rgba(222, 158, 78, 0.24), transparent 58%)',
    shaftOpacity: 0.09,
  },
  {
    step: '03',
    label: 'Explore',
    titleBefore: 'Forts, bazaars, ',
    titleItalic: 'and stories.',
    titleAfter: '',
    description:
      'Walk the sunlit ramparts of Amer Fort above the Aravalli hills before uncovering spice lanes and block-print workshops with locals.',
    dayMeta: 'Days 4–6',
    locationMeta: 'Jaipur',
    pacingMeta: 'Guided by locals',
    bgImage: '/images/journey/chapter-03-bg.jpg',
    bgAlt: 'Golden morning light across Amer Fort and the Aravalli Hills in Jaipur',
    thumbImage: '/images/journey/chapter-03-thumb.jpg',
    thumbAlt: 'Ornate painted Rajasthani palace archway corridor in Jaipur',
    t: 0.5,
    preferredSide: -1,
    lightLeak:
      'radial-gradient(ellipse at 54% 22%, rgba(246, 224, 174, 0.19), transparent 60%)',
    shaftOpacity: 0.13,
  },
  {
    step: '04',
    label: 'Dine',
    titleBefore: 'Flavors of the ',
    titleItalic: 'royal kitchen.',
    titleAfter: '',
    description:
      'Take your seat by carved sandstone loggias under lantern glow as heirloom Rajasthani courses arrive in beaten brassware.',
    dayMeta: 'Day 7',
    locationMeta: 'Rooftop dining',
    pacingMeta: "Chef's table",
    bgImage: '/images/journey/chapter-04-bg.jpg',
    bgAlt: 'Lantern-lit Rajasthani heritage palace courtyard at night',
    thumbImage: '/images/journey/chapter-04-thumb.jpg',
    thumbAlt: 'Traditional royal Indian brass thali feast served with regional delicacies',
    t: 0.73,
    preferredSide: 1,
    lightLeak:
      'radial-gradient(ellipse at 72% 40%, rgba(208, 122, 58, 0.25), transparent 58%)',
    shaftOpacity: 0.08,
  },
  {
    step: '05',
    label: 'Return',
    titleBefore: 'Homeward, in ',
    titleItalic: 'grace.',
    titleAfter: '',
    description:
      'Watch first sunrise gild the Taj Mahal from the serene Mehtab Bagh riverbank before an effortless departure home.',
    dayMeta: 'Days 8–9',
    locationMeta: 'Agra',
    pacingMeta: 'Seamless departure',
    bgImage: '/images/journey/chapter-05-bg.jpg',
    bgAlt: 'Taj Mahal at golden sunrise across the calm Yamuna River from Mehtab Bagh, Agra',
    thumbImage: '/images/journey/chapter-05-thumb.jpg',
    thumbAlt: 'Taj Mahal white marble dome reflected in tranquil water',
    t: 0.96,
    preferredSide: -1,
    lightLeak:
      'radial-gradient(ellipse at 86% 28%, rgba(235, 168, 138, 0.24), transparent 60%)',
    shaftOpacity: 0.12,
  },
];

interface PathNodePlacement {
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  side: -1 | 1;
}

interface RouteGeometry {
  width: number;
  height: number;
  mainPath: string;
  echoPath: string;
  nodes: PathNodePlacement[];
}

function clamp(val: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, val));
}

function buildSCurvePaths(width: number, height: number): {
  mainPath: string;
  echoPath: string;
} {
  const padX = clamp(width * 0.072, 74, 108);
  const padY = clamp(height * 0.25, 58, 124);
  const usableW = Math.max(300, width - padX * 2);
  const cy = height * 0.5;
  const amp = Math.max(36, height * 0.5 - padY);

  const p0 = { x: padX, y: cy + amp * 0.26 };
  const p1 = { x: padX + usableW * 0.26, y: cy - amp * 0.72 };
  const p2 = { x: padX + usableW * 0.5, y: cy + amp * 0.68 };
  const p3 = { x: padX + usableW * 0.75, y: cy - amp * 0.72 };
  const p4 = { x: padX + usableW, y: cy + amp * 0.14 };

  const seg = usableW * 0.11;
  const mainPath = [
    `M ${p0.x.toFixed(1)} ${p0.y.toFixed(1)}`,
    `C ${(p0.x + seg * 1.15).toFixed(1)} ${p0.y.toFixed(1)}, ${(p1.x - seg * 1.1).toFixed(1)} ${p1.y.toFixed(1)}, ${p1.x.toFixed(1)} ${p1.y.toFixed(1)}`,
    `C ${(p1.x + seg * 1.1).toFixed(1)} ${p1.y.toFixed(1)}, ${(p2.x - seg * 1.1).toFixed(1)} ${p2.y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`,
    `C ${(p2.x + seg * 1.1).toFixed(1)} ${p2.y.toFixed(1)}, ${(p3.x - seg * 1.1).toFixed(1)} ${p3.y.toFixed(1)}, ${p3.x.toFixed(1)} ${p3.y.toFixed(1)}`,
    `C ${(p3.x + seg * 1.1).toFixed(1)} ${p3.y.toFixed(1)}, ${(p4.x - seg * 1.15).toFixed(1)} ${p4.y.toFixed(1)}, ${p4.x.toFixed(1)} ${p4.y.toFixed(1)}`,
  ].join(' ');

  const echoLift = Math.max(24, amp * 0.34);
  const echoPath = [
    `M ${p0.x.toFixed(1)} ${(p0.y - echoLift * 0.65).toFixed(1)}`,
    `C ${(padX + usableW * 0.34).toFixed(1)} ${(cy - amp * 1.18).toFixed(1)}, ${(padX + usableW * 0.66).toFixed(1)} ${(cy - amp * 1.14).toFixed(1)}, ${p4.x.toFixed(1)} ${(p4.y - echoLift * 0.85).toFixed(1)}`,
  ].join(' ');

  return { mainPath, echoPath };
}

function boxesOverlap(
  a: { left: number; right: number; top: number; bottom: number },
  b: { left: number; right: number; top: number; bottom: number }
): boolean {
  return !(
    a.right < b.left ||
    a.left > b.right ||
    a.bottom < b.top ||
    a.top > b.bottom
  );
}

function boxMinDistToSamples(
  box: { left: number; right: number; top: number; bottom: number },
  samples: { x: number; y: number }[]
): number {
  let minD = Infinity;
  for (const sp of samples) {
    const dx = Math.max(box.left - sp.x, 0, sp.x - box.right);
    const dy = Math.max(box.top - sp.y, 0, sp.y - box.bottom);
    const d = Math.hypot(dx, dy);
    if (d < minD) minD = d;
  }
  return minD;
}

function placeLabelsCollisionFree(
  pathEl: SVGPathElement,
  width: number,
  height: number
): PathNodePlacement[] {
  const totalLen = pathEl.getTotalLength();
  if (!totalLen) return [];

  // Sample 100 path points for geometric collision checking
  const samples: { x: number; y: number }[] = [];
  const sampleCount = 100;
  for (let i = 0; i <= sampleCount; i++) {
    const pt = pathEl.getPointAtLength((i / sampleCount) * totalLen);
    samples.push({ x: pt.x, y: pt.y });
  }

  const labelW = 132;
  const labelH = 28;
  const pathClearance = 8;
  const placedBoxes: { left: number; right: number; top: number; bottom: number }[] = [];
  const placements: PathNodePlacement[] = [];

  for (let idx = 0; idx < CHAPTERS.length; idx++) {
    const ch = CHAPTERS[idx];
    const len = ch.t * totalLen;
    const pt = pathEl.getPointAtLength(len);
    const pBefore = pathEl.getPointAtLength(Math.max(0, len - 4));
    const pAfter = pathEl.getPointAtLength(Math.min(totalLen, len + 4));

    const dx = pAfter.x - pBefore.x;
    const dy = pAfter.y - pBefore.y;
    const mag = Math.hypot(dx, dy) || 1;
    const tx = dx / mag;
    const ty = dy / mag;
    let nx = -ty;
    let ny = tx;
    if (ny < 0) {
      nx = -nx;
      ny = -ny;
    }

    const p2Before = pathEl.getPointAtLength(Math.max(0, len - 24));
    const p2After = pathEl.getPointAtLength(Math.min(totalLen, len + 24));
    const curvatureY = p2Before.y + p2After.y - 2 * pt.y;
    const inferredSide: -1 | 1 =
      Math.abs(curvatureY) > 1.2
        ? curvatureY > 0
          ? -1
          : 1
        : ch.preferredSide;

    const candidateAttempts: Array<{
      side: -1 | 1;
      offset: number;
      usePureVertical: boolean;
    }> = [];
    const offsets = [30, 34, 38, 44, 52];
    for (const off of offsets) {
      candidateAttempts.push({ side: inferredSide, offset: off, usePureVertical: false });
      candidateAttempts.push({
        side: (inferredSide * -1) as -1 | 1,
        offset: off,
        usePureVertical: false,
      });
    }
    for (const off of offsets) {
      candidateAttempts.push({ side: inferredSide, offset: off, usePureVertical: true });
      candidateAttempts.push({
        side: (inferredSide * -1) as -1 | 1,
        offset: off,
        usePureVertical: true,
      });
    }

    let chosenX = pt.x;
    let chosenY = pt.y + inferredSide * 34;
    let chosenSide: -1 | 1 = inferredSide;
    let chosenBox = {
      left: chosenX - labelW * 0.5 - 3,
      right: chosenX + labelW * 0.5 + 3,
      top: chosenY - labelH * 0.5 - 2,
      bottom: chosenY + labelH * 0.5 + 2,
    };
    let bestFallbackDist = -1;
    let foundClean = false;

    for (const attempt of candidateAttempts) {
      const vx = attempt.usePureVertical ? 0 : nx;
      const vy = attempt.usePureVertical ? 1 : ny;

      const rawX = pt.x + attempt.side * vx * attempt.offset;
      const rawY = pt.y + attempt.side * vy * attempt.offset;
      const candX = clamp(rawX, labelW * 0.5 + 6, width - labelW * 0.5 - 6);
      const candY = clamp(rawY, labelH * 0.5 + 4, height - labelH * 0.5 - 4);

      const box = {
        left: candX - labelW * 0.5 - 3,
        right: candX + labelW * 0.5 + 3,
        top: candY - labelH * 0.5 - 2,
        bottom: candY + labelH * 0.5 + 2,
      };

      const hitsLabel = placedBoxes.some((pb) => boxesOverlap(box, pb));
      if (hitsLabel) continue;

      const minDist = boxMinDistToSamples(box, samples);
      if (minDist >= pathClearance) {
        chosenX = candX;
        chosenY = candY;
        chosenSide = attempt.side;
        chosenBox = box;
        foundClean = true;
        break;
      }

      if (minDist > bestFallbackDist) {
        bestFallbackDist = minDist;
        chosenX = candX;
        chosenY = candY;
        chosenSide = attempt.side;
        chosenBox = box;
      }
    }

    if (foundClean || bestFallbackDist >= 0) {
      placedBoxes.push(chosenBox);
    }

    placements.push({
      x: pt.x,
      y: pt.y,
      labelX: chosenX,
      labelY: chosenY,
      side: chosenSide,
    });
  }

  return placements;
}

export function RouteMap() {
  const reduced = useReducedMotion();
  const { getLenis } = useSmoothScroll();

  const desktopSectionRef = useRef<HTMLDivElement>(null);
  const mobileSectionRef = useRef<HTMLDivElement>(null);
  const zoneBRef = useRef<HTMLDivElement>(null);
  const sourcePathRef = useRef<SVGPathElement>(null);
  const shadowPathRef = useRef<SVGPathElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const highlightPathRef = useRef<SVGPathElement>(null);
  const markerGroupRef = useRef<SVGGElement>(null);
  const trailPathRef = useRef<SVGPathElement>(null);
  const compassRoseRef = useRef<SVGGElement>(null);
  const routeMouseLayerRef = useRef<HTMLDivElement>(null);
  const cardMouseLayerRef = useRef<HTMLDivElement>(null);
  const dustCanvasRef = useRef<HTMLCanvasElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);
  const mobileMarkerRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeChapter, setActiveChapter] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showFinalBeat, setShowFinalBeat] = useState(false);

  const [geometry, setGeometry] = useState<RouteGeometry>(() => {
    const { mainPath, echoPath } = buildSCurvePaths(1200, 320);
    return {
      width: 1200,
      height: 320,
      mainPath,
      echoPath,
      nodes: CHAPTERS.map((ch) => ({
        x: 72 + ch.t * 1056,
        y: 160,
        labelX: 72 + ch.t * 1056,
        labelY: 160 + ch.preferredSide * 34,
        side: ch.preferredSide,
      })),
    };
  });

  // India trip WhatsApp CTA link via existing buildWhatsAppLink utility
  const journeyWaHref = useMemo(() => {
    const base = buildWhatsAppLink({ type: 'general' }).split('?')[0];
    const message = `Hello ${BRAND_NAME}, I'm inspired by "A golden journey through India" (Delhi, Udaipur, Jaipur, Agra). I'd like to design my own trip — could you share bespoke options and pricing?`;
    return `${base}?text=${encodeURIComponent(message)}`;
  }, []);

  // Recompute responsive S-curve and collision-free normal label coordinates via ResizeObserver
  const recomputeRoute = useCallback(() => {
    const container = zoneBRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const width = Math.max(480, Math.round(rect.width));
    const height = Math.max(200, Math.round(rect.height));
    const { mainPath, echoPath } = buildSCurvePaths(width, height);

    setGeometry((prev) => ({
      ...prev,
      width,
      height,
      mainPath,
      echoPath,
    }));
  }, []);

  // Once mainPath updates in SVG DOM, sample exact getPointAtLength() and run collision check
  useEffect(() => {
    const pathEl = sourcePathRef.current;
    if (!pathEl) return;
    const nodes = placeLabelsCollisionFree(pathEl, geometry.width, geometry.height);
    if (nodes.length === CHAPTERS.length) {
      setGeometry((prev) => {
        const same = prev.nodes.every(
          (n, i) =>
            Math.abs(n.x - nodes[i].x) < 0.5 &&
            Math.abs(n.y - nodes[i].y) < 0.5 &&
            Math.abs(n.labelX - nodes[i].labelX) < 0.5 &&
            Math.abs(n.labelY - nodes[i].labelY) < 0.5
        );
        return same ? prev : { ...prev, nodes };
      });
    }
  }, [geometry.mainPath, geometry.width, geometry.height]);

  useEffect(() => {
    recomputeRoute();
    const container = zoneBRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const ro = new ResizeObserver(() => {
      recomputeRoute();
      ScrollTrigger.refresh();
    });
    ro.observe(container);
    return () => ro.disconnect();
  }, [recomputeRoute]);

  // Subtle canvas floating dust motes in sunlight (paused when reduced motion or offscreen)
  useEffect(() => {
    if (reduced) return;
    const canvas = dustCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let visible = true;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = parent.clientWidth * dpr;
      canvas.height = parent.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const motes = Array.from({ length: 18 }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41 + 17) % 100) / 100,
      r: 0.9 + (i % 3) * 0.55,
      vx: ((i % 2 === 0 ? 1 : -1) * (0.000018 + (i % 4) * 0.000006)),
      vy: -(0.000022 + (i % 5) * 0.000008),
      phase: i * 0.9,
      alpha: 0.16 + (i % 4) * 0.07,
    }));

    let t = 0;
    const render = () => {
      rafId = requestAnimationFrame(render);
      if (!visible) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      t += 0.015;
      ctx.clearRect(0, 0, w, h);

      for (const m of motes) {
        m.x = (m.x + m.vx + 1) % 1;
        m.y = (m.y + m.vy + 1) % 1;
        const px = m.x * w + Math.sin(t + m.phase) * 8;
        const py = m.y * h;
        const pulse = 0.65 + 0.35 * Math.sin(t * 1.4 + m.phase);
        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 224, 178, ${(m.alpha * pulse).toFixed(3)})`;
        ctx.fill();
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver(
            (entries) => {
              visible = entries[0]?.isIntersecting ?? true;
            },
            { threshold: 0.05 }
          )
        : null;

    if (observer && desktopSectionRef.current) {
      observer.observe(desktopSectionRef.current);
    }

    rafId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
      observer?.disconnect();
    };
  }, [reduced]);

  // Helper to sync SVG path stroke, marker banking, fading trail & compass rose from scroll progress
  const applyProgressToSvg = useCallback((p: number) => {
    const pathEl = sourcePathRef.current;
    const shadowEl = shadowPathRef.current;
    const activeEl = activePathRef.current;
    const highlightEl = highlightPathRef.current;
    const markerEl = markerGroupRef.current;
    const trailEl = trailPathRef.current;
    const roseEl = compassRoseRef.current;

    if (!pathEl || !activeEl) return;
    const totalLen = pathEl.getTotalLength();
    if (!totalLen) return;

    const routeP = Math.min(1, p / 0.88);
    const startT = CHAPTERS[0].t;
    const endT = CHAPTERS[CHAPTERS.length - 1].t;
    const sampledT = startT + routeP * (endT - startT);
    const dashOffset = String(totalLen * (1 - sampledT));

    for (const strokeEl of [shadowEl, activeEl, highlightEl]) {
      if (strokeEl) {
        strokeEl.style.strokeDasharray = `${totalLen}`;
        strokeEl.style.strokeDashoffset = dashOffset;
      }
    }

    const currentLen = sampledT * totalLen;
    const pt = pathEl.getPointAtLength(currentLen);
    const ptAhead = pathEl.getPointAtLength(Math.min(totalLen, currentLen + 3));
    const ptBehind = pathEl.getPointAtLength(Math.max(0, currentLen - 3));
    const tangentAngle =
      (Math.atan2(ptAhead.y - ptBehind.y, ptAhead.x - ptBehind.x) * 180) / Math.PI;
    // Settle gently toward level horizon on final beat
    const settleFactor = routeP > 0.94 ? Math.max(0, 1 - (routeP - 0.94) / 0.06) : 1;
    const bankedAngle = tangentAngle * settleFactor;

    if (markerEl) {
      markerEl.setAttribute(
        'transform',
        `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}) rotate(${bankedAngle.toFixed(1)})`
      );
    }

    if (trailEl) {
      const trailStartLen = Math.max(0, currentLen - 54);
      const pts: string[] = [];
      const steps = 6;
      for (let i = 0; i <= steps; i++) {
        const l = trailStartLen + (currentLen - trailStartLen) * (i / steps);
        const tp = pathEl.getPointAtLength(l);
        pts.push(`${i === 0 ? 'M' : 'L'} ${tp.x.toFixed(1)} ${tp.y.toFixed(1)}`);
      }
      trailEl.setAttribute('d', pts.join(' '));
      trailEl.style.opacity = routeP < 0.02 ? '0' : '0.85';
    }

    if (roseEl) {
      roseEl.style.transform = `rotate(${(p * 220).toFixed(1)}deg)`;
    }
  }, []);

  // Re-sync SVG stroke after resize recomputes path length
  useEffect(() => {
    applyProgressToSvg(progress);
  }, [geometry.mainPath, progress, applyProgressToSvg]);

  // One Master GSAP ScrollTrigger Timeline (Desktop Pinned + Mobile Vertical)
  useEffect(() => {
    if (reduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const triggerEl = desktopSectionRef.current;
        if (!triggerEl) return;

        const proxy = { p: 0 };

        const updateFromProgress = (p: number) => {
          setProgress(p);
          const routeP = Math.min(1, p / 0.88);
          const nextIdx = Math.min(
            CHAPTERS.length - 1,
            Math.max(0, Math.round(routeP * (CHAPTERS.length - 1)))
          );
          setActiveChapter(nextIdx);
          setShowFinalBeat(p >= 0.86);
          applyProgressToSvg(p);
        };

        updateFromProgress(0);

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: triggerEl,
            start: 'top top',
            end: () => `+=${window.innerHeight * 4}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.35,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateFromProgress(self.progress),
          },
        });

        scrollTriggerRef.current = tl.scrollTrigger || null;
        tl.to(proxy, { p: 1, ease: 'none', duration: 1 }, 0);

        return () => {
          scrollTriggerRef.current = null;
        };
      });

      mm.add('(max-width: 1023px)', () => {
        const mobEl = mobileSectionRef.current;
        const lineEl = mobileLineRef.current;
        const markEl = mobileMarkerRef.current;
        if (!mobEl || !lineEl) return;

        gsap.fromTo(
          lineEl,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: mobEl,
              start: 'top 65%',
              end: 'bottom 78%',
              scrub: 0.6,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (markEl) {
                  markEl.style.top = `${(self.progress * 96).toFixed(1)}%`;
                }
              },
            },
          }
        );
      });
    });

    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready?.then(() => ScrollTrigger.refresh());

    return () => {
      window.removeEventListener('load', onLoad);
      ctx.revert();
    };
  }, [reduced, applyProgressToSvg]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || window.innerWidth < 1024) return;
    const xRatio = e.clientX / window.innerWidth - 0.5;
    const yRatio = e.clientY / window.innerHeight - 0.5;

    if (routeMouseLayerRef.current) {
      routeMouseLayerRef.current.style.transform = `translate3d(${(xRatio * -8).toFixed(1)}px, ${(yRatio * -5).toFixed(1)}px, 0)`;
    }
    if (cardMouseLayerRef.current) {
      cardMouseLayerRef.current.style.transform = `translate3d(${(xRatio * 10).toFixed(1)}px, ${(yRatio * 6).toFixed(1)}px, 0)`;
    }
  };

  const jumpToChapter = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (!st) {
      setActiveChapter(idx);
      return;
    }
    const targetProgress = (idx / (CHAPTERS.length - 1)) * 0.85;
    const targetScrollY = st.start + (st.end - st.start) * targetProgress;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(targetScrollY, { duration: 1.0 });
    } else {
      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
    }
  };

  const current = CHAPTERS[activeChapter];
  const kenBurnsScale = useMemo(() => {
    const localProgress = clamp(progress * (CHAPTERS.length - 1) - activeChapter + 0.5, 0, 1);
    return (1.0 + localProgress * 0.08).toFixed(4);
  }, [progress, activeChapter]);

  // Static accessible fallback for prefers-reduced-motion
  if (reduced) {
    return (
      <section
        aria-label="The Journey — A golden journey through India"
        className="relative bg-[#0C1F17] py-20 text-[#F6F1E7]"
      >
        <div className="mx-auto max-w-6xl px-6">
          <div className="border-b border-[#F6F1E7]/15 pb-6">
            <div className="font-mono-label flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
              <span className="h-[1px] w-6 bg-[#B08D57]" aria-hidden="true" />
              <span>The Journey</span>
            </div>
            <h2 className="font-display mt-3 text-4xl font-light leading-[1.1] sm:text-5xl">
              Five chapters of a <em className="italic text-[#B08D57]">seamless</em> passage.
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm text-[#F6F1E7]/80 sm:text-base">
              A golden journey through India across New Delhi, Udaipur, Jaipur, and Agra.
            </p>
          </div>

          <ol className="mt-10 space-y-8 border-l border-[#B08D57]/50 pl-6">
            {CHAPTERS.map((ch) => (
              <li
                key={ch.step}
                className="overflow-hidden rounded-2xl border border-[#B08D57]/30 bg-[#0A1A13]"
              >
                <div className="grid sm:grid-cols-12">
                  <div className="relative h-52 sm:col-span-5 sm:h-auto">
                    <BlurImage
                      src={ch.bgImage}
                      alt={ch.bgAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, 400px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-col justify-center p-6 sm:col-span-7">
                    <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                      {ch.step} · {ch.label}
                    </span>
                    <h3 className="font-display mt-2 text-3xl font-light">
                      {ch.titleBefore}
                      <em className="italic text-[#B08D57]">{ch.titleItalic}</em>
                      {ch.titleAfter}
                    </h3>
                    <p className="mt-2 max-w-[52ch] font-sans text-[15px] leading-[1.6] text-[#F6F1E7]/75 sm:text-[16px]">
                      {ch.description}
                    </p>
                    <ul
                      aria-label="Step details"
                      className="font-mono-label mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] uppercase tracking-[0.14em]"
                    >
                      <li className="rounded-full border border-[#B08D57]/55 bg-[#B08D57]/12 px-2.5 py-0.5 text-[#ECD19D]">
                        {ch.dayMeta}
                      </li>
                      <li className="inline-flex items-center gap-3 text-[#F6F1E7]/72">
                        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#B08D57]/80" />
                        <span>{ch.locationMeta}</span>
                      </li>
                      <li className="inline-flex items-center gap-3 text-[#F6F1E7]/72">
                        <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#B08D57]/80" />
                        <span>{ch.pacingMeta}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12">
            <ItineraryRouteCtaCard
              reduced
              data={{
                eyebrow: 'Route Complete',
                titleBefore: 'Your journey, designed by ',
                titleItalic: 'us.',
                label: 'Design my journey',
                href: journeyWaHref,
                isComplete: true,
              }}
            />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="The Journey — A golden journey through India"
      onMouseMove={handleMouseMove}
      className="relative bg-[#0C1F17] text-[#F6F1E7]"
    >
      {/* ══════════════════════════════════════════════════
          DESKTOP PINNED CINEMATIC SCENE (1024px+)
          Z-Index Scale: photo (1) < grain (2) < light layers (3) < route (4) < marker (5) < labels (6) < cards (7) < header (8) < nav (40) < WhatsApp (45)
      ══════════════════════════════════════════════════ */}
      <div
        ref={desktopSectionRef}
        className="relative hidden h-[100svh] w-full overflow-hidden bg-[#0C1F17] lg:block"
      >
        {/* z-[1]: Photography Layer — Consistent Color Grade + Directional Scrim + Subtle Corner Vignette */}
        <div className="pointer-events-none absolute inset-0 z-[1] overflow-hidden">
          {CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeChapter;
            return (
              <div
                key={ch.step}
                aria-hidden={!isActive}
                className="absolute inset-0 transition-opacity duration-1000 ease-out"
                style={{ opacity: isActive ? 1 : 0 }}
              >
                {/* Far atmospheric depth plane (subtle optical softness at upper sky/horizon) */}
                <div
                  className="absolute inset-0 scale-[1.03] opacity-40 blur-[2px]"
                  style={{
                    maskImage:
                      'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 62%)',
                    WebkitMaskImage:
                      'linear-gradient(to bottom, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0) 62%)',
                  }}
                >
                  <BlurImage
                    src={ch.bgImage}
                    alt=""
                    fill
                    priority={idx < 2}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    sizes="100vw"
                    className="object-cover"
                    style={{
                      filter:
                        'brightness(0.96) contrast(1.06) saturate(0.92) sepia(0.08)',
                    }}
                  />
                </div>

                {/* Primary sharp editorial frame with slow scroll-linked Ken Burns drift (1.0 -> 1.08) */}
                <div
                  className="h-full w-full transition-transform duration-700 ease-out will-change-transform"
                  style={{
                    transform: `scale(${isActive ? kenBurnsScale : '1.0'})`,
                  }}
                >
                  <BlurImage
                    src={ch.bgImage}
                    alt={ch.bgAlt}
                    fill
                    priority={idx < 2}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    sizes="100vw"
                    className="object-cover"
                    style={{
                      filter:
                        'brightness(0.96) contrast(1.06) saturate(0.92) sepia(0.08)',
                    }}
                  />
                </div>
              </div>
            );
          })}

          {/* Clean Directional Indigo-Green Scrim: 85% at top & bottom edges -> 18-24% center-right so architecture glows cleanly */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(10, 27, 20, 0.86) 0%, rgba(10, 27, 20, 0.44) 24%, rgba(12, 31, 23, 0.19) 50%, rgba(10, 27, 20, 0.42) 72%, rgba(9, 22, 16, 0.90) 100%)',
            }}
          />
          {/* Subtle Horizontal Readability Feather Left -> Right */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(10, 27, 20, 0.34) 0%, rgba(10, 27, 20, 0.12) 55%, rgba(10, 27, 20, 0.18) 100%)',
            }}
          />
          {/* Soft Corner Vignette Only */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 52% 48%, transparent 56%, rgba(6, 17, 12, 0.56) 100%)',
            }}
          />
        </div>

        {/* z-[2]: Subtle Film Grain */}
        <div
          aria-hidden="true"
          className="grain-overlay pointer-events-none absolute inset-0 z-[2] opacity-55"
        />

        {/* z-[3]: Shifting Atmospheric Light Leak + Volumetric Light Shafts + Canvas Dust Motes */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] overflow-hidden"
        >
          {/* Time-of-day Light Leak */}
          <div
            className="absolute inset-0 transition-all duration-1000 ease-out"
            style={{ background: current.lightLeak }}
          />
          {/* Volumetric Sunlight Shafts */}
          <div
            className="absolute -top-1/4 right-[-8%] h-[140%] w-[65%] rotate-[-16deg] transition-opacity duration-1000"
            style={{
              opacity: current.shaftOpacity,
              background:
                'linear-gradient(90deg, transparent 0%, rgba(246, 222, 172, 0.35) 28%, transparent 52%, rgba(246, 222, 172, 0.25) 76%, transparent 100%)',
            }}
          />
          {/* Sunlit Floating Dust Motes Canvas */}
          <canvas
            ref={dustCanvasRef}
            className="h-full w-full"
            aria-hidden="true"
          />
        </div>

        {/* Main 12-Column Architectural Shell with Guaranteed 24px Zone Gaps & Bottom-Right Safe Margin */}
        <div className="relative mx-auto flex h-full w-full max-w-[1360px] flex-col justify-between gap-6 px-8 pb-[84px] pt-14 xl:px-12 xl:pt-16">
          {/* ════════════════════════════════════════════
              ZONE A (~22%): Header + Counter + Compass (z-[8])
          ════════════════════════════════════════════ */}
          <header className="relative z-[8] grid shrink-0 grid-cols-12 items-center gap-6 border-b border-[#F6F1E7]/18 pb-4">
            <div className="col-span-8 flex flex-col gap-1.5">
              <div className="font-mono-label flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#D6B67E]">
                <span className="h-[1px] w-6 bg-[#B08D57]" aria-hidden="true" />
                <span>The Journey</span>
                <span className="text-[#F6F1E7]/35" aria-hidden="true">
                  ·
                </span>
                <span className="text-[#F6F1E7]/65">Golden Triangle &amp; Lakes</span>
              </div>
              <h2 className="font-display text-[clamp(2rem,3.3vw,3.1rem)] font-light leading-[1.08] tracking-[-0.02em] text-[#F6F1E7]">
                Five chapters of a <em className="italic text-[#D6B67E]">seamless</em> passage.
              </h2>
              <p className="max-w-xl text-[13px] leading-snug text-[#F6F1E7]/82 xl:text-sm">
                From marigold welcomes in New Delhi to Taj dawn in Agra, every threshold glides on private timing.
              </p>
            </div>

            {/* Right-aligned Counter, Thin Progress Line & Crisp Brass Compass Rose */}
            <div className="col-span-4 flex items-center justify-end gap-5">
              <div className="flex flex-col items-end">
                <span className="font-mono-label text-[9px] uppercase tracking-[0.26em] text-[#F6F1E7]/60">
                  Active Chapter
                </span>
                <div className="font-mono-label mt-1 flex items-center gap-1.5 text-sm tracking-[0.2em] text-[#D6B67E]">
                  <span>CHAPTER</span>
                  <span className="relative inline-block h-5 w-6 overflow-hidden text-center font-semibold text-[#F6F1E7]">
                    <span
                      className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      style={{ transform: `translateY(-${activeChapter * 20}px)` }}
                    >
                      {CHAPTERS.map((c) => (
                        <span key={c.step} className="h-5 leading-5 tabular-nums">
                          {c.step}
                        </span>
                      ))}
                    </span>
                  </span>
                  <span className="text-[#F6F1E7]/72">/ 05</span>
                </div>
                {/* Thin Horizontal Progress Track inside Header Row */}
                <div
                  aria-hidden="true"
                  className="mt-2.5 h-[2px] w-36 overflow-hidden rounded-full bg-[#F6F1E7]/18"
                >
                  <div
                    className="h-full bg-gradient-to-r from-[#B08D57] to-[#ECD19D] transition-[width] duration-150"
                    style={{ width: `${Math.max(10, progress * 100)}%` }}
                  />
                </div>
              </div>

              {/* Decorative Compass Aligned cleanly inside Header Container (never clipped) */}
              <div aria-hidden="true" className="shrink-0 p-1">
                <svg viewBox="0 0 80 80" className="h-14 w-14 overflow-visible">
                  <g ref={compassRoseRef} style={{ transformOrigin: '40px 40px' }}>
                    <circle
                      cx="40"
                      cy="40"
                      r="34"
                      fill="rgba(10, 27, 20, 0.35)"
                      stroke="#D6B67E"
                      strokeOpacity="0.65"
                      strokeWidth="1"
                      strokeDasharray="3 4"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="27"
                      fill="none"
                      stroke="#F6F1E7"
                      strokeOpacity="0.22"
                      strokeWidth="0.7"
                    />
                    <path
                      d="M 40 5 L 44.5 35.5 L 75 40 L 44.5 44.5 L 40 75 L 35.5 44.5 L 5 40 L 35.5 35.5 Z"
                      fill="rgba(176, 141, 87, 0.22)"
                      stroke="#ECD19D"
                      strokeWidth="1.15"
                    />
                    <circle cx="40" cy="40" r="3.2" fill="#D6B67E" />
                  </g>
                </svg>
              </div>
            </div>
          </header>

          {/* ════════════════════════════════════════════
              ZONE B (~46%, flex-1): Full-Width & Full-Height S-Curve Route (z-[4..6])
          ════════════════════════════════════════════ */}
          <div ref={zoneBRef} className="relative z-[4] min-h-[210px] w-full flex-1">
            <div
              ref={routeMouseLayerRef}
              className="relative h-full w-full transition-transform duration-300 ease-out will-change-transform"
            >
              {/* Single Source SVG Route in exact pixel coordinates */}
              <svg
                viewBox={`0 0 ${geometry.width} ${geometry.height}`}
                className="relative z-[4] block h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="brassFoil" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#9C7A46" />
                    <stop offset="35%" stopColor="#DEC088" />
                    <stop offset="68%" stopColor="#B08D57" />
                    <stop offset="100%" stopColor="#ECD09A" />
                  </linearGradient>
                  <linearGradient id="markerGold" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#FFF2D1" />
                    <stop offset="48%" stopColor="#D6B67E" />
                    <stop offset="100%" stopColor="#8F6D39" />
                  </linearGradient>
                  <linearGradient id="trailFade" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="rgba(236, 209, 157, 0)" />
                    <stop offset="100%" stopColor="rgba(236, 209, 157, 0.65)" />
                  </linearGradient>
                  <filter id="routeSoftShadow" x="-15%" y="-30%" width="130%" height="160%">
                    <feDropShadow
                      dx="0"
                      dy="3"
                      stdDeviation="3"
                      floodColor="#040D09"
                      floodOpacity="0.65"
                    />
                  </filter>
                  <filter id="nodeDepthShadow" x="-40%" y="-40%" width="180%" height="180%">
                    <feDropShadow
                      dx="0"
                      dy="2"
                      stdDeviation="2.5"
                      floodColor="#030A07"
                      floodOpacity="0.7"
                    />
                  </filter>
                </defs>

                {/* Faint Dotted Flight-Arc Echo for Depth */}
                <path
                  d={geometry.echoPath}
                  fill="none"
                  stroke="rgba(214, 182, 126, 0.18)"
                  strokeWidth="1"
                  strokeDasharray="2 7"
                />

                {/* Unvisited Fine Ivory Dotted Route at 40% Opacity */}
                <path
                  ref={sourcePathRef}
                  d={geometry.mainPath}
                  fill="none"
                  stroke="rgba(246, 241, 231, 0.40)"
                  strokeWidth="1.75"
                  strokeDasharray="3 6"
                />

                {/* Traveled Soft Under-Shadow */}
                <path
                  ref={shadowPathRef}
                  d={geometry.mainPath}
                  fill="none"
                  stroke="rgba(4, 12, 9, 0.58)"
                  strokeWidth="5"
                  strokeLinecap="round"
                  transform="translate(0, 2)"
                />

                {/* Traveled Hot-Foil Brass Inlay Stroke */}
                <path
                  ref={activePathRef}
                  d={geometry.mainPath}
                  fill="none"
                  stroke="url(#brassFoil)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  filter="url(#routeSoftShadow)"
                />

                {/* Traveled Thin Champagne Top Highlight */}
                <path
                  ref={highlightPathRef}
                  d={geometry.mainPath}
                  fill="none"
                  stroke="rgba(255, 242, 212, 0.65)"
                  strokeWidth="0.9"
                  strokeLinecap="round"
                />

                {/* Chapter Nodes */}
                {geometry.nodes.map((coord, idx) => {
                  const isCompleted = idx < activeChapter;
                  const isActive = idx === activeChapter;
                  return (
                    <g
                      key={CHAPTERS[idx].step}
                      transform={`translate(${coord.x.toFixed(1)}, ${coord.y.toFixed(1)})`}
                      filter="url(#nodeDepthShadow)"
                    >
                      {isActive && (
                        <circle
                          r="17"
                          fill="rgba(214, 182, 126, 0.25)"
                          className="animate-ping [animation-duration:2.5s]"
                        />
                      )}
                      {isActive || isCompleted ? (
                        <>
                          <circle
                            r={isActive ? 10.5 : 8.5}
                            fill="url(#markerGold)"
                            stroke="#F6F1E7"
                            strokeWidth={isActive ? 2 : 1.5}
                          />
                          {isCompleted && (
                            <path
                              d="M -3.4 0.2 L -0.9 2.9 L 3.8 -2.7"
                              fill="none"
                              stroke="#0C1F17"
                              strokeWidth="1.9"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          )}
                        </>
                      ) : (
                        <circle
                          r={7}
                          fill="#0D2118"
                          stroke="#D6B67E"
                          strokeWidth="2"
                        />
                      )}
                    </g>
                  );
                })}

                {/* z-[5]: Fading Trail + Metallic Banked Paper-Plane / Compass Marker */}
                <path
                  ref={trailPathRef}
                  d=""
                  fill="none"
                  stroke="url(#trailFade)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <g
                  ref={markerGroupRef}
                  transform={`translate(${geometry.nodes[0]?.x.toFixed(1) || 72}, ${geometry.nodes[0]?.y.toFixed(1) || 160})`}
                  filter="url(#nodeDepthShadow)"
                  className="relative z-[5]"
                >
                  <circle r="16" fill="rgba(236, 209, 157, 0.16)" />
                  <path
                    d="M 13 0 L -9 -7 L -4.5 0 L -9 7 Z"
                    fill="url(#markerGold)"
                    stroke="#FFF4DA"
                    strokeWidth="1.15"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M 13 0 L -4.5 0 L -9 7 Z"
                    fill="rgba(90, 66, 30, 0.35)"
                  />
                </g>
              </svg>

              {/* z-[6]: Collision-Free Keyboard-Focusable Chapter Labels on Curve Normals */}
              <ol
                aria-label="Journey chapters"
                className="pointer-events-none absolute inset-0 z-[6]"
              >
                {CHAPTERS.map((ch, idx) => {
                  const node = geometry.nodes[idx];
                  if (!node) return null;
                  const isActive = idx === activeChapter;
                  const isCompleted = idx < activeChapter;
                  return (
                    <li
                      key={ch.step}
                      style={{
                        left: `${node.labelX.toFixed(1)}px`,
                        top: `${node.labelY.toFixed(1)}px`,
                      }}
                      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <button
                        type="button"
                        onClick={() => jumpToChapter(idx)}
                        aria-current={isActive ? 'step' : undefined}
                        className={`group flex items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 backdrop-blur-sm transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B67E] ${
                          isActive
                            ? 'border-[#D6B67E]/65 bg-[#091812]/90 shadow-lg'
                            : isCompleted
                              ? 'border-[#B08D57]/35 bg-[#091812]/78'
                              : 'border-[#F6F1E7]/15 bg-[#091812]/72 hover:border-[#B08D57]/50'
                        }`}
                      >
                        <span
                          className={`font-mono-label flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] [text-shadow:0_1px_4px_rgba(0,0,0,0.85)] ${
                            isActive
                              ? 'font-semibold text-[#F6F1E7]'
                              : isCompleted
                                ? 'text-[#DEC088]'
                                : 'text-[#F6F1E7]/75 group-hover:text-[#F6F1E7]'
                          }`}
                        >
                          {isCompleted && <Check className="h-3 w-3" aria-hidden="true" />}
                          <span>{ch.step}</span>
                          <span>·</span>
                          <span>{ch.label}</span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>

          {/* ════════════════════════════════════════════
              ZONE C (~26%): Two Equal-Height Aligned Cards (z-[7])
          ════════════════════════════════════════════ */}
          <div className="relative z-[7] shrink-0">
            <div
              ref={cardMouseLayerRef}
              className="grid grid-cols-1 items-stretch gap-5 transition-transform duration-300 ease-out will-change-transform lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
            >
              {/* Left 2fr Chapter Step Card */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                className="flex"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.step}
                    initial={reduced ? false : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduced ? undefined : { opacity: 0, y: -8 }}
                    transition={{ duration: 0.26, ease: EASE_EDITORIAL }}
                    className="flex w-full"
                  >
                    <ItineraryStepCard
                      reduced={Boolean(reduced)}
                      data={{
                        step: current.step,
                        title: current.titleBefore,
                        accent: current.titleItalic,
                        titleAfter: current.titleAfter,
                        description: current.description,
                        meta: [current.dayMeta, current.locationMeta, current.pacingMeta],
                        image: {
                          src: current.thumbImage,
                          alt: current.thumbAlt,
                        },
                      }}
                    />
                  </motion.div>
                </AnimatePresence>
              </motion.div>

              {/* Right 1fr Matching Height CTA Card (120ms stagger) */}
              <motion.div
                initial={reduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: reduced ? 0 : 0.12,
                  ease: EASE_EDITORIAL,
                }}
                className="flex"
              >
                <ItineraryRouteCtaCard
                  reduced={Boolean(reduced)}
                  data={{
                    eyebrow: 'Route Complete',
                    titleBefore: 'Your journey, designed by ',
                    titleItalic: 'us.',
                    label: 'Design my journey',
                    href: journeyWaHref,
                    isComplete: showFinalBeat,
                  }}
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          MOBILE & TABLET VERTICAL TIMELINE (< 1024px)
          No pinning; left scrubbed vertical line + distinct photos + 360px safe
      ══════════════════════════════════════════════════ */}
      <div
        ref={mobileSectionRef}
        className="relative overflow-hidden py-16 sm:py-20 lg:hidden"
      >
        <div
          aria-hidden="true"
          className="grain-overlay pointer-events-none absolute inset-0 z-[1] opacity-55"
        />

        <div className="relative z-[2] mx-auto max-w-3xl px-4 sm:px-8">
          <div className="flex flex-col gap-2.5 border-b border-[#F6F1E7]/15 pb-6">
            <div className="font-mono-label flex items-center gap-3 text-[10px] uppercase tracking-[0.26em] text-[#D6B67E]">
              <span className="h-[1px] w-6 bg-[#B08D57]" aria-hidden="true" />
              <span>The Journey</span>
            </div>
            <h2 className="font-display text-[clamp(2rem,7vw,3.1rem)] font-light leading-[1.1] tracking-[-0.02em] text-[#F6F1E7]">
              Five chapters of a <em className="italic text-[#D6B67E]">seamless</em> passage.
            </h2>
            <p className="text-sm leading-relaxed text-[#F6F1E7]/80 sm:text-base">
              A golden journey through India — New Delhi, Udaipur, Jaipur, and Agra.
            </p>
          </div>

          <div className="relative mt-10 pl-8 sm:pl-12">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-3 top-4 w-[1px] bg-[#F6F1E7]/18 sm:left-4"
            />
            <div
              ref={mobileLineRef}
              aria-hidden="true"
              className="absolute bottom-4 left-3 top-4 w-[2px] origin-top bg-[#D6B67E] sm:left-4"
            />
            <div
              ref={mobileMarkerRef}
              aria-hidden="true"
              className="absolute left-[3px] top-0 z-10 flex h-5 w-5 items-center justify-center rounded-full border border-[#D6B67E] bg-[#0C1F17] text-[#D6B67E] sm:left-[7px]"
            >
              <Compass className="h-3 w-3" />
            </div>

            <ol aria-label="Journey chapters" className="space-y-7">
              {CHAPTERS.map((ch, idx) => (
                <li key={ch.step} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[25px] top-6 h-3 w-3 rounded-full border-2 border-[#F6F1E7] bg-[#D6B67E] sm:-left-[37px]"
                  />

                  <motion.article
                    initial={{ clipPath: 'inset(0 0 12% 0)' }}
                    whileInView={{ clipPath: 'inset(0 0 0% 0)' }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
                    className="overflow-hidden rounded-2xl border border-[#B08D57]/35 bg-[#0A1A13]"
                  >
                    <div className="relative h-48 w-full overflow-hidden sm:h-56">
                      <BlurImage
                        src={ch.bgImage}
                        alt={ch.bgAlt}
                        fill
                        priority={idx < 2}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        sizes="(max-width: 768px) 92vw, 680px"
                        className="object-cover"
                        style={{
                          filter:
                            'brightness(0.96) contrast(1.06) saturate(0.92) sepia(0.08)',
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1A13] via-[#0A1A13]/25 to-transparent" />
                      <span className="font-mono-label absolute left-3.5 top-3.5 rounded-full border border-[#D6B67E]/40 bg-[#0A1A13]/85 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#D6B67E] backdrop-blur-sm">
                        {ch.step} · {ch.label}
                      </span>
                      <div className="absolute bottom-3 right-3.5 h-14 w-14 overflow-hidden rounded-full border border-[#D6B67E]/65 shadow-lg">
                        <BlurImage
                          src={ch.thumbImage}
                          alt={ch.thumbAlt}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      </div>
                    </div>

                    <div className="p-6 sm:p-8">
                      <div className="flex items-baseline gap-3">
                        <span className="font-display shrink-0 text-xl font-light leading-none text-[#D6B67E] tabular-nums">
                          {ch.step}
                        </span>
                        <span
                          aria-hidden="true"
                          className="h-5 w-[1px] shrink-0 self-center bg-[#B08D57]/40"
                        />
                        <h3 className="font-display text-[26px] font-light leading-[1.1] tracking-[-0.02em] text-[#F6F1E7] sm:text-3xl">
                          {ch.titleBefore}
                          <em className="italic text-[#D6B67E]">{ch.titleItalic}</em>
                          {ch.titleAfter}
                        </h3>
                      </div>
                      <p className="mt-3 max-w-[52ch] font-sans text-[15px] leading-[1.6] text-[#F6F1E7]/75 sm:text-[16px]">
                        {ch.description}
                      </p>
                      <ul
                        aria-label="Step details"
                        className="font-mono-label mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#F6F1E7]/12 pt-3.5 text-[12px] uppercase tracking-[0.14em]"
                      >
                        <li className="rounded-full border border-[#B08D57]/55 bg-[#B08D57]/12 px-2.5 py-0.5 text-[#ECD19D]">
                          {ch.dayMeta}
                        </li>
                        <li className="inline-flex items-center gap-3 text-[#F6F1E7]/72">
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#B08D57]/80" />
                          <span>{ch.locationMeta}</span>
                        </li>
                        <li className="inline-flex items-center gap-3 text-[#F6F1E7]/72">
                          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#B08D57]/80" />
                          <span>{ch.pacingMeta}</span>
                        </li>
                      </ul>
                    </div>
                  </motion.article>
                </li>
              ))}
            </ol>
          </div>

          {/* Mobile & Tablet Final Beat */}
          <div className="mt-10">
            <ItineraryRouteCtaCard
              reduced={Boolean(reduced)}
              data={{
                eyebrow: 'Route Complete',
                titleBefore: 'Your journey, designed by ',
                titleItalic: 'us.',
                label: 'Design my journey',
                href: journeyWaHref,
                isComplete: true,
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

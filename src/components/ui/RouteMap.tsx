'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Compass, MessageCircle } from 'lucide-react';
import { BRAND_NAME } from '@/config/site';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { useSmoothScroll } from '@/components/core/SmoothScrollProvider';
import { BlurImage } from './BlurImage';
import { MagneticButton } from './MagneticButton';
import { EASE_EDITORIAL } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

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
  image: string;
  imageAlt: string;
  t: number; // Normalized position along the single SVG source path
  labelPlacement: 'top' | 'bottom';
  lightLeak: string;
}

const CHAPTERS: JourneyChapter[] = [
  {
    step: '01',
    label: 'Arrive',
    titleBefore: 'Tarmac to ',
    titleItalic: 'sanctuary.',
    titleAfter: '',
    description:
      'Step off the aircraft directly into private lounge quiet, chilled botanical linens, and a low-altitude seaplane bound for open water.',
    dayMeta: 'Day 01',
    locationMeta: 'Outer Atolls',
    pacingMeta: '45 Min Flight',
    image: '/images/travel/maldives.jpg',
    imageAlt: 'Turquoise lagoon arrival by seaplane',
    t: 0.05,
    labelPlacement: 'top',
    lightLeak: 'radial-gradient(circle at 18% 25%, rgba(226, 198, 138, 0.22), transparent 55%)',
  },
  {
    step: '02',
    label: 'Stay',
    titleBefore: 'Timber, stone & ',
    titleItalic: 'stillness.',
    titleAfter: '',
    description:
      'Cantilevered jungle pavilions and historic cedar riads personally vetted for quiet acoustics, open horizons, and unhurried morning light.',
    dayMeta: 'Days 02–04',
    locationMeta: 'Ubud Highlands',
    pacingMeta: 'Private Estate',
    image: '/images/travel/bali.jpg',
    imageAlt: 'Mist rising over emerald highland terraces',
    t: 0.28,
    labelPlacement: 'bottom',
    lightLeak: 'radial-gradient(circle at 38% 35%, rgba(212, 163, 89, 0.24), transparent 55%)',
  },
  {
    step: '03',
    label: 'Explore',
    titleBefore: 'Ridges before ',
    titleItalic: 'crowds',
    titleAfter: ' wake.',
    description:
      'Cross granite valleys at first alpenglow with mountain naturalists, or enter ancient stone sanctuaries with regional historians before gates open.',
    dayMeta: 'Days 05–07',
    locationMeta: 'Southern Andes',
    pacingMeta: 'Dawn Access',
    image: '/images/travel/patagonia.jpg',
    imageAlt: 'Granite mountain spires bathed in golden sunrise light',
    t: 0.52,
    labelPlacement: 'top',
    lightLeak: 'radial-gradient(circle at 58% 22%, rgba(204, 152, 74, 0.26), transparent 55%)',
  },
  {
    step: '04',
    label: 'Dine',
    titleBefore: 'Embers beside ',
    titleItalic: 'the tide.',
    titleAfter: '',
    description:
      'Savor wood-fired coastal harvests beneath hurricane lanterns and private multi-vintage tastings inside centuries-old volcanic stone cellars.',
    dayMeta: 'Day 08',
    locationMeta: 'Aegean Caldera',
    pacingMeta: 'Private Chef',
    image: '/images/travel/culinary.jpg',
    imageAlt: 'Candlelit Mediterranean seaside table at dusk',
    t: 0.76,
    labelPlacement: 'bottom',
    lightLeak: 'radial-gradient(circle at 75% 40%, rgba(196, 128, 68, 0.28), transparent 55%)',
  },
  {
    step: '05',
    label: 'Return',
    titleBefore: 'Homeward in ',
    titleItalic: 'grace.',
    titleAfter: '',
    description:
      'Spend your final morning above crisp alpine valleys while luggage transfers, boarding logistics, and onward flights unfold invisibly behind you.',
    dayMeta: 'Days 09–10',
    locationMeta: 'Valais Alps',
    pacingMeta: 'Full Care',
    image: '/images/travel/swiss-alps.jpg',
    imageAlt: 'Quiet alpine peaks at twilight departure',
    t: 0.96,
    labelPlacement: 'top',
    lightLeak: 'radial-gradient(circle at 88% 30%, rgba(176, 141, 87, 0.30), transparent 58%)',
  },
];

// Single source SVG path spanning full width with generous editorial curves
const SVG_WIDTH = 1200;
const SVG_HEIGHT = 210;
const SOURCE_PATH =
  'M 70 125 C 210 35, 310 185, 445 108 C 580 30, 695 182, 835 95 C 945 28, 1040 138, 1130 78';

const DUST_PARTICLES = [
  { left: '12%', top: '24%', size: 2.5, delay: '0s', duration: '9s' },
  { left: '26%', top: '68%', size: 2, delay: '1.5s', duration: '11s' },
  { left: '41%', top: '32%', size: 3, delay: '0.8s', duration: '10s' },
  { left: '57%', top: '76%', size: 2, delay: '2.2s', duration: '12s' },
  { left: '72%', top: '28%', size: 2.5, delay: '1.1s', duration: '9.5s' },
  { left: '86%', top: '62%', size: 2, delay: '2.8s', duration: '10.5s' },
  { left: '19%', top: '48%', size: 1.5, delay: '3.4s', duration: '13s' },
  { left: '64%', top: '46%', size: 2, delay: '0.4s', duration: '11.5s' },
];

interface NodeCoord {
  x: number;
  y: number;
  xPct: number;
  yPct: number;
}

export function RouteMap() {
  const reduced = useReducedMotion();
  const { getLenis } = useSmoothScroll();

  const desktopSectionRef = useRef<HTMLDivElement>(null);
  const mobileSectionRef = useRef<HTMLDivElement>(null);
  const svgContainerRef = useRef<HTMLDivElement>(null);
  const sourcePathRef = useRef<SVGPathElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const markerGroupRef = useRef<SVGGElement>(null);
  const compassRoseRef = useRef<SVGGElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const routeMouseLayerRef = useRef<HTMLDivElement>(null);
  const cardMouseLayerRef = useRef<HTMLDivElement>(null);
  const mobileLineRef = useRef<HTMLDivElement>(null);
  const mobileMarkerRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);

  const [activeChapter, setActiveChapter] = useState(0);
  const [progress, setProgress] = useState(0);
  const [showFinalBeat, setShowFinalBeat] = useState(false);
  const [nodeCoords, setNodeCoords] = useState<NodeCoord[]>(() =>
    // Deterministic fallback before mount measurement
    CHAPTERS.map((c) => ({
      x: 70 + c.t * 1060,
      y: 105,
      xPct: ((70 + c.t * 1060) / SVG_WIDTH) * 100,
      yPct: 50,
    }))
  );

  // Build exact Journey WhatsApp URL using existing buildWhatsAppLink & WHATSAPP_NUMBER
  const journeyWaHref = useMemo(() => {
    const base = buildWhatsAppLink({ type: 'general' }).split('?')[0];
    const message = `Hello ${BRAND_NAME}, I loved the journey you showcase. I'd like to plan my own trip. Could you help me with options and pricing?`;
    return `${base}?text=${encodeURIComponent(message)}`;
  }, []);

  // Mathematically compute node positions directly from SVG source path via getPointAtLength()
  const measurePathGeometry = useCallback(() => {
    const pathEl = sourcePathRef.current;
    if (!pathEl) return;
    const totalLen = pathEl.getTotalLength();
    if (!totalLen) return;

    const computed: NodeCoord[] = CHAPTERS.map((ch) => {
      const pt = pathEl.getPointAtLength(ch.t * totalLen);
      return {
        x: pt.x,
        y: pt.y,
        xPct: (pt.x / SVG_WIDTH) * 100,
        yPct: (pt.y / SVG_HEIGHT) * 100,
      };
    });
    setNodeCoords(computed);
  }, []);

  useEffect(() => {
    measurePathGeometry();
    const container = svgContainerRef.current;
    if (!container || typeof ResizeObserver === 'undefined') return;

    const ro = new ResizeObserver(() => {
      measurePathGeometry();
      ScrollTrigger.refresh();
    });
    ro.observe(container);
    return () => ro.disconnect();
  }, [measurePathGeometry]);

  // Master GSAP ScrollTrigger Timeline (Desktop Pinned + Mobile Vertical Timeline)
  useEffect(() => {
    if (reduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      // Desktop: Pinned 5-viewport-height scrubbed experience
      mm.add('(min-width: 1024px)', () => {
        const triggerEl = desktopSectionRef.current;
        const pathEl = sourcePathRef.current;
        const activeEl = activePathRef.current;
        const markerEl = markerGroupRef.current;
        const roseEl = compassRoseRef.current;
        const headerEl = headerRef.current;

        if (!triggerEl || !pathEl || !activeEl) return;

        const totalLen = pathEl.getTotalLength();
        gsap.set(activeEl, {
          strokeDasharray: totalLen,
          strokeDashoffset: totalLen,
        });

        const proxy = { p: 0 };

        const updateFromProgress = (p: number) => {
          setProgress(p);

          // Derive active chapter across [0..0.88], reserving [0.88..1] for Final Beat settle
          const routeP = Math.min(1, p / 0.88);
          const chapterFloat = routeP * (CHAPTERS.length - 1);
          const nextIdx = Math.min(
            CHAPTERS.length - 1,
            Math.max(0, Math.round(chapterFloat))
          );
          setActiveChapter(nextIdx);
          setShowFinalBeat(p >= 0.86);

          // Scrub solid brass stroke dashoffset
          const startT = CHAPTERS[0].t;
          const endT = CHAPTERS[CHAPTERS.length - 1].t;
          const sampledT = startT + routeP * (endT - startT);
          activeEl.style.strokeDashoffset = String(totalLen * (1 - sampledT));

          // Sample marker position & tangent rotation along the single source path
          if (markerEl) {
            const len = sampledT * totalLen;
            const pt = pathEl.getPointAtLength(len);
            const ptAhead = pathEl.getPointAtLength(Math.min(totalLen, len + 2));
            const ptBehind = pathEl.getPointAtLength(Math.max(0, len - 2));
            const angle =
              (Math.atan2(ptAhead.y - ptBehind.y, ptAhead.x - ptBehind.x) * 180) /
              Math.PI;
            markerEl.setAttribute(
              'transform',
              `translate(${pt.x.toFixed(2)}, ${pt.y.toFixed(2)}) rotate(${angle.toFixed(1)})`
            );
          }

          if (roseEl) {
            roseEl.style.transform = `rotate(${(p * 240).toFixed(1)}deg)`;
          }
        };

        // Initialize at t=0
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
            onUpdate: (self) => {
              updateFromProgress(self.progress);
            },
          },
        });

        scrollTriggerRef.current = tl.scrollTrigger || null;

        tl.to(proxy, { p: 1, ease: 'none', duration: 1 }, 0);

        if (headerEl) {
          tl.to(
            headerEl,
            {
              y: -14,
              scale: 0.96,
              opacity: 0.88,
              duration: 0.18,
              ease: 'power1.out',
            },
            0.05
          );
        }

        return () => {
          scrollTriggerRef.current = null;
        };
      });

      // Mobile & Tablet: Unpinned Vertical Timeline Line & Compass Scrub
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
              end: 'bottom 75%',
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
  }, [reduced]);

  // Subtle desktop mouse parallax on route and chapter card
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (reduced || window.innerWidth < 1024) return;
    const xRatio = e.clientX / window.innerWidth - 0.5;
    const yRatio = e.clientY / window.innerHeight - 0.5;

    if (routeMouseLayerRef.current) {
      routeMouseLayerRef.current.style.transform = `translate3d(${(xRatio * -10).toFixed(1)}px, ${(yRatio * -6).toFixed(1)}px, 0)`;
    }
    if (cardMouseLayerRef.current) {
      cardMouseLayerRef.current.style.transform = `translate3d(${(xRatio * 12).toFixed(1)}px, ${(yRatio * 8).toFixed(1)}px, 0)`;
    }
  };

  // Smooth jump to chapter on desktop when clicking node/label
  const jumpToChapter = (idx: number) => {
    const st = scrollTriggerRef.current;
    if (!st) {
      setActiveChapter(idx);
      return;
    }
    const targetProgress = (idx / (CHAPTERS.length - 1)) * 0.84;
    const targetScrollY = st.start + (st.end - st.start) * targetProgress;
    const lenis = getLenis();
    if (lenis) {
      lenis.scrollTo(targetScrollY, { duration: 1.0 });
    } else {
      window.scrollTo({ top: targetScrollY, behavior: 'smooth' });
    }
  };

  const current = CHAPTERS[activeChapter];

  // Reduced-motion fallback: static, fully visible vertical timeline
  if (reduced) {
    return (
      <section
        aria-label="The Journey — Five chapters of a seamless passage"
        className="relative bg-[#14301F] py-20 text-[#F6F1E7]"
      >
        <div className="mx-auto max-w-5xl px-6">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
            The Journey
          </span>
          <h2 className="font-display mt-3 text-4xl font-light leading-[1.1] sm:text-5xl">
            Five chapters of a <em className="italic text-[#B08D57]">seamless</em> passage.
          </h2>
          <p className="mt-3 max-w-2xl text-base text-[#F6F1E7]/80">
            As you travel from first greeting to final return, our brass compass links every threshold.
          </p>

          <ol className="mt-12 space-y-8 border-l border-[#B08D57]/50 pl-6">
            {CHAPTERS.map((ch) => (
              <li key={ch.step} className="rounded-2xl border border-[#F6F1E7]/15 bg-[#0D2115]/70 p-6">
                <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                  {ch.step} · {ch.label} · {ch.dayMeta}
                </span>
                <h3 className="font-display mt-2 text-2xl font-light">
                  {ch.titleBefore}
                  <em className="italic text-[#B08D57]">{ch.titleItalic}</em>
                  {ch.titleAfter}
                </h3>
                <p className="mt-2 text-sm text-[#F6F1E7]/80">{ch.description}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 text-center">
            <p className="font-display text-3xl font-light">
              Your journey, designed by <em className="italic text-[#B08D57]">us.</em>
            </p>
            <div className="mt-5">
              <MagneticButton href={journeyWaHref} external variant="brass" size="lg">
                Design My Journey
              </MagneticButton>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="The Journey — Five chapters of a seamless passage"
      onMouseMove={handleMouseMove}
      className="relative bg-[#14301F] text-[#F6F1E7]"
    >
      {/* ══════════════════════════════════════════════════
          DESKTOP PINNED CINEMATIC SCENE (1024px+)
      ══════════════════════════════════════════════════ */}
      <div
        ref={desktopSectionRef}
        className="relative hidden h-[100svh] w-full flex-col justify-between overflow-hidden bg-[#14301F] lg:flex"
      >
        {/* z-0: Background Layer — Crossfading Real Photography + Ken Burns + Contours */}
        <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
          {CHAPTERS.map((ch, idx) => {
            const isActive = idx === activeChapter;
            return (
              <div
                key={ch.step}
                className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                  isActive ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <div
                  className="h-full w-full will-change-transform"
                  style={{
                    transform: isActive ? 'scale(1.06)' : 'scale(1.0)',
                    transition: 'transform 8s ease-out',
                  }}
                >
                  <BlurImage
                    src={ch.image}
                    alt={ch.imageAlt}
                    fill
                    priority={idx < 2}
                    loading={idx < 2 ? 'eager' : 'lazy'}
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
              </div>
            );
          })}

          {/* Warm Deep Forest-Green Color Grade & Scrim */}
          <div className="absolute inset-0 bg-[#14301F]/72 mix-blend-multiply" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0D2115]/90 via-[#14301F]/65 to-[#0D2115]/95" />

          {/* Faint Parallax Topographic Contour SVG */}
          <svg
            viewBox="0 0 1440 900"
            className="absolute inset-0 h-full w-full opacity-[0.07] transition-transform duration-700"
            style={{
              transform: `translate3d(0, ${(-progress * 36).toFixed(1)}px, 0)`,
            }}
            aria-hidden="true"
          >
            <path
              d="M -60 220 Q 260 110 580 240 T 1220 180 T 1560 280"
              fill="none"
              stroke="#F6F1E7"
              strokeWidth="1"
            />
            <path
              d="M -40 380 Q 320 260 660 390 T 1300 310 T 1580 420"
              fill="none"
              stroke="#B08D57"
              strokeWidth="1"
            />
            <path
              d="M -80 560 Q 290 460 690 590 T 1280 510 T 1540 620"
              fill="none"
              stroke="#F6F1E7"
              strokeWidth="1"
            />
            <path
              d="M -40 730 Q 380 650 760 760 T 1350 690 T 1560 780"
              fill="none"
              stroke="#B08D57"
              strokeWidth="0.8"
            />
          </svg>
        </div>

        {/* z-10: Paper Grain + Ambient Light Leak + Low-Count Dust Particles */}
        <div
          aria-hidden="true"
          className="grain-overlay pointer-events-none absolute inset-0 z-10 opacity-75"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-all duration-1000"
          style={{ background: current.lightLeak }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 overflow-hidden"
        >
          {DUST_PARTICLES.map((pt, i) => (
            <span
              key={i}
              className="animate-float-gentle absolute rounded-full bg-[#F6F1E7]/35"
              style={{
                left: pt.left,
                top: pt.top,
                width: `${pt.size}px`,
                height: `${pt.size}px`,
                animationDelay: pt.delay,
                animationDuration: pt.duration,
              }}
            />
          ))}
        </div>

        {/* Slow-Rotating Corner Compass Rose */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-10 top-10 z-20 hidden opacity-35 xl:block"
        >
          <svg viewBox="0 0 80 80" className="h-16 w-16 overflow-visible">
            <g ref={compassRoseRef} style={{ transformOrigin: '40px 40px' }}>
              <circle
                cx="40"
                cy="40"
                r="34"
                fill="none"
                stroke="#B08D57"
                strokeWidth="0.8"
                strokeDasharray="3 4"
              />
              <path
                d="M 40 4 L 44 36 L 76 40 L 44 44 L 40 76 L 36 44 L 4 40 L 36 36 Z"
                fill="none"
                stroke="#F6F1E7"
                strokeWidth="0.9"
              />
            </g>
          </svg>
        </div>

        {/* z-40: Normal-Flow Header + Integrated Rolling Counter */}
        <div className="relative z-40 mx-auto w-full max-w-7xl px-10 pt-20">
          <div className="flex items-end justify-between gap-8 border-b border-[#F6F1E7]/15 pb-5">
            <div ref={headerRef} className="flex max-w-2xl flex-col gap-2.5 will-change-transform">
              <div className="font-mono-label flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
                <span className="h-[1px] w-6 bg-[#B08D57]" aria-hidden="true" />
                <span>The Journey</span>
              </div>
              <h2 className="font-display text-[clamp(2.1rem,3.6vw,3.4rem)] font-light leading-[1.1] tracking-[-0.02em] text-[#F6F1E7]">
                Five chapters of a <em className="italic text-[#B08D57]">seamless</em> passage.
              </h2>
              <p className="text-sm leading-relaxed text-[#F6F1E7]/75">
                As you travel from first greeting to final return, our brass compass links every threshold.
              </p>
            </div>

            {/* Integrated Rolling Chapter Counter + Progress Line */}
            <div className="flex shrink-0 items-center gap-5 pb-1">
              <div className="text-right">
                <span className="font-mono-label block text-[9px] uppercase tracking-[0.24em] text-[#F6F1E7]/55">
                  Active Chapter
                </span>
                <div className="mt-1 flex items-center justify-end gap-1.5 font-mono-label text-sm tracking-[0.18em] text-[#B08D57]">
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
                  <span className="text-[#F6F1E7]/45">/ 05</span>
                </div>
              </div>

              <div className="h-12 w-[2px] overflow-hidden rounded-full bg-[#F6F1E7]/15">
                <div
                  className="w-full bg-[#B08D57] transition-[height] duration-150"
                  style={{ height: `${Math.max(12, progress * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* z-20 & z-30: THE ROUTE (Mathematically Aligned Nodes & Labels + Traveler Marker) */}
        <div className="relative z-20 mx-auto my-auto w-full max-w-7xl px-10">
          <div
            ref={routeMouseLayerRef}
            className="transition-transform duration-300 ease-out will-change-transform"
          >
            <div ref={svgContainerRef} className="relative mx-auto aspect-[1200/210] w-full max-w-[1160px]">
              <svg
                viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
                preserveAspectRatio="none"
                className="block h-full w-full overflow-visible"
                aria-hidden="true"
              >
                <defs>
                  <filter id="brassGlow" x="-20%" y="-20%" width="140%" height="140%">
                    <feGaussianBlur stdDeviation="3.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>

                {/* Unvisited Dotted Brass Path */}
                <path
                  ref={sourcePathRef}
                  d={SOURCE_PATH}
                  fill="none"
                  stroke="rgba(246, 241, 231, 0.25)"
                  strokeWidth="1.75"
                  strokeDasharray="4 7"
                />

                {/* Traveled Solid Glowing Brass Path */}
                <path
                  ref={activePathRef}
                  d={SOURCE_PATH}
                  fill="none"
                  stroke="#B08D57"
                  strokeWidth="2.75"
                  strokeLinecap="round"
                  filter="url(#brassGlow)"
                />

                {/* Mathematically Sampled Chapter Nodes */}
                {nodeCoords.map((coord, idx) => {
                  const isCompleted = idx < activeChapter;
                  const isActive = idx === activeChapter;
                  return (
                    <g key={CHAPTERS[idx].step} transform={`translate(${coord.x}, ${coord.y})`}>
                      {isActive && (
                        <circle
                          r="16"
                          fill="rgba(176, 141, 87, 0.22)"
                          className="animate-ping [animation-duration:2.6s]"
                        />
                      )}
                      <circle
                        r={isActive ? 10 : isCompleted ? 8.5 : 6}
                        fill={isActive || isCompleted ? '#B08D57' : '#14301F'}
                        stroke="#F6F1E7"
                        strokeWidth={isActive ? 2.2 : 1.5}
                      />
                      {isCompleted && (
                        <path
                          d="M -3.5 0 L -1 2.8 L 4 -2.8"
                          fill="none"
                          stroke="#14301F"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      )}
                    </g>
                  );
                })}

                {/* Traveler Marker (Refined Brass Paper Plane / Compass Pointer) */}
                <g ref={markerGroupRef} transform={`translate(${nodeCoords[0]?.x || 70}, ${nodeCoords[0]?.y || 125})`}>
                  <circle r="15" fill="rgba(246, 241, 231, 0.14)" />
                  <path
                    d="M 11 0 L -8 -6 L -4 0 L -8 6 Z"
                    fill="#F6F1E7"
                    stroke="#B08D57"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                </g>
              </svg>

              {/* Keyboard-Focusable Chapter Labels Anchored at Exact Node Coordinates */}
              <ol
                aria-label="Journey chapters"
                className="pointer-events-none absolute inset-0"
              >
                {CHAPTERS.map((ch, idx) => {
                  const coord = nodeCoords[idx];
                  const isActive = idx === activeChapter;
                  const isCompleted = idx < activeChapter;
                  const isTop = ch.labelPlacement === 'top';
                  return (
                    <li
                      key={ch.step}
                      style={{
                        left: `${coord.xPct}%`,
                        top: `${coord.yPct}%`,
                      }}
                      className="pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2"
                    >
                      <button
                        type="button"
                        onClick={() => jumpToChapter(idx)}
                        aria-current={isActive ? 'step' : undefined}
                        className={`group flex flex-col items-center whitespace-nowrap rounded-lg px-2.5 py-1 text-center transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                          isTop ? '-translate-y-9' : 'translate-y-9'
                        }`}
                      >
                        <span
                          className={`font-mono-label flex items-center gap-1 text-[10px] uppercase tracking-[0.22em] transition-colors ${
                            isActive
                              ? 'font-semibold text-[#F6F1E7]'
                              : isCompleted
                                ? 'text-[#B08D57]'
                                : 'text-[#F6F1E7]/50 group-hover:text-[#F6F1E7]/85'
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
        </div>

        {/* z-30: Editorial Chapter Card + Final Beat */}
        <div className="relative z-30 mx-auto w-full max-w-7xl px-10 pb-8">
          <div
            ref={cardMouseLayerRef}
            className="grid items-end gap-6 transition-transform duration-300 ease-out will-change-transform lg:grid-cols-12"
          >
            {/* Active Chapter Editorial Card (Glass-free, hairline brass border) */}
            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.step}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                  className="grid items-center gap-6 rounded-2xl border border-[#B08D57]/35 bg-[#0D2115] p-6 shadow-2xl sm:grid-cols-12"
                >
                  <div className="flex flex-col gap-2.5 sm:col-span-9">
                    <div className="flex items-baseline gap-4">
                      <span className="font-display text-4xl font-light leading-none text-[#B08D57]">
                        {current.step}
                      </span>
                      <div className="overflow-hidden pb-[0.15em]">
                        <h3 className="font-display text-3xl font-light leading-[1.1] text-[#F6F1E7]">
                          {current.titleBefore}
                          <em className="italic text-[#B08D57]">{current.titleItalic}</em>
                          {current.titleAfter}
                        </h3>
                      </div>
                    </div>

                    <p className="line-clamp-2 text-sm leading-relaxed text-[#F6F1E7]/80">
                      {current.description}
                    </p>

                    <div className="font-mono-label flex flex-wrap items-center gap-4 pt-1 text-[10px] uppercase tracking-[0.2em] text-[#F6F1E7]/55">
                      <span className="text-[#B08D57]">{current.dayMeta}</span>
                      <span>·</span>
                      <span>{current.locationMeta}</span>
                      <span>·</span>
                      <span>{current.pacingMeta}</span>
                    </div>
                  </div>

                  {/* Round Photo with Clip-Path Reveal */}
                  <div className="flex justify-end sm:col-span-3">
                    <motion.div
                      initial={{ clipPath: 'circle(0% at 50% 50%)' }}
                      animate={{ clipPath: 'circle(50% at 50% 50%)' }}
                      transition={{ duration: 0.65, ease: EASE_EDITORIAL }}
                      className="relative h-28 w-28 overflow-hidden rounded-full border border-[#B08D57]/45"
                    >
                      <BlurImage
                        src={current.image}
                        alt={current.imageAlt}
                        fill
                        sizes="112px"
                        className="object-cover"
                      />
                    </motion.div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Final Beat CTA Column */}
            <div className="flex flex-col items-start justify-end gap-3 rounded-2xl border border-[#F6F1E7]/12 bg-[#0D2115]/75 p-6 lg:col-span-4">
              <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#B08D57]">
                {showFinalBeat ? 'Route Complete' : 'Bespoke Commissioning'}
              </span>
              <p className="font-display text-2xl font-light leading-[1.15] text-[#F6F1E7]">
                Your journey, designed by <em className="italic text-[#B08D57]">us.</em>
              </p>
              <MagneticButton
                href={journeyWaHref}
                external
                variant={showFinalBeat ? 'brass' : 'ivory'}
                size="sm"
                dataCursor="WhatsApp"
              >
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Design My Journey</span>
                </span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>

      {/* ══════════════════════════════════════════════════
          MOBILE & TABLET VERTICAL TIMELINE (< 1024px)
      ══════════════════════════════════════════════════ */}
      <div
        ref={mobileSectionRef}
        className="relative overflow-hidden py-20 lg:hidden"
      >
        <div
          aria-hidden="true"
          className="grain-overlay pointer-events-none absolute inset-0 z-0 opacity-65"
        />

        <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8">
          <div className="flex flex-col gap-3">
            <div className="font-mono-label flex items-center gap-3 text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
              <span className="h-[1px] w-6 bg-[#B08D57]" aria-hidden="true" />
              <span>The Journey</span>
            </div>
            <h2 className="font-display text-[clamp(2.2rem,7vw,3.2rem)] font-light leading-[1.1] tracking-[-0.02em] text-[#F6F1E7]">
              Five chapters of a <em className="italic text-[#B08D57]">seamless</em> passage.
            </h2>
            <p className="text-sm leading-relaxed text-[#F6F1E7]/80 sm:text-base">
              As you travel from first greeting to final return, our brass compass links every threshold.
            </p>
          </div>

          {/* Vertical Timeline with Scrubbed Line & Traveling Compass */}
          <div className="relative mt-12 pl-10 sm:pl-14">
            <div
              aria-hidden="true"
              className="absolute bottom-4 left-4 top-4 w-[1px] bg-[#F6F1E7]/15 sm:left-5"
            />
            <div
              ref={mobileLineRef}
              aria-hidden="true"
              className="absolute bottom-4 left-4 top-4 w-[2px] origin-top bg-[#B08D57] sm:left-5"
            />
            <div
              ref={mobileMarkerRef}
              aria-hidden="true"
              className="absolute left-[7px] top-0 z-20 flex h-5 w-5 items-center justify-center rounded-full border border-[#B08D57] bg-[#14301F] text-[#B08D57] sm:left-[11px]"
            >
              <Compass className="h-3 w-3" />
            </div>

            <ol aria-label="Journey chapters" className="space-y-8">
              {CHAPTERS.map((ch, idx) => (
                <li key={ch.step} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-6 h-3 w-3 rounded-full border-2 border-[#F6F1E7] bg-[#B08D57] sm:-left-[39px]"
                  />

                  <article className="overflow-hidden rounded-2xl border border-[#B08D57]/30 bg-[#0D2115]/85">
                    <div className="relative h-48 w-full overflow-hidden">
                      <BlurImage
                        src={ch.image}
                        alt={ch.imageAlt}
                        fill
                        priority={idx < 2}
                        loading={idx < 2 ? 'eager' : 'lazy'}
                        sizes="(max-width: 768px) 90vw, 600px"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D2115] via-transparent to-transparent" />
                      <span className="font-mono-label absolute left-4 top-4 rounded-full bg-[#14301F]/90 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
                        {ch.step} · {ch.label}
                      </span>
                    </div>

                    <div className="p-5 sm:p-6">
                      <h3 className="font-display text-2xl font-light leading-[1.12] text-[#F6F1E7] sm:text-3xl">
                        {ch.titleBefore}
                        <em className="italic text-[#B08D57]">{ch.titleItalic}</em>
                        {ch.titleAfter}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#F6F1E7]/80">
                        {ch.description}
                      </p>
                      <div className="font-mono-label mt-4 flex flex-wrap gap-3 border-t border-[#F6F1E7]/12 pt-3 text-[10px] uppercase tracking-[0.18em] text-[#F6F1E7]/60">
                        <span className="text-[#B08D57]">{ch.dayMeta}</span>
                        <span>·</span>
                        <span>{ch.locationMeta}</span>
                        <span>·</span>
                        <span>{ch.pacingMeta}</span>
                      </div>
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          </div>

          {/* Mobile Final Beat */}
          <div className="mt-14 rounded-2xl border border-[#B08D57]/35 bg-[#0D2115] p-7 text-center">
            <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#B08D57]">
              Route Complete
            </span>
            <p className="font-display mt-2 text-3xl font-light leading-[1.12]">
              Your journey, designed by <em className="italic text-[#B08D57]">us.</em>
            </p>
            <div className="mt-6">
              <MagneticButton href={journeyWaHref} external variant="brass" size="lg">
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Design My Journey</span>
                </span>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

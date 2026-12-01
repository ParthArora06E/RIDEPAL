'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Flower2,
  LayoutGrid,
  Plane,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import { BRAND_NAME } from '@/config/site';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { EASE_EDITORIAL } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

const HERO_PILLS = [
  { icon: ShieldCheck, label: 'Safe & Secure' },
  { icon: Plane, label: 'Free Cancellation' },
  { icon: UserCheck, label: 'Expert Guides' },
];

const OVERLAY_NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Packages', href: '/packages' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Hero() {
  const reduced = useReducedMotion();
  const [menuOpen, setMenuOpen] = useState(false);

  const heroSectionRef = useRef<HTMLElement>(null);
  const bgPhotoRef = useRef<HTMLDivElement>(null);
  const heroCopyRef = useRef<HTMLDivElement>(null);

  // Outer wrappers driven by scroll progress (translate3d + opacity)
  const backScrollRef = useRef<HTMLDivElement>(null);
  const midScrollRef = useRef<HTMLDivElement>(null);
  const frontScrollRef = useRef<HTMLDivElement>(null);
  const wisp1ScrollRef = useRef<HTMLDivElement>(null);
  const wisp2ScrollRef = useRef<HTMLDivElement>(null);
  const wisp3ScrollRef = useRef<HTMLDivElement>(null);

  // Inner wrappers driven by subtle desktop horizontal idle drift
  const backDriftRef = useRef<HTMLDivElement>(null);
  const midDriftRef = useRef<HTMLDivElement>(null);
  const frontDriftRef = useRef<HTMLDivElement>(null);
  const wisp1DriftRef = useRef<HTMLDivElement>(null);
  const wisp2DriftRef = useRef<HTMLDivElement>(null);
  const wisp3DriftRef = useRef<HTMLDivElement>(null);

  const planHref = buildWhatsAppLink({ type: 'general' });

  useEffect(() => {
    const heroEl = heroSectionRef.current;
    if (!heroEl) return;

    const mm = gsap.matchMedia();

    const setupParallax = (isMobile: boolean) => {
      const factor = isMobile ? 0.5 : 1;
      const tourCatsInner = document.querySelector('#tour-categories > .z-20');
      const tourCatsStamps = document.querySelectorAll('#tour-categories > .z-10');

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: heroEl,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      // Hero background slow scale & downward parallax so fog swallows the frame
      if (bgPhotoRef.current) {
        tl.fromTo(
          bgPhotoRef.current,
          { scale: 1, y: 0, force3D: true },
          {
            scale: isMobile ? 1.06 : 1.12,
            y: 80 * factor,
            ease: 'none',
            force3D: true,
            duration: 1,
          },
          0
        );
      }

      // Hero text stack rises and fades cleanly as clouds crest
      if (heroCopyRef.current) {
        tl.fromTo(
          heroCopyRef.current,
          { y: 0, opacity: 1, force3D: true },
          {
            y: -60 * factor,
            opacity: 0.2,
            ease: 'none',
            force3D: true,
            duration: 1,
          },
          0
        );
      }

      // Multi-speed volumetric cloud layers rising and drifting horizontally
      if (backScrollRef.current) {
        tl.fromTo(
          backScrollRef.current,
          { y: 0, x: 0, force3D: true },
          {
            y: -40 * factor,
            x: -30 * factor,
            ease: 'none',
            force3D: true,
            duration: 1,
          },
          0
        );
      }

      if (midScrollRef.current) {
        tl.fromTo(
          midScrollRef.current,
          { y: 0, x: 0, force3D: true },
          {
            y: -90 * factor,
            x: 40 * factor,
            ease: 'none',
            force3D: true,
            duration: 1,
          },
          0
        );
      }

      if (frontScrollRef.current) {
        tl.fromTo(
          frontScrollRef.current,
          { y: 0, force3D: true },
          {
            y: -160 * factor,
            ease: 'none',
            force3D: true,
            duration: 1,
          },
          0
        );
      }

      // Detached wisps drift laterally in opposite directions and dissolve
      if (wisp1ScrollRef.current) {
        tl.fromTo(
          wisp1ScrollRef.current,
          { x: 0, y: 0, opacity: 0.65, force3D: true },
          {
            x: -80 * factor,
            y: -50 * factor,
            opacity: 0,
            ease: 'none',
            force3D: true,
            duration: 0.9,
          },
          0
        );
      }

      if (wisp2ScrollRef.current) {
        tl.fromTo(
          wisp2ScrollRef.current,
          { x: 0, y: 0, opacity: 0.55, force3D: true },
          {
            x: 80 * factor,
            y: -70 * factor,
            opacity: 0,
            ease: 'none',
            force3D: true,
            duration: 0.9,
          },
          0
        );
      }

      if (wisp3ScrollRef.current) {
        tl.fromTo(
          wisp3ScrollRef.current,
          { x: 0, y: 0, opacity: 0.65, force3D: true },
          {
            x: -80 * factor,
            y: -55 * factor,
            opacity: 0,
            ease: 'none',
            force3D: true,
            duration: 0.9,
          },
          0
        );
      }

      // Next section ("Tour Categories") inner content fades up on pure #FFFFFF backdrop (0px seam)
      if (tourCatsInner) {
        tl.fromTo(
          tourCatsInner,
          { opacity: 0, y: 40 * factor, force3D: true },
          {
            opacity: 1,
            y: 0,
            ease: 'none',
            force3D: true,
            duration: 0.5,
          },
          0.35
        );
      }
      if (tourCatsStamps.length > 0) {
        tl.fromTo(
          tourCatsStamps,
          { opacity: 0 },
          {
            opacity: 0.9,
            ease: 'none',
            duration: 0.5,
          },
          0.35
        );
      }

      // Gentle ambient horizontal fog drift on desktop only
      if (!isMobile) {
        if (backDriftRef.current) {
          gsap.fromTo(
            backDriftRef.current,
            { x: -16, force3D: true },
            {
              x: 16,
              duration: 72,
              ease: 'none',
              repeat: -1,
              yoyo: true,
              force3D: true,
            }
          );
        }
        if (midDriftRef.current) {
          gsap.fromTo(
            midDriftRef.current,
            { x: 20, force3D: true },
            {
              x: -20,
              duration: 64,
              ease: 'none',
              repeat: -1,
              yoyo: true,
              force3D: true,
            }
          );
        }
        if (frontDriftRef.current) {
          gsap.fromTo(
            frontDriftRef.current,
            { x: -14, force3D: true },
            {
              x: 14,
              duration: 84,
              ease: 'none',
              repeat: -1,
              yoyo: true,
              force3D: true,
            }
          );
        }
        if (wisp1DriftRef.current) {
          gsap.fromTo(
            wisp1DriftRef.current,
            { x: -10, force3D: true },
            {
              x: 10,
              duration: 60,
              ease: 'none',
              repeat: -1,
              yoyo: true,
              force3D: true,
            }
          );
        }
        if (wisp2DriftRef.current) {
          gsap.fromTo(
            wisp2DriftRef.current,
            { x: 12, force3D: true },
            {
              x: -12,
              duration: 68,
              ease: 'none',
              repeat: -1,
              yoyo: true,
              force3D: true,
            }
          );
        }
        if (wisp3DriftRef.current) {
          gsap.fromTo(
            wisp3DriftRef.current,
            { x: -12, force3D: true },
            {
              x: 12,
              duration: 76,
              ease: 'none',
              repeat: -1,
              yoyo: true,
              force3D: true,
            }
          );
        }
      }
    };

    mm.add(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
      () => setupParallax(false)
    );

    mm.add(
      '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      () => setupParallax(true)
    );

    mm.add('(prefers-reduced-motion: reduce)', () => {
      const tourCatsInner = document.querySelector('#tour-categories > .z-20');
      if (tourCatsInner) {
        gsap.set(tourCatsInner, { opacity: 1, y: 0, clearProps: 'transform,opacity' });
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={heroSectionRef}
      aria-label="Hero — Travel Beyond the Ordinary"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip overflow-y-hidden bg-[#0D2115] text-[#FFFFFF]"
    >
      {/* Full-Bleed Atmospheric Background Photo (Darkens Slightly Toward Bottom for Cloud Contrast) */}
      <div
        ref={bgPhotoRef}
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/travel/hero-van-forest.jpg"
          alt="Traveler standing atop an expedition van overlooking misty pine mountain ranges at dawn"
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Main Editorial Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0D2115]/68 via-[#14301F]/36 to-[#0D2115]/86"
        />
        {/* Lower Shadow Band Just Above Clouds so White Cumulus Peaks Pop */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[280px] bg-gradient-to-t from-[#0D2115]/88 via-[#0D2115]/48 to-transparent md:h-[440px]"
        />
      </div>

      {/* Transparent Overlaid Header Bar */}
      <header className="relative z-30 mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8 lg:px-10">
        {/* Left: Circular Grid Menu Button + Label */}
        <div className="relative flex items-center gap-3">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="hero-overlay-drawer"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FFFFFF] text-[#14301F] shadow-md transition-transform duration-300 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
          >
            {menuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
          <span className="hidden font-sans text-sm font-medium tracking-wide text-[#FFFFFF] sm:inline">
            Menu
          </span>

          {menuOpen && (
            <nav
              id="hero-overlay-drawer"
              aria-label="Overlay site navigation"
              className="absolute left-0 top-14 z-40 w-52 rounded-2xl border border-[#14301F]/12 bg-[#F6F1E7] p-2 text-[#14301F] shadow-2xl"
            >
              {OVERLAY_NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="block rounded-xl px-4 py-2.5 font-sans text-sm font-medium transition-colors hover:bg-[#EDE4D3]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          )}
        </div>

        {/* Center: Script / Italic Brand Logo Wordmark */}
        <Link
          href="/"
          className="font-display text-3xl italic font-medium tracking-tight text-[#FFFFFF] transition-opacity hover:opacity-85 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] sm:text-4xl"
        >
          {BRAND_NAME.charAt(0) + BRAND_NAME.slice(1).toLowerCase()}
        </Link>

        {/* Right: White Pill "Plan a Trip" with Circular Ivory/Brass Up-Right Arrow */}
        <a
          href={planHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Plan a Trip"
          className="group inline-flex items-center gap-3 rounded-full bg-[#FFFFFF] p-1.5 text-[#14301F] shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] sm:pl-5 sm:pr-1.5"
        >
          <span className="hidden font-sans text-xs font-semibold tracking-wide sm:inline">
            Plan a Trip
          </span>
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#EDE4D3] text-[#14301F] transition-colors duration-300 group-hover:bg-[#B08D57] group-hover:text-[#FFFFFF]"
          >
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
          </span>
        </a>
      </header>

      {/* Centered Hero Copy Stack (Driven by Scroll Parallax on Outer Wrapper) */}
      <div
        ref={heroCopyRef}
        className="relative z-[15] mx-auto flex w-full max-w-4xl flex-1 flex-col items-center justify-center px-6 pb-36 pt-6 text-center will-change-transform sm:pb-44 md:pb-52"
      >
        {/* Soft Cream Pill Badge with Flower Icons on Both Sides */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
          className="inline-flex items-center gap-2 rounded-full bg-[#F6F1E7] px-4 py-1.5 text-xs font-medium tracking-wide text-[#14301F] shadow-md"
        >
          <Flower2 className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
          <span className="font-sans">Crafted Journeys Since 2009</span>
          <Flower2 className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
        </motion.div>

        {/* Big Two-Line Display Headline */}
        <motion.h1
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.08, ease: EASE_EDITORIAL }}
          className="mt-6 font-sans text-[40px] font-semibold leading-[1.03] tracking-[-0.03em] text-[#FFFFFF] md:text-[56px] lg:text-[84px] xl:text-[92px]"
        >
          <span className="block">Travel Beyond</span>
          <span className="block">
            the{' '}
            <em className="font-display italic font-normal text-[#F6F1E7]">
              Ordinary
            </em>
          </span>
        </motion.h1>

        {/* Centered Subtext */}
        <motion.p
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.16, ease: EASE_EDITORIAL }}
          className="mt-5 max-w-[560px] font-sans text-base leading-[1.6] text-[#FFFFFF]/85 sm:text-[20px]"
        >
          Handpicked destinations, curated itineraries, and local expertise so every
          journey feels like it was made just for you.
        </motion.p>

        {/* Row of 3 Translucent Glassmorphism Trust Pills */}
        <motion.ul
          initial={reduced ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.24, ease: EASE_EDITORIAL }}
          aria-label="Service guarantees"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
        >
          {HERO_PILLS.map((pill) => {
            const Icon = pill.icon;
            return (
              <li
                key={pill.label}
                className="inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/25 bg-[#FFFFFF]/14 px-4 py-2 font-sans text-xs font-medium tracking-wide text-[#FFFFFF] backdrop-blur-md sm:text-sm"
              >
                <Icon className="h-3.5 w-3.5 text-[#EDE4D3]" aria-hidden="true" />
                <span>{pill.label}</span>
              </li>
            );
          })}
        </motion.ul>
      </div>

      {/* Volumetric Multi-Layer Cloud & Fog Bank Transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-[1px] z-20 h-[215px] md:h-[370px]"
      >
        {/* Detached Floating Smoke Wisp 1 (Left Wing) */}
        <div
          ref={wisp1ScrollRef}
          className="absolute bottom-[108px] left-[4%] z-10 w-[135px] opacity-65 will-change-transform sm:left-[8%] md:bottom-[205px] md:w-[250px]"
        >
          <div ref={wisp1DriftRef} className="will-change-transform">
            <Image
              src="/clouds/wisp-1.webp"
              alt=""
              width={640}
              height={340}
              loading="eager"
              sizes="(max-width: 767px) 135px, 250px"
              className="h-auto w-full blur-[0.5px]"
            />
          </div>
        </div>

        {/* Detached Floating Smoke Wisp 2 (Center-Right Near Van Front Wheel / Grille) */}
        <div
          ref={wisp2ScrollRef}
          className="absolute bottom-[74px] left-[45%] z-20 w-[115px] opacity-55 will-change-transform sm:left-[47%] md:bottom-[136px] md:w-[210px]"
        >
          <div ref={wisp2DriftRef} className="will-change-transform">
            <Image
              src="/clouds/wisp-2.webp"
              alt=""
              width={560}
              height={300}
              loading="eager"
              sizes="(max-width: 767px) 115px, 210px"
              className="h-auto w-full blur-[0.5px]"
            />
          </div>
        </div>

        {/* Detached Floating Smoke Wisp 3 (Far Right Ridge) */}
        <div
          ref={wisp3ScrollRef}
          className="absolute bottom-[112px] right-[3%] z-10 w-[140px] opacity-65 will-change-transform sm:right-[7%] md:bottom-[215px] md:w-[260px]"
        >
          <div ref={wisp3DriftRef} className="will-change-transform">
            <Image
              src="/clouds/wisp-3.webp"
              alt=""
              width={640}
              height={340}
              loading="eager"
              sizes="(max-width: 767px) 140px, 260px"
              className="h-auto w-full blur-[0.5px]"
            />
          </div>
        </div>

        {/* Layer 1: Back Distant Cumulus Ridge (Higher & Softer Opacity ~0.5) */}
        <div
          ref={backScrollRef}
          className="absolute -left-[9%] bottom-0 z-10 h-[215px] w-[118%] will-change-transform md:h-[370px]"
        >
          <div ref={backDriftRef} className="h-full w-full opacity-50 will-change-transform">
            <Image
              src="/clouds/cloud-back.webp"
              alt=""
              width={2400}
              height={460}
              loading="eager"
              sizes="118vw"
              className="h-full w-full object-cover object-bottom"
            />
          </div>
        </div>

        {/* Layer 2: Middle Volumetric Cumulus Mass (Opacity ~0.8) */}
        <div
          ref={midScrollRef}
          className="absolute -left-[9%] bottom-0 z-20 h-[205px] w-[118%] will-change-transform md:h-[350px]"
        >
          <div ref={midDriftRef} className="h-full w-full opacity-80 will-change-transform">
            <Image
              src="/clouds/cloud-mid.webp"
              alt=""
              width={2400}
              height={460}
              loading="eager"
              sizes="118vw"
              className="h-full w-full object-cover object-bottom"
            />
          </div>
        </div>

        {/* Layer 3: Front Dense Pure-White Foreground Base (+ Attached White Skirt for Scroll Rise) */}
        <div
          ref={frontScrollRef}
          className="absolute -left-[9%] bottom-0 z-30 h-[195px] w-[118%] will-change-transform md:h-[330px]"
        >
          <div ref={frontDriftRef} className="relative h-full w-full will-change-transform">
            <Image
              src="/clouds/cloud-front.webp"
              alt=""
              width={2400}
              height={460}
              loading="eager"
              priority
              sizes="118vw"
              className="h-full w-full object-cover object-bottom"
            />
            {/* Seamless #FFFFFF extension below base so rising -160px scroll leaves 0px gap */}
            <div className="h-[220px] w-full -mt-px bg-[#FFFFFF]" />
          </div>
        </div>
      </div>
    </section>
  );
}

'use client';

import { FormEvent, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, useReducedMotion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AlertCircle,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Compass,
  Loader2,
  Lock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { BRAND_NAME, SITE_INFO } from '@/config/site';
import { useSmoothScroll } from '@/components/core/SmoothScrollProvider';
import { EASE_EDITORIAL } from '@/lib/motion';

const FOOTER_BLUR_DATA_URL =
  'data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAAAQAgCdASoQAAkAAsBMJZACdAD6evc0NSAAAP76BAxfLss1QkghZipOMO2K9kY1+ho2uR5cRnjsmMU0SVrxWZHZ1yplWHPIgAA=';

type CountryCode = 'jp' | 'ma' | 'is';

interface FooterCountryItem {
  code: CountryCode;
  name: string;
  href: string;
}

interface FooterLinkItem {
  label: string;
  href: string;
}

const FOOTER_COUNTRIES: FooterCountryItem[] = [
  { code: 'jp', name: 'Japan', href: '/packages' },
  { code: 'ma', name: 'Morocco', href: '/destinations/morocco' },
  { code: 'is', name: 'Iceland', href: '/destinations/iceland' },
];

const FOOTER_PAGES_LINKS: FooterLinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Tours', href: '/packages' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Contact', href: '/contact' },
];

const FOOTER_UTILITY_LINKS: FooterLinkItem[] = [
  { label: 'Cultural Journeys', href: '/packages?type=Cultural%20Journey' },
  { label: 'Wellness Retreats', href: '/packages?type=Wellness%20Retreat' },
  { label: 'Island Escapes', href: '/packages?type=Island%20Holiday' },
  { label: 'Concierge Desk', href: '/contact' },
];

const FOOTER_LEGAL_LINKS: FooterLinkItem[] = [
  { label: 'Privacy', href: '/contact#privacy' },
  { label: 'Terms', href: '/contact#terms' },
  { label: 'Cookies', href: '/contact#cookies' },
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

gsap.registerPlugin(ScrollTrigger);

function CountryFlagIcon({ code }: { code: CountryCode }) {
  if (code === 'jp') {
    return (
      <svg
        viewBox="0 0 20 20"
        className="h-4 w-4 shrink-0 rounded-full ring-1 ring-[#FFFFFF]/25"
        aria-hidden="true"
      >
        <rect width="20" height="20" fill="#FFFFFF" />
        <circle cx="10" cy="10" r="4.8" fill="#BC002D" />
      </svg>
    );
  }
  if (code === 'ma') {
    return (
      <svg
        viewBox="0 0 20 20"
        className="h-4 w-4 shrink-0 rounded-full ring-1 ring-[#FFFFFF]/25"
        aria-hidden="true"
      >
        <rect width="20" height="20" fill="#C1272D" />
        <path
          d="M10 5.5 L11.1 9 H14.8 L11.8 11.1 L12.9 14.5 L10 12.4 L7.1 14.5 L8.2 11.1 L5.2 9 H8.9 Z"
          fill="none"
          stroke="#006233"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4 shrink-0 rounded-full ring-1 ring-[#FFFFFF]/25"
      aria-hidden="true"
    >
      <rect width="20" height="20" fill="#02529C" />
      <path d="M7 0 V20 M0 10 H20" stroke="#FFFFFF" strokeWidth="4" />
      <path d="M7 0 V20 M0 10 H20" stroke="#DC1E35" strokeWidth="2" />
    </svg>
  );
}

function FooterBrandLogo() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-3 rounded-full py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#B08D57]/55 bg-[#FFFFFF]/10 backdrop-blur-sm transition-transform duration-500 group-hover:rotate-45">
        <Compass className="h-4 w-4 text-[#D6B67E]" aria-hidden="true" />
      </span>
      <span className="font-display text-3xl italic font-normal tracking-[0.04em] text-[#FFFFFF]">
        {BRAND_NAME.charAt(0) + BRAND_NAME.slice(1).toLowerCase()}
      </span>
    </Link>
  );
}

function InstagramSocialIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <rect x="2.75" y="2.75" width="14.5" height="14.5" rx="4.2" />
      <circle cx="10" cy="10" r="3.4" />
      <circle cx="14.2" cy="5.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

function YoutubeSocialIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M17.8 6.2a2.2 2.2 0 0 0-1.55-1.56C14.88 4.25 10 4.25 10 4.25s-4.88 0-6.25.39A2.2 2.2 0 0 0 2.2 6.2C1.83 7.58 1.83 10 1.83 10s0 2.42.37 3.8a2.2 2.2 0 0 0 1.55 1.56c1.37.39 6.25.39 6.25.39s4.88 0 6.25-.39a2.2 2.2 0 0 0 1.55-1.56c.37-1.38.37-3.8.37-3.8s0-2.42-.37-3.8ZM8.3 12.4V7.6l4.2 2.4-4.2 2.4Z" />
    </svg>
  );
}

function XSocialIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M15.2 2.5h2.7l-5.9 6.8 6.9 8.2h-5.4l-4.2-5.5-4.8 5.5H1.8l6.3-7.2L1.5 2.5h5.5l3.8 5 4.4-5Zm-.9 13.5h1.5L6.1 4H4.5l9.8 12Z" />
    </svg>
  );
}

function PinterestSocialIcon() {
  return (
    <svg viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor" aria-hidden="true">
      <path d="M10.2 2C5.8 2 3.2 4.8 3.2 7.9c0 1.8.8 3.4 2.1 4 .2.1.3 0 .4-.2l.3-1.1c0-.2 0-.3-.1-.5-.5-.6-.8-1.4-.8-2.3 0-2.6 2-5 5.3-5 2.9 0 4.6 1.8 4.6 4.3 0 3.2-1.5 5.6-3.6 5.6-1.1 0-1.9-.9-1.7-2.1.3-1.4.9-2.8.9-3.8 0-.9-.5-1.6-1.5-1.6-1.2 0-2.1 1.2-2.1 2.8 0 1 .3 1.7.3 1.7l-1.3 5.5c-.3 1.3-.1 3-.1 3.2 0 .1.1.1.2 0 .2-.2 1.8-2.3 2.2-3.9l.8-2.9c.4.8 1.6 1.5 2.9 1.5 3.8 0 6.5-3.4 6.5-7.7C18.5 5 15.1 2 10.2 2Z" />
    </svg>
  );
}

const FOOTER_SOCIALS = [
  { label: 'Follow us on Instagram', href: SITE_INFO.socials.instagram, icon: InstagramSocialIcon },
  { label: 'Follow us on X', href: 'https://x.com', icon: XSocialIcon },
  { label: 'Subscribe on YouTube', href: SITE_INFO.socials.youtube, icon: YoutubeSocialIcon },
  { label: 'Follow us on Pinterest', href: SITE_INFO.socials.pinterest, icon: PinterestSocialIcon },
];

export function Footer() {
  const pathname = usePathname();
  const reduced = Boolean(useReducedMotion());
  const { getLenis } = useSmoothScroll();

  const footerRef = useRef<HTMLElement>(null);
  const bgPhotoScrollRef = useRef<HTMLDivElement>(null);
  const palmHazeScrollRef = useRef<HTMLDivElement>(null);

  const fogBackScrollRef = useRef<HTMLDivElement>(null);
  const fogMidScrollRef = useRef<HTMLDivElement>(null);
  const fogFrontScrollRef = useRef<HTMLDivElement>(null);
  const tuft1ScrollRef = useRef<HTMLDivElement>(null);
  const tuft2ScrollRef = useRef<HTMLDivElement>(null);
  const tuft3ScrollRef = useRef<HTMLDivElement>(null);

  const fogBackDriftRef = useRef<HTMLDivElement>(null);
  const fogMidDriftRef = useRef<HTMLDivElement>(null);
  const fogFrontDriftRef = useRef<HTMLDivElement>(null);
  const tuft1DriftRef = useRef<HTMLDivElement>(null);
  const tuft2DriftRef = useRef<HTMLDivElement>(null);
  const tuft3DriftRef = useRef<HTMLDivElement>(null);

  const newsletterHeadingRef = useRef<HTMLHeadingElement>(null);
  const newsletterFormRef = useRef<HTMLFormElement>(null);
  const newsletterCaptionRef = useRef<HTMLParagraphElement>(null);

  const [email, setEmail] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl) return;

    const mm = gsap.matchMedia();

    const setupFogScene = (isMobile: boolean) => {
      const factor = isMobile ? 0.5 : 1;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: footerEl,
          start: 'top bottom',
          end: 'top 20%',
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      // Photo scales down slowly (1.15 -> 1.0) & rises upward out of the mist
      if (bgPhotoScrollRef.current) {
        tl.fromTo(
          bgPhotoScrollRef.current,
          { scale: isMobile ? 1.08 : 1.15, y: 60 * factor, force3D: true },
          { scale: 1, y: 0, ease: 'none', force3D: true, duration: 1 },
          0
        );
      }

      // Fog lifts & parts cleanly at differential parallax speeds
      if (fogBackScrollRef.current) {
        tl.fromTo(
          fogBackScrollRef.current,
          { y: 0, x: 0, opacity: 0.5, force3D: true },
          {
            y: -30 * factor,
            x: -40 * factor,
            opacity: 0.3,
            ease: 'none',
            force3D: true,
            duration: 1,
          },
          0
        );
      }

      if (fogMidScrollRef.current) {
        tl.fromTo(
          fogMidScrollRef.current,
          { y: 0, x: 0, force3D: true },
          {
            y: -80 * factor,
            x: 50 * factor,
            ease: 'none',
            force3D: true,
            duration: 1,
          },
          0
        );
      }

      if (fogFrontScrollRef.current) {
        tl.fromTo(
          fogFrontScrollRef.current,
          { y: 0, force3D: true },
          { y: -140 * factor, ease: 'none', force3D: true, duration: 1 },
          0
        );
      }

      // Cotton tufts drift in opposite directions, sink slightly & soften
      if (tuft1ScrollRef.current) {
        tl.fromTo(
          tuft1ScrollRef.current,
          { x: 0, y: 0, opacity: 1, force3D: true },
          {
            x: 70 * factor,
            y: 30 * factor,
            opacity: 0.4,
            ease: 'none',
            force3D: true,
            duration: 1,
          },
          0
        );
      }

      if (tuft2ScrollRef.current) {
        tl.fromTo(
          tuft2ScrollRef.current,
          { x: 0, y: 0, opacity: 1, force3D: true },
          {
            x: -70 * factor,
            y: 30 * factor,
            opacity: 0.4,
            ease: 'none',
            force3D: true,
            duration: 1,
          },
          0
        );
      }

      if (tuft3ScrollRef.current) {
        tl.fromTo(
          tuft3ScrollRef.current,
          { x: 0, y: 0, opacity: 1, force3D: true },
          {
            x: 70 * factor,
            y: 30 * factor,
            opacity: 0.4,
            ease: 'none',
            force3D: true,
            duration: 1,
          },
          0
        );
      }

      // Frosted palm haze veil fades from 0.9 to 0.2 revealing sharp silhouette
      if (palmHazeScrollRef.current) {
        tl.fromTo(
          palmHazeScrollRef.current,
          { opacity: 0.9, y: 0, force3D: true },
          { opacity: 0.2, y: -25 * factor, ease: 'none', force3D: true, duration: 1 },
          0
        );
      }

      // Newsletter heading, form pill, and caption fade up staggered as fog clears
      if (newsletterHeadingRef.current) {
        tl.fromTo(
          newsletterHeadingRef.current,
          { opacity: 0, y: 40 * factor, force3D: true },
          { opacity: 1, y: 0, ease: 'none', force3D: true, duration: 0.55 },
          0.32
        );
      }
      if (newsletterFormRef.current) {
        tl.fromTo(
          newsletterFormRef.current,
          { opacity: 0, y: 40 * factor, force3D: true },
          { opacity: 1, y: 0, ease: 'none', force3D: true, duration: 0.52 },
          0.42
        );
      }
      if (newsletterCaptionRef.current) {
        tl.fromTo(
          newsletterCaptionRef.current,
          { opacity: 0, y: 40 * factor, force3D: true },
          { opacity: 1, y: 0, ease: 'none', force3D: true, duration: 0.48 },
          0.50
        );
      }

      // Gentle ambient horizontal drift on desktop (60-90s loop, opposite directions)
      if (!isMobile) {
        if (fogBackDriftRef.current) {
          gsap.fromTo(
            fogBackDriftRef.current,
            { x: -16, force3D: true },
            { x: 16, duration: 74, ease: 'none', repeat: -1, yoyo: true, force3D: true }
          );
        }
        if (fogMidDriftRef.current) {
          gsap.fromTo(
            fogMidDriftRef.current,
            { x: 20, force3D: true },
            { x: -20, duration: 64, ease: 'none', repeat: -1, yoyo: true, force3D: true }
          );
        }
        if (fogFrontDriftRef.current) {
          gsap.fromTo(
            fogFrontDriftRef.current,
            { x: -14, force3D: true },
            { x: 14, duration: 86, ease: 'none', repeat: -1, yoyo: true, force3D: true }
          );
        }
        if (tuft1DriftRef.current) {
          gsap.fromTo(
            tuft1DriftRef.current,
            { x: -12, force3D: true },
            { x: 12, duration: 68, ease: 'none', repeat: -1, yoyo: true, force3D: true }
          );
        }
        if (tuft2DriftRef.current) {
          gsap.fromTo(
            tuft2DriftRef.current,
            { x: 14, force3D: true },
            { x: -14, duration: 78, ease: 'none', repeat: -1, yoyo: true, force3D: true }
          );
        }
        if (tuft3DriftRef.current) {
          gsap.fromTo(
            tuft3DriftRef.current,
            { x: -10, force3D: true },
            { x: 10, duration: 60, ease: 'none', repeat: -1, yoyo: true, force3D: true }
          );
        }
      }
    };

    mm.add(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
      () => setupFogScene(false)
    );

    mm.add(
      '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      () => setupFogScene(true)
    );

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set(
        [newsletterHeadingRef.current, newsletterFormRef.current, newsletterCaptionRef.current],
        { opacity: 1, y: 0, clearProps: 'transform,opacity' }
      );
      if (bgPhotoScrollRef.current) {
        gsap.set(bgPhotoScrollRef.current, { scale: 1, y: 0, clearProps: 'transform' });
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;

    // Quietly ignore automated honeypot submissions
    if (honeypot.trim().length > 0) {
      setStatus('success');
      setFeedback("You're in! Check your inbox.");
      return;
    }

    const trimmed = email.trim();
    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus('error');
      setFeedback('Please enter a valid email.');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      // TODO: Connect to real newsletter API route (/api/newsletter, Resend, Mailchimp, or ConvertKit)
      await new Promise((resolve) => setTimeout(resolve, 650));
      setStatus('success');
      setFeedback("You're in! Check your inbox.");
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Something went wrong. Please try again.');
    }
  };

  const handleBackToTop = () => {
    const lenis = getLenis();
    if (lenis && !reduced) {
      lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative overflow-x-clip overflow-y-hidden bg-[#0A1A13] pt-44 text-[#F6F1E7] sm:pt-56 lg:pt-64"
    >
      {/* Full-Bleed Sunset Beach Background Photo (Reverse Parallax + Warm Dark Contrast) */}
      <div
        ref={bgPhotoScrollRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/travel/footer-sunset-beach.webp"
          alt="Coconut palms silhouetted beside gentle twilight waves under a warm sunset sky"
          fill
          loading="lazy"
          placeholder="blur"
          blurDataURL={FOOTER_BLUR_DATA_URL}
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Warm Atmospheric Tint Behind Fog Zone So White Vapor Reads Clearly */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-[1] h-[340px] bg-gradient-to-b from-[#2A190D]/42 via-[#1E130B]/18 to-transparent md:h-[540px]"
      />

      {/* Layered Dark Scrim for Strong WCAG AA Readability Over Sunset Highlights */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-b from-[#091812]/10 via-[#091812]/52 to-[#06110D]/88"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-[58%] bg-gradient-to-t from-[#050E0A]/92 via-[#07140F]/68 to-transparent"
      />

      {/* Left-Center Palm Crown Frosted Mist Veil (Clears from 0.9 to 0.2 on Scroll) */}
      <div
        ref={palmHazeScrollRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-[2%] top-[52px] z-[3] w-[220px] opacity-90 will-change-transform sm:left-[4%] md:top-[95px] md:w-[430px]"
      >
        <Image
          src="/fog/palm-haze.webp"
          alt=""
          width={800}
          height={480}
          loading="lazy"
          sizes="(max-width: 767px) 220px, 430px"
          className="h-auto w-full"
        />
      </div>

      {/* Multi-Layer Photographic White/Ivory Fog Dissolve Anchored -1px at Section Top */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -top-[1px] z-[4] h-[220px] md:h-[440px]"
      >
        {/* Multi-Stop Eased Underlay (Matching Site Ivory Canvas --bg-ivory) */}
        <div
          className="absolute inset-x-0 top-0 h-[140px] md:h-[270px]"
          style={{
            background:
              'linear-gradient(to bottom, #F6F1E7 0%, rgba(246, 241, 231, 0.94) 18%, rgba(246, 241, 231, 0.72) 42%, rgba(246, 241, 231, 0.34) 70%, rgba(246, 241, 231, 0) 100%)',
          }}
        />

        {/* Layer 1: Back High Soft Haze (Opacity 0.5 -> 0.3) */}
        <div
          ref={fogBackScrollRef}
          className="absolute -left-[8%] top-0 z-10 h-[220px] w-[116%] opacity-50 will-change-transform md:h-[440px]"
        >
          <div ref={fogBackDriftRef} className="h-full w-full will-change-transform">
            <Image
              src="/fog/fog-back.webp"
              alt=""
              width={2400}
              height={520}
              loading="lazy"
              sizes="116vw"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Layer 2: Mid Wavy Irregular Fog Body (Opacity 0.85) */}
        <div
          ref={fogMidScrollRef}
          className="absolute -left-[8%] top-0 z-20 h-[215px] w-[116%] opacity-85 will-change-transform md:h-[430px]"
        >
          <div ref={fogMidDriftRef} className="h-full w-full will-change-transform">
            <Image
              src="/fog/fog-mid.webp"
              alt=""
              width={2400}
              height={520}
              loading="lazy"
              sizes="116vw"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>

        {/* Drooping Cottony Cloud Tuft Right-of-Center (tuft-1) */}
        <div
          ref={tuft1ScrollRef}
          className="absolute left-[50%] top-[52px] z-20 w-[180px] will-change-transform md:left-[54%] md:top-[92px] md:w-[390px]"
        >
          <div ref={tuft1DriftRef} className="will-change-transform">
            <Image
              src="/fog/tuft-1.webp"
              alt=""
              width={720}
              height={460}
              loading="lazy"
              sizes="(max-width: 767px) 180px, 390px"
              className="h-auto w-full"
            />
          </div>
        </div>

        {/* Broken Trailing Mist Wisps Below Main Tuft (tuft-2) */}
        <div
          ref={tuft2ScrollRef}
          className="absolute left-[56%] top-[108px] z-20 w-[135px] will-change-transform md:left-[58%] md:top-[205px] md:w-[270px]"
        >
          <div ref={tuft2DriftRef} className="will-change-transform">
            <Image
              src="/fog/tuft-2.webp"
              alt=""
              width={540}
              height={320}
              loading="lazy"
              sizes="(max-width: 767px) 135px, 270px"
              className="h-auto w-full opacity-85"
            />
          </div>
        </div>

        {/* Thinner Upper-Right Horizon Sky Wisps (tuft-3) */}
        <div
          ref={tuft3ScrollRef}
          className="absolute right-[4%] top-[52px] z-20 w-[160px] will-change-transform md:right-[6%] md:top-[105px] md:w-[340px]"
        >
          <div ref={tuft3DriftRef} className="will-change-transform">
            <Image
              src="/fog/tuft-3.webp"
              alt=""
              width={680}
              height={320}
              loading="lazy"
              sizes="(max-width: 767px) 160px, 340px"
              className="h-auto w-full"
            />
          </div>
        </div>

        {/* Layer 3: Front Dense Pure-Ivory Top Dissolve (Lifts -140px on Scroll) */}
        <div
          ref={fogFrontScrollRef}
          className="absolute -left-[8%] top-0 z-30 h-[210px] w-[116%] will-change-transform md:h-[420px]"
        >
          <div ref={fogFrontDriftRef} className="relative h-full w-full will-change-transform">
            <div className="pointer-events-none absolute inset-x-0 -top-[120px] h-[122px] bg-[#F6F1E7]" />
            <Image
              src="/fog/fog-front.webp"
              alt=""
              width={2400}
              height={520}
              loading="lazy"
              sizes="116vw"
              className="h-full w-full object-cover object-top"
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        {/* Centered Editorial Newsletter Capture Block (Staggered Scroll Fade-Up) */}
        <div className="mx-auto flex max-w-2xl flex-col items-center pb-20 pt-8 text-center sm:pb-24 lg:pb-28">
          <h2
            ref={newsletterHeadingRef}
            className="font-sans text-[40px] font-semibold leading-[1.05] tracking-[-0.025em] text-[#FFFFFF] [text-shadow:0_4px_24px_rgba(4,12,9,0.55)] will-change-transform sm:text-[54px] lg:text-[68px] xl:text-[76px]"
          >
            <span className="block">Get Travel Ideas</span>
            <span className="block">
              <em className="font-display italic font-normal text-[#F6F1E7]">
                Delivered
              </em>{' '}
              Monthly
            </span>
          </h2>

          {/* Pill Newsletter Form (Stacks on Mobile, Unified Pill on md+) */}
          <form
            ref={newsletterFormRef}
            onSubmit={handleSubmit}
            noValidate
            className="mt-8 w-full max-w-[540px] will-change-transform"
          >
            {/* Hidden Honeypot Anti-Bot Field */}
            <input
              type="text"
              name="website"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />

            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>

            <div className="flex flex-col gap-3 md:flex-row md:items-center md:gap-2 md:rounded-full md:bg-[#FFFFFF]/95 md:p-1.5 md:pl-6 md:ring-1 md:ring-[#FFFFFF]/45 md:backdrop-blur-md md:shadow-[0_18px_48px_rgba(4,12,9,0.4)] md:focus-within:ring-2 md:focus-within:ring-[#B08D57]">
              <input
                id="newsletter-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status !== 'idle') setStatus('idle');
                }}
                disabled={status === 'loading'}
                placeholder="Enter your email address"
                className="h-[56px] w-full rounded-full bg-[#FFFFFF]/95 px-6 font-sans text-sm text-[#14301F] placeholder:text-[#68706A] shadow-[0_12px_32px_rgba(4,12,9,0.28)] ring-1 ring-[#FFFFFF]/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] disabled:opacity-65 md:h-[52px] md:flex-1 md:rounded-none md:bg-transparent md:px-0 md:shadow-none md:ring-0 md:focus-visible:ring-0"
              />

              <button
                type="submit"
                disabled={status === 'loading'}
                className="group/sub inline-flex h-[52px] w-full shrink-0 items-center justify-center gap-2 rounded-full bg-[#14301F] px-7 font-sans text-sm font-semibold text-[#F6F1E7] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1E462E] active:translate-y-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF] disabled:cursor-not-allowed disabled:opacity-60 md:w-auto"
              >
                {status === 'loading' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Subscribing...</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe now</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover/sub:translate-x-1"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
            </div>

            {/* Live Accessible Feedback Region */}
            <div aria-live="polite" className="min-h-[24px] pt-2.5 text-center">
              {status === 'success' && (
                <p className="inline-flex items-center gap-1.5 rounded-full bg-[#14301F]/85 px-3.5 py-1 text-xs font-medium text-[#ECD19D] backdrop-blur-sm">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              )}
              {status === 'error' && (
                <p className="inline-flex items-center gap-1.5 rounded-full bg-[#5C1A16]/90 px-3.5 py-1 text-xs font-medium text-[#FFE6E2] backdrop-blur-sm">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{feedback}</span>
                </p>
              )}
            </div>
          </form>

          <p
            ref={newsletterCaptionRef}
            className="mt-1 inline-flex items-center gap-2 font-sans text-[13px] text-[#FFFFFF]/80 will-change-transform sm:text-sm"
          >
            <Lock className="h-3.5 w-3.5 text-[#ECD19D]" aria-hidden="true" />
            <span>Join 12,000+ travelers · Unsubscribe anytime</span>
          </p>
        </div>

        {/* Main 4-Column Editorial Footer (1.4fr Brand + Three 1fr Columns) */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
          className="grid grid-cols-1 gap-10 border-t border-[#FFFFFF]/18 pb-14 pt-12 md:grid-cols-2 md:gap-12 xl:grid-cols-[1.4fr_1fr_1fr_1fr] xl:gap-14"
        >
          {/* Brand Column */}
          <div className="md:col-span-2 xl:col-span-1">
            <FooterBrandLogo />

            <p className="mt-4 max-w-[36ch] font-sans text-base leading-[1.6] text-[#F6F1E7]/85">
              Curating world-class journeys for curious, intentional travelers since 2009. Every trip is a story worth telling.
            </p>

            {/* Glass Country Chips Linking to Territory Guides */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {FOOTER_COUNTRIES.map((country) => (
                <Link
                  key={country.code}
                  href={country.href}
                  className="inline-flex items-center gap-2 rounded-full border border-[#FFFFFF]/20 bg-[#FFFFFF]/10 px-3.5 py-1.5 font-sans text-xs font-medium text-[#F6F1E7] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B08D57]/75 hover:bg-[#FFFFFF]/18 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                >
                  <CountryFlagIcon code={country.code} />
                  <span>{country.name}</span>
                </Link>
              ))}
            </div>

            {/* 40px Circular Social Glass Buttons */}
            <div className="mt-6 flex items-center gap-2.5" aria-label="Social media">
              {FOOTER_SOCIALS.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/20 bg-[#FFFFFF]/10 text-[#F6F1E7] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B08D57]/75 hover:bg-[#B08D57]/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                  >
                    <Icon />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Pages + Utility Wrapper: Side-by-Side 2-Col on Mobile, Individual Grid Columns on Tablet+ */}
          <div className="grid grid-cols-2 gap-8 md:contents">
            <nav aria-label="Footer pages">
              <h3 className="mb-4 border-b border-dashed border-[#FFFFFF]/25 pb-3 font-display text-[22px] italic font-normal text-[#FFFFFF] sm:text-[24px]">
                Pages
              </h3>
              <ul className="space-y-3">
                {FOOTER_PAGES_LINKS.map((item) => {
                  const isActive =
                    item.href === '/'
                      ? pathname === '/'
                      : pathname.startsWith(item.href);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        className={`hover-underline inline-block font-sans text-base transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                          isActive
                            ? 'font-medium text-[#ECD19D]'
                            : 'text-[#F6F1E7]/75 hover:text-[#FFFFFF]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <nav aria-label="Footer utility links">
              <h3 className="mb-4 border-b border-dashed border-[#FFFFFF]/25 pb-3 font-display text-[22px] italic font-normal text-[#FFFFFF] sm:text-[24px]">
                Utility
              </h3>
              <ul className="space-y-3">
                {FOOTER_UTILITY_LINKS.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        aria-current={isActive ? 'page' : undefined}
                        className={`hover-underline inline-block font-sans text-base transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                          isActive
                            ? 'font-medium text-[#ECD19D]'
                            : 'text-[#F6F1E7]/75 hover:text-[#FFFFFF]'
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Contact Info Column */}
          <div>
            <h3 className="mb-4 border-b border-dashed border-[#FFFFFF]/25 pb-3 font-display text-[22px] italic font-normal text-[#FFFFFF] sm:text-[24px]">
              Contact Info
            </h3>
            <div className="space-y-3.5 font-sans text-base text-[#F6F1E7]/80">
              <address className="flex items-start gap-2.5 not-italic leading-relaxed">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#D6B67E]" aria-hidden="true" />
                <span>{SITE_INFO.address}</span>
              </address>

              <p>
                <a
                  href={`tel:${SITE_INFO.phone.replace(/[^+\d]/g, '')}`}
                  className="hover-underline inline-flex items-center gap-2.5 whitespace-nowrap text-[#F6F1E7]/80 transition-colors hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#D6B67E]" aria-hidden="true" />
                  <span>{SITE_INFO.phone}</span>
                </a>
              </p>

              <p>
                <a
                  href={`mailto:${SITE_INFO.email}`}
                  className="hover-underline inline-flex items-center gap-2.5 break-all text-[#F6F1E7]/80 transition-colors hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] sm:break-normal"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#D6B67E]" aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </p>
            </div>
          </div>
        </motion.div>

        {/* Bottom Legal Bar & Back to Top */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#FFFFFF]/18 py-7 text-center font-sans text-xs text-[#F6F1E7]/72 md:flex-row md:text-left">
          <p>
            © {currentYear} {BRAND_NAME.charAt(0) + BRAND_NAME.slice(1).toLowerCase()}. All rights reserved.
          </p>

          <nav aria-label="Legal" className="flex flex-wrap items-center justify-center gap-6">
            {FOOTER_LEGAL_LINKS.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="hover-underline text-[#F6F1E7]/75 transition-colors hover:text-[#FFFFFF] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#FFFFFF]/25 bg-[#FFFFFF]/10 text-[#F6F1E7] backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B08D57] hover:bg-[#B08D57] hover:text-[#0D2115] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}

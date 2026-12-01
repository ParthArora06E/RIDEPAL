'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Compass, Menu, MessageCircle, X } from 'lucide-react';
import { BRAND_NAME, SITE_INFO } from '@/config/site';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { EASE_EDITORIAL } from '@/lib/motion';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Destinations', href: '/destinations' },
  { label: 'Packages', href: '/packages' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export function Navbar() {
  const pathname = usePathname();
  const isHomePage = pathname === '/';
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(!isHomePage);
  const [mobileOpen, setMobileOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  // Destination detail has a dark full-bleed photo hero; top transparent navbar uses light text there until scrolled
  const isDarkHeroRoute =
    pathname.startsWith('/destinations/') && pathname !== '/destinations';

  const whatsappHref = buildWhatsAppLink({ type: 'general' });

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      const heroThreshold = window.innerHeight * 0.78;
      setPastHero(!isHomePage || currentY > heroThreshold);
      setScrolled(currentY > 40);
      if (currentY > 140 && currentY > lastY && !mobileOpen) {
        setHidden(true);
      } else if (currentY < lastY || currentY <= 140) {
        setHidden(false);
      }
      lastY = currentY;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHomePage, mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const useLightTextAtTop = !scrolled && isDarkHeroRoute;
  const hideHeader = hidden || (isHomePage && !pastHero && !mobileOpen);
  const showCreamBar = scrolled || (!isDarkHeroRoute && !isHomePage);

  return (
    <>
      <motion.header
        initial={false}
        animate={{ y: hideHeader ? -110 : 0 }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
        aria-hidden={hideHeader}
        className={`fixed left-0 right-0 top-0 z-40 transition-colors duration-400 ${
          hideHeader ? 'pointer-events-none' : ''
        } ${
          showCreamBar
            ? 'border-b border-[#14301F]/12 bg-[#F6F1E7]/94 text-[#14301F] backdrop-blur-md'
            : useLightTextAtTop
              ? 'bg-gradient-to-b from-[#0D2115]/65 to-transparent text-[#F6F1E7]'
              : 'bg-transparent text-[#14301F]'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10"
        >
          <Link
            href="/"
            className="group flex items-center gap-2.5 rounded-full py-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
          >
            <Compass
              className="h-5 w-5 text-[#B08D57] transition-transform duration-500 group-hover:rotate-45"
              aria-hidden="true"
            />
            <span className="font-display text-xl font-semibold tracking-[0.24em]">
              {BRAND_NAME}
            </span>
          </Link>

          <ul className="hidden items-center gap-5 md:flex lg:gap-8">
            {NAV_LINKS.map((item) => {
              const active =
                item.href === '/'
                  ? pathname === '/'
                  : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`hover-underline relative flex flex-col items-center rounded-sm py-1 text-[11px] font-medium uppercase tracking-[0.2em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] ${
                      active
                        ? 'text-[#B08D57]'
                        : useLightTextAtTop
                          ? 'text-[#F6F1E7]/90 hover:text-white'
                          : 'text-[#14301F]/80 hover:text-[#14301F]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {active && (
                      <motion.span
                        layoutId="navbar-active-indicator"
                        aria-hidden="true"
                        className="absolute -bottom-1.5 flex items-center gap-1"
                      >
                        <span className="h-[1.5px] w-4 rounded-full bg-[#B08D57]" />
                        <span className="h-1 w-1 rounded-full bg-[#B08D57]" />
                      </motion.span>
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              data-magnetic
              data-cursor="WhatsApp"
              className={`hidden whitespace-nowrap shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] sm:inline-flex lg:px-5 ${
                useLightTextAtTop
                  ? 'bg-[#F6F1E7] text-[#14301F] hover:bg-[#B08D57] hover:text-white'
                  : 'bg-[#14301F] text-[#F6F1E7] hover:bg-[#B08D57]'
              }`}
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Plan My Trip</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-mega-menu"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] md:hidden ${
                useLightTextAtTop
                  ? 'border-[#F6F1E7]/30 text-[#F6F1E7]'
                  : 'border-[#14301F]/20 text-[#14301F]'
              }`}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Scroll Progress Line Integrated in Navbar */}
        <motion.div
          aria-hidden="true"
          className="h-[2px] w-full origin-left bg-[#B08D57]"
          style={{ scaleX }}
        />
      </motion.header>

      {/* Fullscreen Forest-Green Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-mega-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation Menu"
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: '0%' }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#14301F] px-6 py-8 text-[#F6F1E7] md:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-2xl font-semibold tracking-[0.24em]">
                {BRAND_NAME}
              </span>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F6F1E7]/25 text-[#F6F1E7]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile links">
              <ul className="space-y-4">
                {NAV_LINKS.map((item, idx) => (
                  <li key={item.href} className="overflow-hidden pb-[0.15em]">
                    <motion.div
                      initial={{ y: '100%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        delay: 0.08 + idx * 0.06,
                        duration: 0.55,
                        ease: EASE_EDITORIAL,
                      }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="group flex items-baseline gap-4 py-1"
                      >
                        <span className="font-mono-label text-xs text-[#B08D57]">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-4xl font-light leading-[1.12] tracking-tight transition-colors group-hover:text-[#B08D57]">
                          {item.label}
                        </span>
                      </Link>
                    </motion.div>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#B08D57] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F1E7]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Plan With an Expert</span>
                </a>
              </div>
            </nav>

            <div className="border-t border-[#F6F1E7]/15 pt-5 text-xs text-[#F6F1E7]/70">
              <p className="font-mono-label uppercase tracking-[0.2em] text-[#B08D57]">
                Private Travel Desk
              </p>
              <p className="mt-1.5">{SITE_INFO.email}</p>
              <p className="mt-1">{SITE_INFO.phone}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

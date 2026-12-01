'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/whatsapp';

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const isDetailPage =
    (pathname.startsWith('/destinations/') && pathname !== '/destinations') ||
    (pathname.startsWith('/packages/') && pathname !== '/packages');

  // Hide floating chat while the hero section is visible on Home to prevent competing CTAs
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    if (!isHome) return;

    const heroEl = document.getElementById('hero-section');
    if (!heroEl) return;

    if (typeof IntersectionObserver === 'undefined') {
      const onScroll = () => setHeroInView(window.scrollY < window.innerHeight * 0.72);
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
      return () => window.removeEventListener('scroll', onScroll);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setHeroInView(Boolean(entry && entry.isIntersecting && entry.intersectionRatio > 0.2));
      },
      { threshold: [0, 0.2, 0.5] }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, [isHome]);

  const href = buildWhatsAppLink({ type: 'general' });
  const hiddenByHero = isHome && heroInView;

  return (
    <div
      className={`fixed bottom-6 right-5 z-[45] transition-all duration-300 sm:right-8 ${
        isDetailPage ? 'hidden md:flex' : 'flex'
      } ${
        hiddenByHero
          ? 'pointer-events-none translate-y-3 opacity-0 scale-90'
          : 'pointer-events-auto translate-y-0 opacity-100 scale-100'
      }`}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp"
        aria-hidden={hiddenByHero}
        tabIndex={hiddenByHero ? -1 : 0}
        data-cursor="WhatsApp"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-[#B08D57]/45 bg-[#14301F] text-[#F6F1E7] shadow-xl shadow-[#14301F]/25 transition-all duration-300 hover:scale-105 hover:bg-[#B08D57] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F6F1E7]"
      >
        <span
          aria-hidden="true"
          className="animate-float-gentle absolute -inset-1 rounded-full border border-[#B08D57]/35"
        />
        <MessageCircle className="relative z-10 h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}

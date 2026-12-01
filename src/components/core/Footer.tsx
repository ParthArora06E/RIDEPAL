'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Compass, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_NAME, SITE_INFO } from '@/config/site';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { EASE_EDITORIAL } from '@/lib/motion';

export function Footer() {
  const whatsappHref = buildWhatsAppLink({ type: 'general' });

  return (
    <footer className="relative overflow-hidden bg-[#14301F] pt-20 text-[#F6F1E7]">
      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-12 border-b border-[#F6F1E7]/15 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <Compass className="h-5 w-5 text-[#B08D57]" aria-hidden="true" />
              <span className="font-display text-2xl font-semibold tracking-[0.24em]">
                {BRAND_NAME}
              </span>
            </Link>

            <p className="mt-5 max-w-md text-sm leading-relaxed text-[#F6F1E7]/75">
              A boutique luxury travel house crafting alpine refuges, coastal sanctuaries, and unhurried private passages across ten territories.
            </p>

            <div className="mt-7">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="WhatsApp"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#B08D57] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F1E7] transition-colors hover:bg-[#967440] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6F1E7]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Plan With an Expert</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                House
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#F6F1E7]/75">
                <li>
                  <Link href="/" className="hover-underline hover:text-white">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/destinations" className="hover-underline hover:text-white">
                    Destinations
                  </Link>
                </li>
                <li>
                  <Link href="/packages" className="hover-underline hover:text-white">
                    Packages
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover-underline hover:text-white">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover-underline hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                Territories
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-[#F6F1E7]/75">
                <li>
                  <Link href="/destinations/swiss-alps" className="hover-underline hover:text-white">
                    Swiss Alps
                  </Link>
                </li>
                <li>
                  <Link href="/destinations/maldives" className="hover-underline hover:text-white">
                    Maldives
                  </Link>
                </li>
                <li>
                  <Link href="/destinations/patagonia" className="hover-underline hover:text-white">
                    Patagonia
                  </Link>
                </li>
                <li>
                  <Link href="/destinations/iceland" className="hover-underline hover:text-white">
                    Iceland
                  </Link>
                </li>
                <li>
                  <Link href="/destinations/ladakh" className="hover-underline hover:text-white">
                    Ladakh
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                Concierge
              </h3>
              <ul className="mt-5 space-y-3.5 text-sm text-[#F6F1E7]/75">
                <li className="flex items-start gap-2.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B08D57]" aria-hidden="true" />
                  <span>{SITE_INFO.phone}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B08D57]" aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B08D57]" aria-hidden="true" />
                  <span>{SITE_INFO.address}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 py-7 text-xs text-[#F6F1E7]/55 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {BRAND_NAME} Voyages. All horizons reserved.</p>
          <div className="flex items-center gap-6">
            <a href={SITE_INFO.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover-underline hover:text-white">
              Instagram
            </a>
            <a href={SITE_INFO.socials.youtube} target="_blank" rel="noopener noreferrer" className="hover-underline hover:text-white">
              YouTube
            </a>
            <a href={SITE_INFO.socials.pinterest} target="_blank" rel="noopener noreferrer" className="hover-underline hover:text-white">
              Pinterest
            </a>
            <a href={SITE_INFO.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover-underline hover:text-white">
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Subtle Giant Outlined Wordmark Reveal */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
        aria-hidden="true"
        className="select-none overflow-hidden px-4 pb-2 text-center"
      >
        <p className="font-display wordmark-outline text-[17vw] font-light leading-[0.86] tracking-[0.08em]">
          {BRAND_NAME}
        </p>
      </motion.div>
    </footer>
  );
}

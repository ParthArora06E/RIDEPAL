'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, MessageCircle, Star } from 'lucide-react';
import { PACKAGES } from '@/data/packages';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { BlurImage } from '@/components/ui/BlurImage';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { EASE_EDITORIAL } from '@/lib/motion';

export function PackagesSection() {
  const reduced = useReducedMotion();
  const featured = PACKAGES.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="relative bg-[#F6F1E7] py-24 text-[#14301F] sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionTitle
            eyebrow="Curated Blueprints"
            title="Signature voyages ready to personalize."
            italicWord="personalize."
            subtitle="Asymmetric editorial routes pairing vetted private stays with seamless regional access."
            theme="dark"
          />
          <MagneticButton href="/packages" variant="outline" size="md">
            All 8 Packages
          </MagneticButton>
        </div>

        {/* Asymmetric Editorial Grid (Large + Small Cards) */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {featured.map((pkg, idx) => {
            const isLarge = idx === 0 || idx === 3;
            const colSpan = isLarge ? 'lg:col-span-7' : 'lg:col-span-5';
            const imgHeight = isLarge ? 'h-80 sm:h-96' : 'h-72 sm:h-80';

            const waHref = buildWhatsAppLink({
              type: 'package',
              title: pkg.title,
              duration: pkg.durationLabel,
            });

            return (
              <motion.article
                key={pkg.id}
                initial={
                  reduced
                    ? false
                    : { clipPath: 'inset(10% 0% 0% 0%)', opacity: 0.4, y: 20 }
                }
                whileInView={{ clipPath: 'inset(0% 0% 0% 0%)', opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.85,
                  delay: (idx % 2) * 0.1,
                  ease: EASE_EDITORIAL,
                }}
                className={`group flex flex-col justify-between rounded-2xl border border-[#14301F]/14 bg-white p-4 transition-shadow duration-500 hover:shadow-xl hover:shadow-[#14301F]/10 ${colSpan}`}
              >
                <div>
                  <Link
                    href={`/packages/${pkg.slug}`}
                    data-cursor="View"
                    className={`relative block w-full overflow-hidden rounded-xl ${imgHeight}`}
                  >
                    <BlurImage
                      src={pkg.heroImage}
                      alt={pkg.title}
                      fill
                      sizes={isLarge ? '(max-width: 1024px) 92vw, 55vw' : '(max-width: 1024px) 92vw, 38vw'}
                      className="object-cover transition-transform duration-700 ease-out group-hover:translate-x-1 group-hover:scale-105"
                    />
                    <span className="font-mono-label absolute left-4 top-4 rounded-full bg-[#F6F1E7]/95 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#14301F]">
                      {pkg.type}
                    </span>
                    <span className="absolute bottom-4 left-4 flex items-center gap-1 rounded-full bg-[#14301F]/90 px-3 py-1 text-xs font-medium text-[#F6F1E7]">
                      <Star className="h-3.5 w-3.5 fill-[#B08D57] text-[#B08D57]" />
                      {pkg.rating}
                    </span>
                  </Link>

                  <div className="px-2 pt-5">
                    <div className="font-mono-label flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
                      <span>{pkg.destinationName}</span>
                      <span className="flex items-center gap-1 text-[#68706A]">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        {pkg.durationLabel}
                      </span>
                    </div>

                    <Link href={`/packages/${pkg.slug}`}>
                      <h3 className="font-display mt-2 text-3xl font-normal leading-[1.12] tracking-tight text-[#14301F] transition-colors group-hover:text-[#B08D57]">
                        {pkg.title}
                      </h3>
                    </Link>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#68706A]">
                      {pkg.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#14301F]/12 px-2 pb-1 pt-4">
                  <div>
                    <span className="font-mono-label block text-[9px] uppercase tracking-[0.2em] text-[#68706A]">
                      From
                    </span>
                    <span className="font-display text-2xl font-medium text-[#14301F]">
                      ${pkg.price.toLocaleString()}
                    </span>
                    <span className="ml-1 text-xs text-[#68706A]">/ guest</span>
                  </div>

                  <a
                    href={waHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="WhatsApp"
                    className="inline-flex items-center gap-2 rounded-full bg-[#14301F] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#F6F1E7] transition-all duration-300 group-hover:bg-[#B08D57]"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Enquire</span>
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  Calendar,
  Check,
  Clock,
  MessageCircle,
  ShieldCheck,
  Star,
  Users,
  X,
} from 'lucide-react';
import dynamic from 'next/dynamic';
import type { Destination, TravelPackage } from '@/types/travel';
import { FAQS } from '@/data/home';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { BlurImage } from '@/components/ui/BlurImage';
import { Accordion } from '@/components/ui/Accordion';
import { Lightbox } from '@/components/ui/Lightbox';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { JourneyCtaBand } from '@/components/ui/JourneyCtaBand';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { EASE_EDITORIAL } from '@/lib/motion';

const InteractiveMap = dynamic(
  () => import('@/components/ui/InteractiveMap').then((m) => m.InteractiveMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[340px] items-center justify-center rounded-2xl bg-[#EDE4D3] font-mono-label text-xs uppercase tracking-[0.2em] text-[#14301F]">
        Loading Route Map...
      </div>
    ),
  }
);

export function PackageDetailClient({
  pkg,
  destination,
  related,
}: {
  pkg: TravelPackage;
  destination?: Destination;
  related: TravelPackage[];
}) {
  const reduced = useReducedMotion();
  const [selectedImage, setSelectedImage] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [guests, setGuests] = useState(2);
  const [departureDate, setDepartureDate] = useState('2027-05-14');

  const totalPrice = pkg.price * guests;
  const slides = pkg.gallery.map((src, i) => ({
    src,
    alt: `${pkg.title} gallery ${i + 1}`,
    title: pkg.title,
    subtitle: `${pkg.destinationName} · Frame 0${i + 1}`,
  }));

  const waHref = buildWhatsAppLink({
    type: 'package',
    title: pkg.title,
    duration: pkg.durationLabel,
    dates: departureDate,
    travelers: guests,
    estimatedTotal: totalPrice,
  });

  return (
    <div className="bg-[#F6F1E7] pb-20 text-[#14301F] md:pb-0">
      {/* Editorial Light Header + Gallery */}
      <section className="border-b border-[#14301F]/14 pb-16 pt-32 sm:pt-36">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <nav aria-label="Breadcrumb" className="mb-4">
            <ol className="font-mono-label flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#68706A]">
              <li>
                <Link href="/" className="hover:text-[#14301F]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#B08D57]">
                /
              </li>
              <li>
                <Link href="/packages" className="hover:text-[#14301F]">
                  Packages
                </Link>
              </li>
              <li aria-hidden="true" className="text-[#B08D57]">
                /
              </li>
              <li aria-current="page" className="text-[#14301F]">
                {pkg.title}
              </li>
            </ol>
          </nav>

          <Link
            href="/packages"
            className="font-mono-label inline-flex min-h-[40px] items-center gap-2 rounded-full border border-[#14301F]/20 px-4 py-1.5 text-[10px] uppercase tracking-[0.2em] text-[#14301F] hover:border-[#B08D57]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All Packages</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
            <div>
              <div className="font-mono-label flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-[#B08D57]">
                <span>{pkg.destinationName}</span>
                <span>·</span>
                <span>{pkg.type}</span>
                <span>·</span>
                <span>{pkg.groupSize}</span>
              </div>
              <h1 className="font-display mt-3 max-w-4xl text-[clamp(2.6rem,6vw,5rem)] font-light leading-[1.08] tracking-[-0.025em]">
                {pkg.title}
              </h1>
            </div>

            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Star className="h-5 w-5 fill-[#B08D57] text-[#B08D57]" />
                <span className="font-display text-2xl font-medium">{pkg.rating}</span>
                <span className="text-xs text-[#68706A]">({pkg.reviewsCount})</span>
              </div>
              <div className="border-l border-[#14301F]/15 pl-6">
                <span className="font-mono-label block text-[10px] uppercase tracking-[0.2em] text-[#68706A]">
                  From
                </span>
                <span className="font-display text-3xl font-medium">
                  ${pkg.price.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          <div className="mt-10 grid gap-4 lg:grid-cols-12">
            <button
              type="button"
              data-cursor="View"
              onClick={() => setLightboxIdx(selectedImage)}
              className="group relative h-[340px] overflow-hidden rounded-2xl sm:h-[460px] lg:col-span-9"
            >
              <BlurImage
                src={pkg.gallery[selectedImage]}
                alt={pkg.title}
                fill
                priority
                sizes="(max-width: 1024px) 95vw, 70vw"
                className="object-cover transition-transform duration-700 group-hover:scale-104"
              />
            </button>

            <div className="grid grid-cols-3 gap-3 lg:col-span-3 lg:grid-cols-1">
              {pkg.gallery.map((src, i) => (
                <button
                  key={`${src}-${i}`}
                  type="button"
                  onClick={() => setSelectedImage(i)}
                  className={`relative h-24 overflow-hidden rounded-xl border-2 transition-all sm:h-32 lg:h-full ${
                    selectedImage === i
                      ? 'border-[#B08D57] opacity-100'
                      : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <BlurImage
                    src={src}
                    alt={`${pkg.title} thumbnail ${i + 1}`}
                    fill
                    sizes="220px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content + Sticky Forest-Green Booking Card */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="space-y-16 lg:col-span-8">
            <div>
              <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#B08D57]">
                Journey Overview
              </span>
              <h2 className="font-display mt-2 text-4xl font-light text-[#14301F]">
                Designed around unhurried presence.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#68706A] sm:text-lg">
                {pkg.overview}
              </p>
            </div>

            {/* Included / Excluded with Animated Ticks */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#14301F]/14 bg-white p-7">
                <h3 className="font-display text-2xl font-normal text-[#14301F]">
                  Included in Your Journey
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {pkg.included.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={reduced ? false : { opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: idx * 0.05, duration: 0.45, ease: EASE_EDITORIAL }}
                      className="flex items-start gap-3 text-sm text-[#14301F]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14301F]/10 text-[#14301F]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#14301F]/14 bg-[#EDE4D3]/60 p-7">
                <h3 className="font-display text-2xl font-normal text-[#14301F]">
                  Not Included
                </h3>
                <ul className="mt-5 space-y-3.5">
                  {pkg.excluded.map((item, idx) => (
                    <motion.li
                      key={item}
                      initial={reduced ? false : { opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{ delay: idx * 0.05, duration: 0.45, ease: EASE_EDITORIAL }}
                      className="flex items-start gap-3 text-sm text-[#68706A]"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#14301F]/10 text-[#14301F]">
                        <X className="h-3.5 w-3.5" />
                      </span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>

            <div>
              <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#B08D57]">
                Day-by-Day Blueprint
              </span>
              <h3 className="font-display mt-2 text-4xl font-light text-[#14301F]">
                Collapsible Itinerary
              </h3>
              <div className="mt-8">
                <Accordion
                  theme="dark"
                  allowMultiple
                  items={pkg.itinerary.map((day) => ({
                    id: `day-${day.day}`,
                    tag: `Day 0${day.day} · ${day.subtitle}`,
                    title: day.title,
                    content: `${day.description} Highlight: ${day.highlight}.`,
                  }))}
                />
              </div>
            </div>

            {/* Featured Sanctuary Stays & Map */}
            {destination && (
              <div className="space-y-6">
                <div>
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#B08D57]">
                    Estates &amp; Geography
                  </span>
                  <h3 className="font-display mt-2 text-3xl font-light text-[#14301F] sm:text-4xl">
                    Key Landmarks &amp; Route Coordinates
                  </h3>
                </div>
                <InteractiveMap
                  center={destination.coordinates}
                  markers={destination.pointsOfInterest}
                  heightClass="h-[340px]"
                />
              </div>
            )}

            {/* Package FAQs */}
            <div>
              <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#B08D57]">
                Good to Know
              </span>
              <h3 className="font-display mt-2 text-3xl font-light text-[#14301F] sm:text-4xl">
                Booking &amp; Tailoring FAQs
              </h3>
              <div className="mt-6">
                <Accordion
                  theme="dark"
                  items={FAQS.slice(0, 4).map((f) => ({
                    id: f.id,
                    tag: f.category,
                    title: f.question,
                    content: f.answer,
                  }))}
                />
              </div>
            </div>

            {pkg.reviews.length > 0 && (
              <div>
                <h3 className="font-display text-3xl font-light text-[#14301F]">
                  Guest Reflections
                </h3>
                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  {pkg.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      className="rounded-2xl border border-[#14301F]/14 bg-white p-6"
                    >
                      <div className="flex items-center gap-1">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-3.5 w-3.5 fill-[#B08D57] text-[#B08D57]"
                          />
                        ))}
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-[#14301F]">
                        “{rev.comment}”
                      </p>
                      <div className="mt-5 flex items-center gap-3 border-t border-[#14301F]/12 pt-4">
                        <div className="relative h-10 w-10 overflow-hidden rounded-full">
                          <BlurImage
                            src={rev.avatar}
                            alt={rev.author}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-medium text-[#14301F]">
                            {rev.author}
                          </p>
                          <p className="text-xs text-[#68706A]">
                            {rev.location} · {rev.date}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <aside className="lg:col-span-4">
            <div className="sticky top-28 rounded-2xl bg-[#14301F] p-8 text-[#F6F1E7] shadow-xl shadow-[#14301F]/20">
              <div className="flex items-baseline justify-between border-b border-[#F6F1E7]/15 pb-5">
                <div>
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                    Rate Per Guest
                  </span>
                  <p className="font-display text-3xl font-medium">
                    ${pkg.price.toLocaleString()}
                  </p>
                </div>
                <span className="font-mono-label flex items-center gap-1.5 text-xs text-[#F6F1E7]/75">
                  <Clock className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
                  {pkg.durationLabel}
                </span>
              </div>

              <div className="mt-6 space-y-5">
                <label className="block">
                  <span className="font-mono-label flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    Preferred Departure Date
                  </span>
                  <input
                    type="date"
                    value={departureDate}
                    onChange={(e) => setDepartureDate(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#F6F1E7]/20 bg-[#0D2115]/60 px-4 py-3 text-sm text-white [color-scheme:dark] focus:border-[#B08D57] focus:outline-none"
                  />
                </label>

                <div>
                  <span className="font-mono-label flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
                    <Users className="h-3.5 w-3.5" aria-hidden="true" />
                    Travelers
                  </span>
                  <div className="mt-2 flex items-center justify-between rounded-xl border border-[#F6F1E7]/20 bg-[#0D2115]/60 px-4 py-2.5">
                    <span className="text-sm font-medium">
                      {guests} {guests === 1 ? 'Guest' : 'Guests'}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease guests"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 hover:bg-white/15"
                      >
                        -
                      </button>
                      <button
                        type="button"
                        aria-label="Increase guests"
                        onClick={() => setGuests((g) => Math.min(12, g + 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/20 hover:bg-white/15"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-2 rounded-xl bg-[#0D2115]/70 p-4 text-sm">
                  <div className="flex justify-between text-[#F6F1E7]/70">
                    <span>
                      ${pkg.price.toLocaleString()} × {guests} guests
                    </span>
                    <span>${totalPrice.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-[#F6F1E7]/70">
                    <span>Direct Concierge Desk</span>
                    <span className="text-[#B08D57]">Included</span>
                  </div>
                  <div className="flex justify-between border-t border-[#F6F1E7]/15 pt-2.5 text-base font-medium text-white">
                    <span>Estimated Total</span>
                    <span className="font-display text-2xl">
                      ${totalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>

                <WhatsAppButton
                  context={{
                    type: 'package',
                    title: pkg.title,
                    duration: pkg.durationLabel,
                    dates: departureDate,
                    travelers: guests,
                    estimatedTotal: totalPrice,
                  }}
                  label="Continue on WhatsApp"
                  variant="brass"
                  size="lg"
                  className="w-full"
                />

                <p className="flex items-center justify-center gap-2 text-center text-[11px] text-[#F6F1E7]/60">
                  <ShieldCheck className="h-4 w-4 text-[#B08D57]" aria-hidden="true" />
                  <span>Opens WhatsApp with dates, guests & estimate prefilled</span>
                </p>
              </div>
            </div>
          </aside>
        </div>

        <div className="mt-24 border-t border-[#14301F]/14 pt-16">
          <SectionHeader
            eyebrow="Continue Exploring"
            title="Similar curated voyages."
            italicWord="curated"
            actionLabel="All Packages"
            actionHref="/packages"
          />
          <div className="mt-8 flex gap-6 overflow-x-auto pb-4">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/packages/${item.slug}`}
                className="group w-[300px] shrink-0 overflow-hidden rounded-2xl border border-[#14301F]/14 bg-white p-3.5 transition-shadow hover:shadow-xl sm:w-[360px]"
              >
                <div className="relative h-52 overflow-hidden rounded-xl">
                  <BlurImage
                    src={item.heroImage}
                    alt={item.title}
                    fill
                    sizes="360px"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
                    {item.destinationName} · {item.durationLabel}
                  </span>
                  <h4 className="font-display mt-1.5 text-2xl font-normal text-[#14301F] group-hover:text-[#967440]">
                    {item.title}
                  </h4>
                  <p className="mt-2 font-display text-xl font-medium text-[#14301F]">
                    From ${item.price.toLocaleString()}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <JourneyCtaBand
        titleBefore="Tailor every detail of this route with "
        titleItalic="us."
      />

      {/* Mobile Sticky Bottom WhatsApp Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-[45] border-t border-[#F6F1E7]/15 bg-[#14301F]/95 px-4 py-3 backdrop-blur-md md:hidden">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="font-display text-lg font-medium text-[#F6F1E7]">
              ${totalPrice.toLocaleString()}{' '}
              <span className="text-xs font-normal text-white/60">({guests} guests)</span>
            </p>
            <p className="font-mono-label text-[10px] uppercase tracking-[0.16em] text-[#B08D57]">
              {pkg.durationLabel}
            </p>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#B08D57] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F6F1E7]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>
      </div>

      <Lightbox
        slides={slides}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={setLightboxIdx}
      />
    </div>
  );
}

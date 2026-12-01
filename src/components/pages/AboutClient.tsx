'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  Compass,
  Globe2,
  HeartHandshake,
  Leaf,
  Quote,
  ShieldCheck,
  Star,
} from 'lucide-react';
import {
  MILESTONES,
  PARTNER_LOGOS,
  TEAM_MEMBERS,
  TESTIMONIALS,
} from '@/data/home';
import { BlurImage } from '@/components/ui/BlurImage';
import { Counter } from '@/components/ui/Counter';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { JourneyCtaBand } from '@/components/ui/JourneyCtaBand';
import { EASE_EDITORIAL } from '@/lib/motion';

const ABOUT_METRICS = [
  { label: 'Years Crafting', value: 10, suffix: '+' },
  { label: 'Happy Travelers', value: 4800, suffix: '+' },
  { label: 'Destinations', value: 46, suffix: '' },
  { label: 'Local Partners', value: 180, suffix: '+' },
];

const VALUES = [
  {
    icon: Compass,
    title: 'Architectural Curation',
    desc: 'Every lodge, villa, and alpine refuge is personally vetted for spatial calm, natural light, and local soul.',
  },
  {
    icon: HeartHandshake,
    title: 'Direct WhatsApp Care',
    desc: 'Zero automated queues. You speak directly with the specialist who scouted your route.',
  },
  {
    icon: Leaf,
    title: 'Regenerative Footprint',
    desc: 'Each departure funds verified reef restoration, wildlife corridors, and artisan preservation.',
  },
  {
    icon: ShieldCheck,
    title: 'Precision Logistics',
    desc: 'Seamless private transfers, flexible date changes, and < 5 minute on-trip satellite response.',
  },
];

export function AboutClient() {
  const storyRef = useRef<HTMLDivElement>(null);
  const reduced = Boolean(useReducedMotion());

  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start end', 'end start'],
  });
  const yPrimary = useTransform(scrollYProgress, [0, 1], [24, -24]);
  const ySecondary = useTransform(scrollYProgress, [0, 1], [-18, 28]);

  return (
    <div className="bg-[#F6F1E7] text-[#14301F]">
      <PageHero
        eyebrow="Our House · Est. 2016"
        title="Designing journeys with editorial restraint."
        italicWord="restraint."
        subtitle="Born from a field notebook in New York, RidePal unites travel architects, mountaineers, art historians, and marine naturalists across 46 territories."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'About' }]}
        image={{
          src: '/images/travel/ladakh.jpg',
          alt: 'High-altitude Himalayan lake beneath sunlit desert peaks',
        }}
      />

      {/* Story Section with Two Staggered Images + Animated Stats */}
      <section ref={storyRef} className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionHeader
              eyebrow="Origin Story"
              title="Less itinerary clutter. More breathing room."
              italicWord="breathing"
            />
            <p className="mt-6 max-w-[54ch] font-sans text-base leading-[1.6] text-[#68706A] sm:text-lg">
              Most luxury travel felt rushed—overpacked transfers between interchangeable resorts. We set out to compose the opposite: unhurried passages anchored in natural topography, local custodianship, and rare solitude.
            </p>
            <p className="mt-4 max-w-[54ch] font-sans text-base leading-[1.6] text-[#68706A]">
              Today our architects partner directly with unlisted estates, private rail lines, and conservation custodians so each itinerary moves quietly at your rhythm.
            </p>

            {/* Animated Stats Row */}
            <div className="mt-10 grid grid-cols-2 gap-y-6 border-y border-[#14301F]/14 py-7 sm:grid-cols-4">
              {ABOUT_METRICS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={idx > 0 ? 'sm:border-l sm:border-[#14301F]/14 sm:pl-5' : ''}
                >
                  <div className="font-display text-3xl font-light text-[#14301F] sm:text-4xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="font-mono-label mt-1.5 text-[10px] uppercase tracking-[0.18em] text-[#68706A]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Staggered Two-Image Composition */}
          <div className="relative flex min-h-[420px] items-center justify-end lg:col-span-6 sm:min-h-[500px]">
            <motion.div
              style={reduced ? undefined : { y: yPrimary }}
              className="relative h-[380px] w-[82%] overflow-hidden rounded-2xl border border-[#14301F]/12 shadow-2xl shadow-[#14301F]/12 sm:h-[460px]"
            >
              <BlurImage
                src="/images/travel/patagonia2.jpg"
                alt="Granite mountain spires rising over a glacial valley at sunrise"
                fill
                sizes="(max-width: 1024px) 80vw, 38vw"
                className="object-cover"
              />
            </motion.div>

            <motion.div
              style={reduced ? undefined : { y: ySecondary }}
              className="absolute bottom-2 left-0 z-10 h-[230px] w-[48%] overflow-hidden rounded-2xl border-[6px] border-[#F6F1E7] bg-white shadow-2xl shadow-[#14301F]/18 sm:bottom-0 sm:h-[280px] sm:w-[46%]"
            >
              <BlurImage
                src="/images/travel/about-snow-hiker.jpg"
                alt="Solo traveler pausing on an alpine crest before misty peaks"
                fill
                sizes="(max-width: 1024px) 45vw, 22vw"
                className="object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Cards */}
      <section className="bg-[#EDE4D3] py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            eyebrow="Core Values"
            title="Four vows we travel by."
            italicWord="vows"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, idx) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.08, duration: 0.55, ease: EASE_EDITORIAL }}
                  className="rounded-2xl border border-[#14301F]/14 bg-white p-7 shadow-sm transition-shadow hover:shadow-lg"
                >
                  <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#14301F] text-[#B08D57]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-5 text-2xl font-normal text-[#14301F]">
                    {v.title}
                  </h3>
                  <p className="mt-2.5 font-sans text-sm leading-[1.6] text-[#68706A]">
                    {v.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Alternating Left/Right Desktop Timeline */}
      <section className="bg-[#14301F] py-16 text-[#F6F1E7] sm:py-24 lg:py-32">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <SectionHeader
            eyebrow="Chronicle"
            title="Ten years charting quieter horizons."
            italicWord="quieter"
            theme="light"
          />

          <div className="relative mt-16">
            {/* Center Vertical Brass Spine on md+ / Left Spine on Mobile */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-4 top-2 w-[1px] bg-[#B08D57]/40 md:left-1/2 md:-translate-x-1/2"
            />

            <ol className="space-y-10 md:space-y-12">
              {MILESTONES.map((m, idx) => {
                const isLeft = idx % 2 === 0;
                return (
                  <motion.li
                    key={m.year}
                    initial={reduced ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
                    className="relative grid grid-cols-1 pl-12 md:grid-cols-2 md:gap-12 md:pl-0"
                  >
                    {/* Timeline Node */}
                    <span
                      aria-hidden="true"
                      className="absolute left-[11px] top-6 h-3 w-3 rounded-full border-2 border-[#F6F1E7] bg-[#B08D57] md:left-1/2 md:-translate-x-1/2"
                    />

                    <div
                      className={`rounded-2xl border border-[#F6F1E7]/15 bg-[#0D2115]/60 p-7 ${
                        isLeft
                          ? 'md:col-start-1 md:text-right'
                          : 'md:col-start-2 md:text-left'
                      }`}
                    >
                      <span className="font-display text-4xl font-light text-[#D6B67E]">
                        {m.year}
                      </span>
                      <h3 className="font-display mt-2 text-2xl font-normal text-[#FFFFFF]">
                        {m.title}
                      </h3>
                      <p className="mt-2.5 font-sans text-sm leading-[1.6] text-[#F6F1E7]/78">
                        {m.description}
                      </p>
                      <span className="font-mono-label mt-5 inline-block rounded-full border border-[#B08D57]/45 px-3.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#ECD19D]">
                        {m.metric}
                      </span>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      {/* Arch-Shaped Team Portraits with Quote Reveal on Hover */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-10 lg:py-28">
        <SectionHeader
          eyebrow="The Architects"
          title="Meet the specialists behind your compass."
          italicWord="specialists"
          actionLabel="Contact Our Desk"
          actionHref="/contact"
        />

        <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08, duration: 0.55, ease: EASE_EDITORIAL }}
              className="group flex flex-col"
            >
              {/* Arch Portrait Frame */}
              <div className="relative h-[340px] w-full overflow-hidden rounded-t-[999px] rounded-b-2xl border border-[#14301F]/14 bg-[#14301F] shadow-sm">
                <BlurImage
                  src={member.image}
                  alt={member.name}
                  fill
                  sizes="(max-width: 768px) 90vw, 24vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0D2115]/90 via-[#0D2115]/25 to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-95"
                />

                <span className="font-mono-label absolute left-1/2 top-5 -translate-x-1/2 whitespace-nowrap rounded-full bg-[#F6F1E7]/95 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#14301F]">
                  <Globe2 className="mr-1 inline h-3 w-3 text-[#B08D57]" aria-hidden="true" />
                  {member.countriesVisited} Countries
                </span>

                {/* Quote Overlay Reveal */}
                <p className="absolute inset-x-5 bottom-5 translate-y-2 font-sans text-xs leading-relaxed text-[#F6F1E7]/95 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                  “{member.bio}”
                </p>
              </div>

              <div className="mt-4 text-center">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
                  {member.role}
                </p>
                <h3 className="font-display mt-1 text-2xl font-normal text-[#14301F]">
                  {member.name}
                </h3>
                <p className="mt-1 font-sans text-xs text-[#68706A]">{member.specialty}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Partner Marquee & 3 Guest Testimonials */}
      <section className="border-t border-[#14301F]/14 bg-[#EDE4D3] py-16 sm:py-24 lg:py-28">
        <div className="mb-16 overflow-hidden border-y border-[#14301F]/12 bg-white py-8">
          <p className="font-mono-label mb-6 text-center text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
            Trusted Sanctuary &amp; Expedition Partners
          </p>
          <div className="marquee-pause overflow-hidden">
            <div className="animate-marquee-left flex w-max items-center gap-14 px-8">
              {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
                <span
                  key={`${logo}-${idx}`}
                  className="font-display text-xl font-light tracking-[0.22em] text-[#14301F]/55 transition-colors hover:text-[#B08D57] sm:text-2xl"
                >
                  {logo}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeader
            eyebrow="Traveler Notes"
            title="Reflections from completed passages."
            italicWord="completed"
          />

          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {TESTIMONIALS.slice(0, 3).map((t) => (
              <blockquote
                key={t.id}
                className="flex flex-col justify-between rounded-2xl border border-[#14301F]/14 bg-white p-7 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star
                          key={i}
                          className="h-3.5 w-3.5 fill-[#B08D57] text-[#B08D57]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote className="h-4 w-4 text-[#B08D57]/60" aria-hidden="true" />
                  </div>
                  <p className="mt-5 font-sans text-sm leading-[1.65] text-[#14301F]">
                    “{t.quote}”
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3.5 border-t border-[#14301F]/12 pt-5">
                  <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-full">
                    <BlurImage
                      src={t.avatar}
                      alt={t.author}
                      fill
                      sizes="44px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-sans text-sm font-medium text-[#14301F]">
                      {t.author}
                    </p>
                    <p className="font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#68706A]">
                      {t.location} · {t.trip}
                    </p>
                  </div>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <JourneyCtaBand
        titleBefore="Ready to begin your own quiet "
        titleItalic="chapter?"
      />
    </div>
  );
}

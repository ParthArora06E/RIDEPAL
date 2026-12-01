'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Compass, Globe2, HeartHandshake, Leaf, ShieldCheck } from 'lucide-react';
import { HOME_STATS, MILESTONES, PARTNER_LOGOS, TEAM_MEMBERS } from '@/data/home';
import { BlurImage } from '@/components/ui/BlurImage';
import { Counter } from '@/components/ui/Counter';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { AnimatedText } from '@/components/ui/AnimatedText';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';
import { EASE_EDITORIAL } from '@/lib/motion';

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
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ['start 0.8', 'end 0.4'],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <div className="bg-[#F6F1E7] text-[#14301F]">
      {/* Editorial Light Header */}
      <section className="border-b border-[#14301F]/14 pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-6 lg:px-10">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
            Our House · Est. 2016
          </span>
          <h1 className="font-display max-w-4xl text-[clamp(2.8rem,6.4vw,5.4rem)] font-light leading-[1.08] tracking-[-0.025em]">
            <AnimatedText text="Designing journeys with editorial" mode="words" immediate />{' '}
            <em className="italic text-[#B08D57]">
              <AnimatedText text="restraint." mode="words" immediate delay={0.18} />
            </em>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#68706A] sm:text-lg">
            Born from a travel notebook in New York, RidePal unites architects, mountaineers, art historians, and marine naturalists across 46 territories.
          </p>
        </div>
      </section>

      {/* Scroll-Linked Brand Story */}
      <section ref={storyRef} className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <SectionTitle
              eyebrow="Origin Story"
              title="Less itinerary clutter. More breathing room."
              italicWord="breathing"
              theme="dark"
            />
            <p className="mt-6 text-base leading-relaxed text-[#68706A] sm:text-lg">
              Most luxury travel felt rushed—overpacked transfers between interchangeable resorts. We set out to build the opposite: unhurried passages anchored in natural topography, local custodianship, and rare solitude.
            </p>

            <div className="mt-12 grid grid-cols-2 border-y border-[#14301F]/14 sm:grid-cols-4">
              {HOME_STATS.map((stat, idx) => (
                <div
                  key={stat.label}
                  className={`py-6 ${idx > 0 ? 'sm:border-l sm:border-[#14301F]/14 sm:pl-4' : ''}`}
                >
                  <div className="font-display text-3xl font-light text-[#14301F]">
                    <Counter
                      value={stat.value}
                      prefix={stat.prefix || ''}
                      suffix={stat.suffix}
                    />
                  </div>
                  <p className="font-mono-label mt-1.5 text-[10px] uppercase tracking-[0.18em] text-[#68706A]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <motion.div
            style={reduced ? undefined : { y: yImg }}
            className="relative h-[440px] overflow-hidden rounded-2xl border border-[#14301F]/12 shadow-xl shadow-[#14301F]/10 lg:col-span-6"
          >
            <BlurImage
              src="/images/travel/patagonia2.jpg"
              alt="Patagonia granite spires illuminated at dawn"
              fill
              sizes="(max-width: 1024px) 95vw, 45vw"
              className="object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* Dark Forest-Green Milestone Timeline */}
      <section className="bg-[#14301F] py-24 text-[#F6F1E7] sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionTitle
            eyebrow="Chronicle"
            title="Ten years charting quieter horizons."
            italicWord="quieter"
            theme="light"
          />

          <div className="mt-16 grid gap-6 md:grid-cols-5">
            {MILESTONES.map((m, idx) => (
              <motion.div
                key={m.year}
                initial={reduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ delay: idx * 0.08, duration: 0.6, ease: EASE_EDITORIAL }}
                className="flex flex-col justify-between rounded-2xl border border-[#F6F1E7]/15 bg-[#0D2115]/40 p-6"
              >
                <div>
                  <span className="font-display text-4xl font-light text-[#B08D57]">
                    {m.year}
                  </span>
                  <h3 className="font-display mt-3 text-xl font-normal text-white">
                    {m.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#F6F1E7]/75">
                    {m.description}
                  </p>
                </div>
                <span className="font-mono-label mt-6 inline-block rounded-full border border-[#F6F1E7]/20 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#B08D57]">
                  {m.metric}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Short Team Row with Hover-Reveal Portraits */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
        <SectionTitle
          eyebrow="The Architects"
          title="Meet the specialists behind your compass."
          italicWord="specialists"
          theme="dark"
        />

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={member.id}
              initial={reduced ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08, duration: 0.6, ease: EASE_EDITORIAL }}
              className="group relative h-[420px] overflow-hidden rounded-2xl bg-[#14301F] text-[#F6F1E7]"
            >
              <BlurImage
                src={member.image}
                alt={member.name}
                fill
                sizes="(max-width: 768px) 90vw, 25vw"
                className="object-cover transition-transform duration-700 group-hover:scale-106"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D2115] via-[#0D2115]/35 to-transparent" />

              <span className="font-mono-label absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-[#14301F]/80 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#B08D57] backdrop-blur-md">
                <Globe2 className="h-3 w-3" aria-hidden="true" />
                {member.countriesVisited} Countries
              </span>

              <div className="absolute inset-x-5 bottom-5">
                <p className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#B08D57]">
                  {member.role}
                </p>
                <h3 className="font-display mt-1 text-2xl font-normal">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs text-white/75">{member.specialty}</p>
                <p className="mt-3 max-h-0 overflow-hidden text-xs leading-relaxed text-[#F6F1E7]/85 opacity-0 transition-all duration-500 group-hover:max-h-24 group-hover:opacity-100">
                  {member.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#EDE4D3] py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionTitle eyebrow="Core Values" title="Four vows we travel by." italicWord="vows" theme="dark" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="rounded-2xl border border-[#14301F]/14 bg-white p-7"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#14301F] text-[#B08D57]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-display mt-5 text-2xl font-normal text-[#14301F]">
                    {v.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#68706A]">
                    {v.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Partner Marquee + WhatsApp CTA */}
      <section className="overflow-hidden border-t border-[#14301F]/14 bg-[#14301F] py-16 text-[#F6F1E7]">
        <p className="font-mono-label mb-8 text-center text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
          Trusted Sanctuary & Expedition Partners
        </p>
        <div className="marquee-pause overflow-hidden">
          <div className="animate-marquee-left flex w-max items-center gap-14 px-8">
            {[...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
              <span
                key={`${logo}-${idx}`}
                className="font-display text-2xl font-light tracking-[0.22em] text-[#F6F1E7]/50 transition-colors hover:text-[#B08D57] sm:text-3xl"
              >
                {logo}
              </span>
            ))}
          </div>
        </div>
        <div className="mt-12 text-center">
          <WhatsAppButton
            context={{ type: 'general' }}
            label="Plan With an Expert"
            variant="brass"
            size="lg"
          />
        </div>
      </section>
    </div>
  );
}

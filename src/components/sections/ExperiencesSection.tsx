'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { EXPERIENCES } from '@/data/home';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { BlurImage } from '@/components/ui/BlurImage';

gsap.registerPlugin(ScrollTrigger);

export function ExperiencesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [centeredIdx, setCenteredIdx] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const getScrollWidth = () => Math.max(0, track.scrollWidth - window.innerWidth + 140);

        gsap.to(track, {
          x: () => -getScrollWidth(),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            end: () => `+=${getScrollWidth()}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setProgress(self.progress);
              const idx = Math.min(
                EXPERIENCES.length - 1,
                Math.floor(self.progress * EXPERIENCES.length)
              );
              setCenteredIdx(idx);
            },
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#EDE4D3] py-20 text-[#14301F] lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center lg:py-16"
    >
      <div className="mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle
            eyebrow="Travel Disciplines"
            title="Six ways to inhabit the world."
            italicWord="inhabit"
            theme="dark"
          />

          <span className="font-mono-label text-xs tabular-nums uppercase tracking-[0.2em] text-[#68706A]">
            {String(centeredIdx + 1).padStart(2, '0')} /{' '}
            {String(EXPERIENCES.length).padStart(2, '0')}
          </span>
        </div>
      </div>

      {/* Horizontal Portrait Track */}
      <div className="mt-10 overflow-x-auto px-6 pb-4 lg:mt-12 lg:overflow-visible lg:px-10">
        <div
          ref={trackRef}
          data-cursor="Drag"
          className="flex w-max gap-6 lg:gap-8"
        >
          {EXPERIENCES.map((exp, idx) => {
            const isCentered = idx === centeredIdx;
            return (
              <Link
                key={exp.id}
                href={`/packages?type=${encodeURIComponent(exp.title)}`}
                data-cursor="View"
                className="group relative flex h-[480px] w-[78vw] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#14301F]/12 bg-[#F6F1E7] p-5 transition-colors duration-500 sm:w-[340px] lg:h-[500px] lg:w-[370px]"
              >
                <div className="flex items-start justify-between">
                  {/* Oversized Outlined Numeral that fills with color when centered */}
                  <span
                    className={`font-display text-6xl font-light leading-none tracking-tight transition-all duration-500 ${
                      isCentered
                        ? 'text-[#14301F]'
                        : 'numeral-outline group-hover:text-[#14301F]'
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#14301F]/20 text-[#14301F] transition-colors group-hover:bg-[#14301F] group-hover:text-[#F6F1E7]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>

                <div className="relative my-4 h-56 w-full overflow-hidden rounded-xl">
                  <BlurImage
                    src={exp.image}
                    alt={exp.title}
                    fill
                    loading="eager"
                    sizes="370px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                </div>

                <div>
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                    {exp.subtitle}
                  </span>
                  <h3 className="font-display mt-1 text-3xl font-normal leading-[1.1] text-[#14301F]">
                    {exp.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#68706A]">
                    {exp.description}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Smooth Bottom Progress Line */}
      <div className="mx-auto mt-6 w-full max-w-7xl px-6 lg:px-10">
        <div className="h-[1px] w-full bg-[#14301F]/15">
          <div
            className="h-[2px] bg-[#B08D57] transition-[width] duration-150"
            style={{ width: `${Math.max(16, progress * 100)}%` }}
          />
        </div>
      </div>
    </section>
  );
}

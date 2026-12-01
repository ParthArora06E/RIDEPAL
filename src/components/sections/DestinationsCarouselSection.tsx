'use client';

import { DESTINATIONS } from '@/data/destinations';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { ExpandPanel } from '@/components/ui/ExpandPanel';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function DestinationsCarouselSection() {
  const featured = DESTINATIONS.filter((d) => d.featured).slice(0, 6);

  return (
    <section
      id="destinations-showcase"
      className="relative bg-[#EDE4D3] py-24 text-[#14301F] sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionTitle
            eyebrow="Iconic Horizons"
            title="Territories chosen for rare stillness."
            italicWord="stillness."
            subtitle="Hover any panel to step inside six flagship sanctuaries, or browse the complete directory."
            theme="dark"
          />
          <MagneticButton href="/destinations" variant="outline" size="md">
            View All 10
          </MagneticButton>
        </div>

        <div className="mt-14">
          <ExpandPanel items={featured} />
        </div>
      </div>
    </section>
  );
}

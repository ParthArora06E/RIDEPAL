import { HeroSection } from '@/components/sections/HeroSection';
import { AboutIntroSection } from '@/components/sections/AboutIntroSection';
import { DestinationsCarouselSection } from '@/components/sections/DestinationsCarouselSection';
import { PackagesSection } from '@/components/sections/PackagesSection';
import { RouteMap } from '@/components/ui/RouteMap';
import { ExperiencesSection } from '@/components/sections/ExperiencesSection';
import { WhyAndTestimonialsSection } from '@/components/sections/WhyAndTestimonialsSection';
import { FaqAndCtaSection } from '@/components/sections/FaqAndCtaSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutIntroSection />
      <DestinationsCarouselSection />
      <PackagesSection />
      <RouteMap />
      <ExperiencesSection />
      <WhyAndTestimonialsSection />
      <FaqAndCtaSection />
    </>
  );
}

import { Hero } from '@/components/sections/Hero';
import { TourCategories } from '@/components/sections/TourCategories';
import { AboutStats } from '@/components/sections/AboutStats';
import { DestinationsCarouselSection } from '@/components/sections/DestinationsCarouselSection';
import { PackagesSection } from '@/components/sections/PackagesSection';
import { RouteMap } from '@/components/ui/RouteMap';
import { ExperiencesSection } from '@/components/sections/ExperiencesSection';
import { WhyAndTestimonialsSection } from '@/components/sections/WhyAndTestimonialsSection';
import { FaqAndCtaSection } from '@/components/sections/FaqAndCtaSection';

export default function HomePage() {
  return (
    <>
      <Hero />
      <TourCategories />
      <AboutStats />
      <DestinationsCarouselSection />
      <PackagesSection />
      <RouteMap />
      <ExperiencesSection />
      <WhyAndTestimonialsSection />
      <FaqAndCtaSection />
    </>
  );
}

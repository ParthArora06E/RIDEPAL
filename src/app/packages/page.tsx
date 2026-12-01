import { Suspense } from 'react';
import type { Metadata } from 'next';
import { PackagesClient } from '@/components/pages/PackagesClient';
import { PageSkeleton } from '@/components/ui/PageSkeleton';

export const metadata: Metadata = {
  title: 'Curated Packages',
  description:
    'Browse luxury honeymoon, safari, adventure, wellness, and cultural travel packages crafted by RidePal.',
  alternates: { canonical: '/packages' },
  openGraph: {
    title: 'Curated Packages — RidePal',
    description:
      'Filter luxury tailored packages by duration, budget, destination, and journey mood.',
    url: '/packages',
    images: [{ url: '/images/travel/patagonia.jpg' }],
  },
};

export default function PackagesPage() {
  return (
    <Suspense fallback={<PageSkeleton />}>
      <PackagesClient />
    </Suspense>
  );
}

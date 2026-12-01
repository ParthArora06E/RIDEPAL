import type { Metadata } from 'next';
import { DestinationsClient } from '@/components/pages/DestinationsClient';

export const metadata: Metadata = {
  title: 'Destinations',
  description:
    'Explore RidePal’s curated global destinations across Asia, Europe, Africa, the Americas, and the Middle East.',
  alternates: { canonical: '/destinations' },
  openGraph: {
    title: 'Destinations — RidePal Private Voyages',
    description:
      'Explore RidePal’s curated global destinations tailored around serene architecture, mountain ridges, and cultural access.',
    url: '/destinations',
    images: [{ url: '/images/travel/swiss-alps2.jpg' }],
  },
};

export default function DestinationsPage() {
  return <DestinationsClient />;
}

import type { Metadata } from 'next';
import { DestinationsClient } from '@/components/pages/DestinationsClient';

export const metadata: Metadata = {
  title: 'Destinations',
  description:
    'Explore RidePal’s curated global destinations across Asia, Europe, Africa, the Americas, and the Middle East.',
};

export default function DestinationsPage() {
  return <DestinationsClient />;
}

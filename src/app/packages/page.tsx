import { Suspense } from 'react';
import type { Metadata } from 'next';
import { PackagesClient } from '@/components/pages/PackagesClient';

export const metadata: Metadata = {
  title: 'Curated Packages',
  description:
    'Browse luxury honeymoon, safari, adventure, wellness, and cultural travel packages by RidePal.',
};

export default function PackagesPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#06111F] text-xs uppercase tracking-[0.25em] text-[#7DD3FC]">
          Loading Curated Journeys...
        </div>
      }
    >
      <PackagesClient />
    </Suspense>
  );
}

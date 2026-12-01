import { Suspense } from 'react';
import type { Metadata } from 'next';
import { ContactClient } from '@/components/pages/ContactClient';

export const metadata: Metadata = {
  title: 'Contact & Bespoke Enquiry',
  description:
    'Connect with RidePal’s New York atelier to begin designing your tailored journey.',
};

export default function ContactPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#06111F] text-xs uppercase tracking-[0.25em] text-[#7DD3FC]">
          Opening Travel Desk...
        </div>
      }
    >
      <ContactClient />
    </Suspense>
  );
}

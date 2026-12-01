import { Suspense } from 'react';
import type { Metadata } from 'next';
import { BRAND_NAME, SITE_INFO } from '@/config/site';
import { FAQS } from '@/data/home';
import { ContactClient } from '@/components/pages/ContactClient';
import { PageSkeleton } from '@/components/ui/PageSkeleton';

export const metadata: Metadata = {
  title: 'Contact & Bespoke Enquiry',
  description:
    'Connect with RidePal’s New York atelier via enquiry brief, direct phone, or WhatsApp to begin crafting your journey.',
  alternates: { canonical: '/contact' },
  openGraph: {
    title: `Contact Our Travel Desk — ${BRAND_NAME}`,
    description:
      'Speak directly with a RidePal Trip Architect to plan a private multi-day voyage.',
    url: '/contact',
    images: [{ url: '/images/travel/santorini.jpg' }],
  },
};

export default function ContactPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        name: BRAND_NAME,
        url: 'https://ridepalvoyages.com',
        telephone: SITE_INFO.phone,
        email: SITE_INFO.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: '458 Mercer Street, Penthouse B',
          addressLocality: 'New York',
          addressRegion: 'NY',
          postalCode: '10013',
          addressCountry: 'US',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <Suspense fallback={<PageSkeleton />}>
        <ContactClient />
      </Suspense>
    </>
  );
}

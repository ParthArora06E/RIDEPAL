import type { Metadata } from 'next';
import { BRAND_NAME, SITE_INFO } from '@/config/site';
import { AboutClient } from '@/components/pages/AboutClient';

export const metadata: Metadata = {
  title: 'About Our Atelier',
  description:
    'Meet the travel architects, mountaineers, and cultural curators behind RidePal Bespoke Journeys.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: `About Our Atelier — ${BRAND_NAME}`,
    description: SITE_INFO.description,
    url: '/about',
    images: [{ url: '/images/travel/ladakh.jpg' }],
  },
};

export default function AboutPage() {
  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND_NAME,
    url: 'https://ridepalvoyages.com',
    email: SITE_INFO.email,
    telephone: SITE_INFO.phone,
    address: {
      '@type': 'PostalAddress',
      streetAddress: '458 Mercer Street, Penthouse B',
      addressLocality: 'New York',
      addressRegion: 'NY',
      postalCode: '10013',
      addressCountry: 'US',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <AboutClient />
    </>
  );
}

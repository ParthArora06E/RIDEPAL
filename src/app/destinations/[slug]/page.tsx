import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DESTINATIONS } from '@/data/destinations';
import { PACKAGES } from '@/data/packages';
import { FAQS } from '@/data/home';
import { BRAND_NAME } from '@/config/site';
import { DestinationDetailClient } from '@/components/pages/DestinationDetailClient';

export async function generateStaticParams() {
  return DESTINATIONS.map((dest) => ({ slug: dest.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const dest = DESTINATIONS.find((d) => d.slug === slug);
  if (!dest) {
    return { title: 'Destination Not Found' };
  }
  return {
    title: `${dest.name}, ${dest.country}`,
    description: dest.summary,
    alternates: { canonical: `/destinations/${dest.slug}` },
    openGraph: {
      title: `${dest.name} — ${BRAND_NAME} Bespoke Journeys`,
      description: dest.summary,
      url: `/destinations/${dest.slug}`,
      images: [{ url: dest.heroImage }],
    },
  };
}

export default async function DestinationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const destination = DESTINATIONS.find((d) => d.slug === slug);
  if (!destination) {
    notFound();
  }

  const relatedPackages = PACKAGES.filter(
    (p) => p.destinationSlug === destination.slug || p.region === destination.region
  ).slice(0, 3);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristTrip',
        name: `${destination.name}, ${destination.country} Private Passage`,
        description: destination.description,
        touristType: destination.type,
        provider: {
          '@type': 'Organization',
          name: BRAND_NAME,
          url: 'https://ridepalvoyages.com',
        },
        itinerary: {
          '@type': 'ItemList',
          numberOfItems: destination.itinerary.length,
          itemListElement: destination.itinerary.map((day, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: day.title,
            description: day.description,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: FAQS.slice(0, 4).map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <DestinationDetailClient
        destination={destination}
        relatedPackages={relatedPackages}
      />
    </>
  );
}

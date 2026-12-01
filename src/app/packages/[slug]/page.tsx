import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PACKAGES } from '@/data/packages';
import { DESTINATIONS } from '@/data/destinations';
import { FAQS } from '@/data/home';
import { BRAND_NAME } from '@/config/site';
import { PackageDetailClient } from '@/components/pages/PackageDetailClient';

export async function generateStaticParams() {
  return PACKAGES.map((pkg) => ({ slug: pkg.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);
  if (!pkg) return { title: 'Package Not Found' };

  return {
    title: pkg.title,
    description: pkg.shortDescription,
    alternates: { canonical: `/packages/${pkg.slug}` },
    openGraph: {
      title: `${pkg.title} — ${BRAND_NAME}`,
      description: pkg.shortDescription,
      url: `/packages/${pkg.slug}`,
      images: [{ url: pkg.heroImage }],
    },
  };
}

export default async function PackageDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pkg = PACKAGES.find((p) => p.slug === slug);
  if (!pkg) {
    notFound();
  }

  const destination = DESTINATIONS.find((d) => d.slug === pkg.destinationSlug);
  const related = PACKAGES.filter((p) => p.slug !== pkg.slug).slice(0, 4);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'TouristTrip',
        name: pkg.title,
        description: pkg.overview,
        touristType: pkg.type,
        offers: {
          '@type': 'Offer',
          price: pkg.price,
          priceCurrency: 'USD',
          availability: 'https://schema.org/InStock',
        },
        provider: {
          '@type': 'Organization',
          name: BRAND_NAME,
          url: 'https://ridepalvoyages.com',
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
      <PackageDetailClient
        pkg={pkg}
        destination={destination}
        related={related}
      />
    </>
  );
}

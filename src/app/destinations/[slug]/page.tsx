import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DESTINATIONS } from '@/data/destinations';
import { PACKAGES } from '@/data/packages';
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
    openGraph: {
      title: `${dest.name} — RidePal Bespoke Journeys`,
      description: dest.summary,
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

  return (
    <DestinationDetailClient
      destination={destination}
      relatedPackages={relatedPackages}
    />
  );
}

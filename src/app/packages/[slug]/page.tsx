import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PACKAGES } from '@/data/packages';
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
    openGraph: {
      title: `${pkg.title} — RidePal`,
      description: pkg.shortDescription,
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

  const related = PACKAGES.filter((p) => p.slug !== pkg.slug).slice(0, 4);

  return <PackageDetailClient pkg={pkg} related={related} />;
}

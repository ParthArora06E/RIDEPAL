import type { Metadata } from 'next';
import { AboutClient } from '@/components/pages/AboutClient';

export const metadata: Metadata = {
  title: 'About Our Atelier',
  description:
    'Meet the architects, mountaineers, and cultural curators behind RidePal Bespoke Journeys.',
};

export default function AboutPage() {
  return <AboutClient />;
}

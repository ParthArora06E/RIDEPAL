import type { Metadata } from 'next';
import localFont from 'next/font/local';
import './globals.css';
import { SmoothScrollProvider } from '@/components/core/SmoothScrollProvider';
import { CustomCursor } from '@/components/core/CustomCursor';
import { GrainOverlay } from '@/components/core/GrainOverlay';
import { Preloader } from '@/components/core/Preloader';
import { Navbar } from '@/components/core/Navbar';
import { Footer } from '@/components/core/Footer';
import { PageTransition } from '@/components/core/PageTransition';
import { FloatingWhatsApp } from '@/components/core/FloatingWhatsApp';
import { BRAND_NAME, SITE_INFO } from '@/config/site';

const cormorant = localFont({
  src: [
    {
      path: './fonts/cormorant-9.woff2',
      weight: '300 700',
      style: 'normal',
    },
    {
      path: './fonts/cormorant-4.woff2',
      weight: '300 700',
      style: 'italic',
    },
  ],
  variable: '--font-cormorant',
  display: 'swap',
});

const jakarta = localFont({
  src: './fonts/jakarta-3.woff2',
  weight: '400 700',
  style: 'normal',
  variable: '--font-jakarta',
  display: 'swap',
});

const jetbrains = localFont({
  src: './fonts/jetbrains-5.woff2',
  weight: '400 600',
  style: 'normal',
  variable: '--font-jetbrains',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://ridepalvoyages.com'),
  title: {
    default: `${BRAND_NAME} — ${SITE_INFO.tagline}`,
    template: `%s | ${BRAND_NAME}`,
  },
  description: SITE_INFO.description,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://ridepalvoyages.com',
    siteName: BRAND_NAME,
    title: `${BRAND_NAME} — ${SITE_INFO.tagline}`,
    description: SITE_INFO.description,
    images: [
      {
        url: '/images/travel/swiss-alps.jpg',
        width: 1280,
        height: 853,
        alt: `${BRAND_NAME} Editorial Luxury Travel`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${BRAND_NAME} — ${SITE_INFO.tagline}`,
    description: SITE_INFO.description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${jetbrains.variable}`}
    >
      <body className="min-h-screen bg-[#F6F1E7] text-[#14301F] antialiased selection:bg-[#B08D57] selection:text-[#F6F1E7]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-[#14301F] focus:px-5 focus:py-2.5 focus:text-xs focus:font-semibold focus:text-[#F6F1E7]"
        >
          Skip to main content
        </a>
        <SmoothScrollProvider>
          <Preloader />
          <CustomCursor />
          <GrainOverlay />
          <Navbar />
          <main id="main-content" className="min-h-screen">
            <PageTransition>{children}</PageTransition>
          </main>
          <FloatingWhatsApp />
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}

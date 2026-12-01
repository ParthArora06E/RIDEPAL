'use client';

import dynamic from 'next/dynamic';
import { useSearchParams } from 'next/navigation';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SITE_INFO } from '@/config/site';
import { AnimatedText } from '@/components/ui/AnimatedText';
import { EnquiryBuilder } from '@/components/ui/EnquiryBuilder';
import { WhatsAppButton } from '@/components/ui/WhatsAppButton';

const InteractiveMap = dynamic(
  () => import('@/components/ui/InteractiveMap').then((m) => m.InteractiveMap),
  { ssr: false }
);

export function ContactClient() {
  const searchParams = useSearchParams();
  const prefillDest = searchParams.get('destination') || '';
  const prefillDate = searchParams.get('date') || '';

  return (
    <div className="bg-[#F6F1E7] text-[#14301F]">
      {/* Editorial Light Header */}
      <section className="border-b border-[#14301F]/14 pb-16 pt-36 sm:pb-20 sm:pt-44">
        <div className="mx-auto flex max-w-7xl flex-col items-start gap-5 px-6 lg:px-10">
          <span className="font-mono-label text-[10px] uppercase tracking-[0.28em] text-[#B08D57]">
            Private Travel Desk
          </span>
          <h1 className="font-display max-w-4xl text-[clamp(2.8rem,6.4vw,5.4rem)] font-light leading-[1.08] tracking-[-0.025em]">
            <AnimatedText text="Plan directly with your trip" mode="words" immediate />{' '}
            <em className="italic text-[#B08D57]">
              <AnimatedText text="architect." mode="words" immediate delay={0.18} />
            </em>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-[#68706A] sm:text-lg">
            Complete the three-step Trip Enquiry Builder below to compose your brief and continue directly on WhatsApp.
          </p>
          <div className="pt-2">
            <WhatsAppButton
              context={{ type: 'general' }}
              label="Open WhatsApp Directly"
              variant="forest"
              size="lg"
            />
          </div>
        </div>
      </section>

      {/* Stepped Builder Section */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-24">
        <EnquiryBuilder
          defaultDestination={prefillDest}
          defaultDates={prefillDate}
        />

        {/* Static Business Details + Embedded Map */}
        <div className="mt-16 grid gap-10 lg:grid-cols-12">
          <div className="rounded-2xl bg-[#14301F] p-8 text-[#F6F1E7] lg:col-span-5">
            <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#B08D57]">
              Direct Atelier Lines
            </span>
            <h2 className="font-display mt-3 text-3xl font-light">
              New York Flagship Studio
            </h2>

            <ul className="mt-7 space-y-5 text-sm">
              <li className="flex items-start gap-3.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B08D57]" aria-hidden="true" />
                <div>
                  <span className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#F6F1E7]/55">
                    Private Telephone
                  </span>
                  <span>{SITE_INFO.phone}</span>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B08D57]" aria-hidden="true" />
                <div>
                  <span className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#F6F1E7]/55">
                    Concierge Email
                  </span>
                  <span>{SITE_INFO.email}</span>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B08D57]" aria-hidden="true" />
                <div>
                  <span className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#F6F1E7]/55">
                    Atelier Address
                  </span>
                  <span>{SITE_INFO.address}</span>
                </div>
              </li>
              <li className="flex items-start gap-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#B08D57]" aria-hidden="true" />
                <div>
                  <span className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#F6F1E7]/55">
                    Studio Hours
                  </span>
                  <span>{SITE_INFO.hours}</span>
                </div>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-7">
            <InteractiveMap
              center={{ lat: 40.7253, lng: -73.9989 }}
              zoom={14}
              heightClass="h-[360px]"
              markers={[
                {
                  name: `${SITE_INFO.name} Atelier`,
                  category: 'Flagship Studio',
                  description: SITE_INFO.address,
                  lat: 40.7253,
                  lng: -73.9989,
                },
              ]}
            />
          </div>
        </div>
      </section>
    </div>
  );
}

'use client';

import { FormEvent, useState } from 'react';
import dynamic from 'next/dynamic';
import { useSearchParams } from 'next/navigation';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Loader2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SITE_INFO } from '@/config/site';
import { DESTINATIONS } from '@/data/destinations';
import { FAQS } from '@/data/home';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { PageHero } from '@/components/ui/PageHero';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { Accordion } from '@/components/ui/Accordion';
import { JourneyCtaBand } from '@/components/ui/JourneyCtaBand';

const InteractiveMap = dynamic(
  () => import('@/components/ui/InteractiveMap').then((m) => m.InteractiveMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[320px] items-center justify-center rounded-2xl bg-[#EDE4D3] font-mono-label text-xs uppercase tracking-[0.2em] text-[#14301F]">
        Loading Flagship Map...
      </div>
    ),
  }
);

const BUDGET_RANGES = [
  '$3,000 – $5,000 per person',
  '$5,000 – $8,500 per person',
  '$8,500 – $15,000 per person',
  '$15,000+ Bespoke Private Charter',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactClient() {
  const searchParams = useSearchParams();
  const prefillDest = searchParams.get('destination') || '';
  const prefillDate = searchParams.get('date') || '';

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState(prefillDest);
  const [travelDates, setTravelDates] = useState(prefillDate);
  const [travelers, setTravelers] = useState('2');
  const [budget, setBudget] = useState(BUDGET_RANGES[1]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');

  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const whatsappDirectHref = buildWhatsAppLink({
    type: 'quick-bar',
    destination: destination || undefined,
    dates: travelDates || undefined,
    travelers: Number(travelers) || 2,
  });

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === 'loading') return;

    // Quietly succeed for bots caught in the hidden honeypot field
    if (honeypot.trim().length > 0) {
      setStatus('success');
      setFeedback('Your enquiry is received. A Trip Architect will respond shortly.');
      return;
    }

    if (name.trim().length < 2) {
      setStatus('error');
      setFeedback('Please enter your full name.');
      return;
    }
    if (!EMAIL_REGEX.test(email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setStatus('error');
      setFeedback('Please share a few details about your ideal itinerary.');
      return;
    }

    setStatus('loading');
    setFeedback('');

    try {
      // TODO: Connect real enquiry endpoint (/api/contact, Resend, or HubSpot/CRM webhook)
      await new Promise((resolve) => setTimeout(resolve, 750));
      setStatus('success');
      setFeedback(
        'Thank you. A dedicated Trip Architect has received your brief and will respond within one business day.'
      );
      setName('');
      setEmail('');
      setPhone('');
      setTravelDates('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback('Unable to send right now. Please try WhatsApp below.');
    }
  };

  return (
    <div className="bg-[#F6F1E7] text-[#14301F]">
      <PageHero
        compact
        eyebrow="Private Travel Desk"
        title="Plan directly with your trip architect."
        italicWord="architect."
        subtitle="Share your preferred window, party size, and travel rhythm below—or open WhatsApp for an immediate conversation."
        breadcrumb={[{ label: 'Home', href: '/' }, { label: 'Contact' }]}
        image={{
          src: '/images/travel/santorini.jpg',
          alt: 'Cliffside Mediterranean terraces glowing above quiet island water',
        }}
      />

      {/* Two-Column Enquiry Form + Direct Contact & Map */}
      <section className="mx-auto max-w-7xl px-6 py-16 sm:py-24 lg:px-10 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Left: Accessible Two-Column Enquiry Form */}
          <div className="rounded-3xl border border-[#14301F]/14 bg-white p-7 shadow-sm sm:p-10 lg:col-span-7">
            <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#B08D57]">
              Bespoke Commission Brief
            </span>
            <h2 className="font-display mt-2 text-3xl font-light text-[#14301F] sm:text-4xl">
              Tell us where your curiosity leads.
            </h2>

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
              {/* Hidden Honeypot Anti-Spam Field */}
              <input
                type="text"
                name="website"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#14301F]"
                  >
                    Full Name <span className="text-[#B08D57]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="Elena Rostova"
                    className="mt-2 min-h-[46px] w-full rounded-xl border border-[#14301F]/18 bg-[#F6F1E7]/45 px-4 py-2.5 text-sm text-[#14301F] placeholder:text-[#68706A]/70 focus:border-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#14301F]"
                  >
                    Email Address <span className="text-[#B08D57]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="you@domain.com"
                    className="mt-2 min-h-[46px] w-full rounded-xl border border-[#14301F]/18 bg-[#F6F1E7]/45 px-4 py-2.5 text-sm text-[#14301F] placeholder:text-[#68706A]/70 focus:border-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#14301F]"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+1 (212) 555-0194"
                    className="mt-2 min-h-[46px] w-full rounded-xl border border-[#14301F]/18 bg-[#F6F1E7]/45 px-4 py-2.5 text-sm text-[#14301F] placeholder:text-[#68706A]/70 focus:border-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-dest"
                    className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#14301F]"
                  >
                    Destination
                  </label>
                  <select
                    id="contact-dest"
                    name="destination"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="mt-2 min-h-[46px] w-full rounded-xl border border-[#14301F]/18 bg-[#F6F1E7]/45 px-4 py-2.5 text-sm text-[#14301F] focus:border-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                  >
                    <option value="">Undecided — Surprise Me</option>
                    {DESTINATIONS.map((d) => (
                      <option key={d.slug} value={d.name}>
                        {d.name}, {d.country}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="contact-dates"
                    className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#14301F]"
                  >
                    Travel Dates / Month
                  </label>
                  <input
                    id="contact-dates"
                    name="dates"
                    type="text"
                    value={travelDates}
                    onChange={(e) => setTravelDates(e.target.value)}
                    placeholder="e.g. Oct 2027"
                    className="mt-2 min-h-[46px] w-full rounded-xl border border-[#14301F]/18 bg-[#F6F1E7]/45 px-4 py-2.5 text-sm text-[#14301F] placeholder:text-[#68706A]/70 focus:border-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-travelers"
                    className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#14301F]"
                  >
                    Travelers
                  </label>
                  <select
                    id="contact-travelers"
                    name="travelers"
                    value={travelers}
                    onChange={(e) => setTravelers(e.target.value)}
                    className="mt-2 min-h-[46px] w-full rounded-xl border border-[#14301F]/18 bg-[#F6F1E7]/45 px-4 py-2.5 text-sm text-[#14301F] focus:border-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                  >
                    {['1', '2', '3', '4', '5', '6', '8+'].map((n) => (
                      <option key={n} value={n}>
                        {n} {n === '1' ? 'Guest' : 'Guests'}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#14301F]"
                  >
                    Budget Tier
                  </label>
                  <select
                    id="contact-budget"
                    name="budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="mt-2 min-h-[46px] w-full rounded-xl border border-[#14301F]/18 bg-[#F6F1E7]/45 px-4 py-2.5 text-sm text-[#14301F] focus:border-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                  >
                    {BUDGET_RANGES.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#14301F]"
                >
                  Journey Vision &amp; Notes <span className="text-[#B08D57]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Share celebration details, preferred pace, accommodation style, or special interests..."
                  className="mt-2 w-full rounded-xl border border-[#14301F]/18 bg-[#F6F1E7]/45 px-4 py-3 text-sm leading-relaxed text-[#14301F] placeholder:text-[#68706A]/70 focus:border-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
                />
              </div>

              {/* Live Feedback Region */}
              <div aria-live="polite" className="min-h-[24px]">
                {status === 'error' && (
                  <p className="inline-flex items-center gap-2 rounded-xl bg-[#5C1A16]/10 px-4 py-2.5 text-sm font-medium text-[#7B1E18]">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{feedback}</span>
                  </p>
                )}
                {status === 'success' && (
                  <p className="inline-flex items-center gap-2 rounded-xl bg-[#14301F]/10 px-4 py-2.5 text-sm font-medium text-[#14301F]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#B08D57]" aria-hidden="true" />
                    <span>{feedback}</span>
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="group inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-[#14301F] px-7 py-3 font-mono-label text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F6F1E7] shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === 'loading' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Sending Brief...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Enquiry</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:rotate-45"
                        aria-hidden="true"
                      />
                    </>
                  )}
                </button>

                <a
                  href={whatsappDirectHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-[#14301F]/25 px-6 py-3 font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] text-[#14301F] transition-colors hover:border-[#B08D57] hover:text-[#967440]"
                >
                  <MessageCircle className="h-4 w-4 text-[#B08D57]" aria-hidden="true" />
                  <span>Prefer WhatsApp</span>
                </a>
              </div>
            </form>
          </div>

          {/* Right: Direct Studio Cards & Interactive Map */}
          <div className="flex flex-col gap-7 lg:col-span-5">
            <div className="rounded-3xl bg-[#14301F] p-8 text-[#F6F1E7] shadow-xl shadow-[#14301F]/15">
              <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#D6B67E]">
                Direct Atelier Lines
              </span>
              <h2 className="font-display mt-2 text-3xl font-light text-white">
                New York Flagship Studio
              </h2>

              <ul className="mt-7 space-y-5 text-sm">
                <li className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B67E]" aria-hidden="true" />
                  <div>
                    <span className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#F6F1E7]/55">
                      Private Telephone
                    </span>
                    <a
                      href={`tel:${SITE_INFO.phone.replace(/[^+\d]/g, '')}`}
                      className="hover-underline text-[#F6F1E7] hover:text-[#ECD19D]"
                    >
                      {SITE_INFO.phone}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <MessageCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B67E]" aria-hidden="true" />
                  <div>
                    <span className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#F6F1E7]/55">
                      Direct WhatsApp Concierge
                    </span>
                    <a
                      href={whatsappDirectHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover-underline text-[#ECD19D] hover:text-white"
                    >
                      Start Instant Chat →
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B67E]" aria-hidden="true" />
                  <div>
                    <span className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#F6F1E7]/55">
                      Concierge Email
                    </span>
                    <a
                      href={`mailto:${SITE_INFO.email}`}
                      className="hover-underline break-all text-[#F6F1E7] hover:text-[#ECD19D]"
                    >
                      {SITE_INFO.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B67E]" aria-hidden="true" />
                  <div>
                    <span className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#F6F1E7]/55">
                      Atelier Address
                    </span>
                    <address className="not-italic text-[#F6F1E7]/85">
                      {SITE_INFO.address}
                    </address>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D6B67E]" aria-hidden="true" />
                  <div>
                    <span className="font-mono-label block text-[10px] uppercase tracking-[0.18em] text-[#F6F1E7]/55">
                      Studio Hours
                    </span>
                    <span className="text-[#F6F1E7]/85">{SITE_INFO.hours}</span>
                  </div>
                </li>
              </ul>

              <div className="mt-7 flex flex-wrap gap-3 border-t border-[#F6F1E7]/15 pt-5 font-mono-label text-[10px] uppercase tracking-[0.18em]">
                <a
                  href={SITE_INFO.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ECD19D] hover:underline"
                >
                  Instagram
                </a>
                <span aria-hidden="true" className="text-[#F6F1E7]/30">
                  ·
                </span>
                <a
                  href={SITE_INFO.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ECD19D] hover:underline"
                >
                  YouTube
                </a>
                <span aria-hidden="true" className="text-[#F6F1E7]/30">
                  ·
                </span>
                <a
                  href={SITE_INFO.socials.pinterest}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#ECD19D] hover:underline"
                >
                  Pinterest
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-[#14301F]/14 bg-white p-2.5 shadow-sm">
              <InteractiveMap
                center={{ lat: 40.7245, lng: -73.9985 }}
                zoom={13}
                heightClass="h-[320px]"
                markers={[
                  {
                    name: 'RidePal Private Atelier',
                    category: 'Flagship Studio',
                    description: '458 Mercer Street, Penthouse B, New York',
                    lat: 40.7245,
                    lng: -73.9985,
                  },
                ]}
              />
            </div>
          </div>
        </div>

        {/* FAQ Section Below Form */}
        <div className="mt-24 border-t border-[#14301F]/14 pt-16">
          <SectionHeader
            eyebrow="Common Questions"
            title="Notes before your first call."
            italicWord="first"
          />
          <div className="mt-10 max-w-4xl">
            <Accordion
              theme="dark"
              items={FAQS.map((f) => ({
                id: f.id,
                tag: f.category,
                title: f.question,
                content: f.answer,
              }))}
            />
          </div>
        </div>

        {/* Concise Legal Anchors for Footer Links */}
        <div className="mt-20 grid gap-6 border-t border-[#14301F]/14 pt-12 text-xs leading-relaxed text-[#68706A] sm:grid-cols-3">
          <div id="privacy" className="scroll-mt-28">
            <h3 className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#14301F]">
              Privacy Commitment
            </h3>
            <p className="mt-2">
              Guest briefs and contact preferences are used strictly by your dedicated RidePal architect and never shared with third-party marketers.
            </p>
          </div>
          <div id="terms" className="scroll-mt-28">
            <h3 className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#14301F]">
              Terms of Commission
            </h3>
            <p className="mt-2">
              Proposed itineraries hold transparent supplier rates and flexible date adjustments prior to confirmed deposit lock.
            </p>
          </div>
          <div id="cookies" className="scroll-mt-28">
            <h3 className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#14301F]">
              Cookie Preferences
            </h3>
            <p className="mt-2">
              We use essential session storage only to remember smooth navigation states without intrusive third-party ad tracking.
            </p>
          </div>
        </div>
      </section>

      <JourneyCtaBand
        titleBefore="Prefer a voice note or live route "
        titleItalic="draft?"
      />
    </div>
  );
}

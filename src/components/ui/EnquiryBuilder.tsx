'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, Calendar, Compass, MessageCircle, Users, Wallet } from 'lucide-react';
import { DESTINATIONS } from '@/data/destinations';
import { buildWhatsAppLink } from '@/lib/whatsapp';
import { EASE_EDITORIAL } from '@/lib/motion';

const TRIP_STYLES = ['Adventure', 'Honeymoon', 'Family', 'Group', 'Wellness'] as const;
const BUDGET_TIERS = [
  '$3,500 – $5,500 / guest',
  '$5,500 – $8,500 / guest',
  '$8,500 – $12,500 / guest',
  '$12,500+ Ultra-Bespoke',
] as const;

export function EnquiryBuilder({
  defaultDestination = '',
  defaultDates = '',
}: {
  defaultDestination?: string;
  defaultDates?: string;
}) {
  const matchedDefaultDest =
    DESTINATIONS.find(
      (d) =>
        d.name.toLowerCase() === defaultDestination.toLowerCase() ||
        d.slug.toLowerCase() === defaultDestination.toLowerCase()
    );

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [destination, setDestination] = useState(
    matchedDefaultDest
      ? `${matchedDefaultDest.name}, ${matchedDefaultDest.country}`
      : `${DESTINATIONS[0].name}, ${DESTINATIONS[0].country}`
  );
  const [dates, setDates] = useState(defaultDates || 'October 2027 · 9 Nights');
  const [travelers, setTravelers] = useState(2);
  const [tripStyle, setTripStyle] = useState<(typeof TRIP_STYLES)[number]>('Adventure');
  const [budget, setBudget] = useState<(typeof BUDGET_TIERS)[number]>(BUDGET_TIERS[1]);
  const [error, setError] = useState('');

  const handleNext = () => {
    if (step === 1 && (!destination.trim() || !dates.trim())) {
      setError('Please select a destination and enter your travel dates.');
      return;
    }
    setError('');
    setStep((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : s));
  };

  const handleContinueWhatsApp = () => {
    if (!destination.trim() || !dates.trim()) {
      setError('Please complete your destination and travel month.');
      return;
    }
    setError('');
    const url = buildWhatsAppLink({
      type: 'builder',
      destination,
      dates: dates.trim(),
      travelers,
      tripType: tripStyle,
      budget,
    });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="grid gap-10 lg:grid-cols-12">
      {/* Stepped Editorial Form */}
      <div className="rounded-3xl border border-[#14301F]/14 bg-white p-7 sm:p-10 lg:col-span-7">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#14301F]/12 pb-6">
          <div>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.26em] text-[#B08D57]">
              Trip Enquiry Builder
            </span>
            <h2 className="font-display mt-1 text-3xl font-light text-[#14301F] sm:text-4xl">
              Step 0{step} of 03
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                onClick={() => setStep(n as 1 | 2 | 3)}
                aria-label={`Step ${n}`}
                className={`h-2 rounded-full transition-all ${
                  step === n ? 'w-9 bg-[#14301F]' : 'w-4 bg-[#14301F]/20'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="mt-8 min-h-[240px]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                className="space-y-6"
              >
                <label className="block">
                  <span className="font-mono-label flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#68706A]">
                    <Compass className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
                    Destination
                  </span>
                  <select
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    className="mt-2 w-full rounded-2xl border border-[#14301F]/15 bg-[#F6F1E7]/50 px-4 py-3.5 text-sm font-medium text-[#14301F] focus:border-[#B08D57] focus:bg-white focus:outline-none"
                  >
                    {DESTINATIONS.map((d) => (
                      <option key={d.id} value={`${d.name}, ${d.country}`}>
                        {d.name}, {d.country}
                      </option>
                    ))}
                    <option value="Multi-Country Custom Route">
                      Multi-Country Custom Route
                    </option>
                  </select>
                </label>

                <label className="block">
                  <span className="font-mono-label flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#68706A]">
                    <Calendar className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
                    Preferred Month / Dates *
                  </span>
                  <input
                    type="text"
                    value={dates}
                    onChange={(e) => {
                      setDates(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="e.g. October 2027 · 9 Nights"
                    className="mt-2 w-full rounded-2xl border border-[#14301F]/15 bg-[#F6F1E7]/50 px-4 py-3.5 text-sm text-[#14301F] focus:border-[#B08D57] focus:bg-white focus:outline-none"
                  />
                </label>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                className="space-y-6"
              >
                <div>
                  <span className="font-mono-label flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#68706A]">
                    <Users className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
                    Number of Travelers
                  </span>
                  <div className="mt-2.5 flex items-center justify-between rounded-2xl border border-[#14301F]/15 bg-[#F6F1E7]/50 px-5 py-3">
                    <span className="text-sm font-medium text-[#14301F]">
                      {travelers} {travelers === 1 ? 'Guest' : 'Guests'}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        aria-label="Decrease travelers"
                        onClick={() => setTravelers((t) => Math.max(1, t - 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#14301F]/20 hover:bg-[#14301F] hover:text-white"
                      >
                        -
                      </button>
                      <button
                        type="button"
                        aria-label="Increase travelers"
                        onClick={() => setTravelers((t) => Math.min(16, t + 1))}
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-[#14301F]/20 hover:bg-[#14301F] hover:text-white"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <span className="font-mono-label block text-[10px] uppercase tracking-[0.22em] text-[#68706A]">
                    Journey Style
                  </span>
                  <div className="mt-3 flex flex-wrap gap-2.5">
                    {TRIP_STYLES.map((style) => (
                      <button
                        key={style}
                        type="button"
                        onClick={() => setTripStyle(style)}
                        className={`rounded-full px-5 py-2.5 text-xs font-medium transition-colors ${
                          tripStyle === style
                            ? 'bg-[#14301F] text-[#F6F1E7]'
                            : 'border border-[#14301F]/15 bg-[#F6F1E7]/50 text-[#68706A] hover:text-[#14301F]'
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: EASE_EDITORIAL }}
                className="space-y-4"
              >
                <span className="font-mono-label flex items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#68706A]">
                  <Wallet className="h-3.5 w-3.5 text-[#B08D57]" aria-hidden="true" />
                  Estimated Budget Range
                </span>
                <div className="grid gap-3 sm:grid-cols-2">
                  {BUDGET_TIERS.map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setBudget(tier)}
                      className={`rounded-2xl border p-4 text-left text-sm font-medium transition-all ${
                        budget === tier
                          ? 'border-[#14301F] bg-[#14301F] text-[#F6F1E7]'
                          : 'border-[#14301F]/15 bg-[#F6F1E7]/45 text-[#14301F] hover:border-[#B08D57]'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {error && (
          <p role="alert" className="mt-4 text-xs font-medium text-[#967440]">
            {error}
          </p>
        )}

        <div className="mt-8 flex items-center justify-between border-t border-[#14301F]/12 pt-6">
          <button
            type="button"
            disabled={step === 1}
            onClick={() => setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s))}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#14301F] disabled:opacity-35"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back</span>
          </button>

          {step < 3 ? (
            <button
              type="button"
              onClick={handleNext}
              className="inline-flex items-center gap-2 rounded-full bg-[#14301F] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F1E7] transition-colors hover:bg-[#B08D57]"
            >
              <span>Continue</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleContinueWhatsApp}
              data-cursor="WhatsApp"
              className="inline-flex items-center gap-2 rounded-full bg-[#B08D57] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F1E7] transition-colors hover:bg-[#967440]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Continue on WhatsApp</span>
            </button>
          )}
        </div>
      </div>

      {/* Live Summary Card */}
      <div className="flex flex-col justify-between rounded-3xl bg-[#14301F] p-8 text-[#F6F1E7] lg:col-span-5">
        <div>
          <span className="font-mono-label text-[10px] uppercase tracking-[0.24em] text-[#B08D57]">
            Live Dossier
          </span>
          <h3 className="font-display mt-2 text-3xl font-light">
            Your Journey Summary
          </h3>

          <dl className="mt-7 space-y-4 border-y border-[#F6F1E7]/15 py-6 text-sm">
            <div className="flex justify-between gap-4">
              <dt className="text-[#F6F1E7]/60">Destination</dt>
              <dd className="text-right font-medium">{destination}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#F6F1E7]/60">Travel Dates</dt>
              <dd className="text-right font-medium">{dates}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#F6F1E7]/60">Travelers</dt>
              <dd className="text-right font-medium">
                {travelers} {travelers === 1 ? 'Guest' : 'Guests'}
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#F6F1E7]/60">Style</dt>
              <dd className="text-right font-medium text-[#B08D57]">{tripStyle}</dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#F6F1E7]/60">Budget</dt>
              <dd className="text-right font-medium">{budget}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={handleContinueWhatsApp}
            data-cursor="WhatsApp"
            className="flex w-full items-center justify-center gap-2.5 rounded-full bg-[#B08D57] px-6 py-4 text-xs font-semibold uppercase tracking-[0.16em] text-[#F6F1E7] transition-colors hover:bg-[#967440]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Continue on WhatsApp</span>
          </button>
          <p className="mt-3 text-center text-[11px] text-[#F6F1E7]/55">
            Nothing is stored—opens directly in WhatsApp with your brief prefilled.
          </p>
        </div>
      </div>
    </div>
  );
}

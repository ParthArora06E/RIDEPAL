'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  italicWord?: string;
  description?: string;
  actionLabel?: string;
  actionHref?: string;
  theme?: 'dark' | 'light';
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  italicWord,
  description,
  actionLabel,
  actionHref,
  theme = 'dark',
  className = '',
}: SectionHeaderProps) {
  const isLightText = theme === 'light';

  const renderTitle = () => {
    if (!italicWord || !title.includes(italicWord)) {
      return title;
    }
    const parts = title.split(italicWord);
    return (
      <>
        {parts[0]}
        <em className="italic text-[#B08D57]">{italicWord}</em>
        {parts.slice(1).join(italicWord)}
      </>
    );
  };

  return (
    <div
      className={`flex flex-col justify-between gap-6 border-b pb-7 md:flex-row md:items-end ${
        isLightText ? 'border-[#F6F1E7]/15' : 'border-[#14301F]/14'
      } ${className}`}
    >
      <div className="max-w-2xl">
        <div className="font-mono-label flex items-center gap-3 text-[11px] uppercase tracking-[0.24em] text-[#B08D57]">
          <span className="h-[1px] w-6 bg-[#B08D57]" aria-hidden="true" />
          <span>{eyebrow}</span>
        </div>
        <h2
          className={`font-display mt-3 text-[34px] font-light leading-[1.08] tracking-[-0.02em] sm:text-[46px] lg:text-[54px] ${
            isLightText ? 'text-[#F6F1E7]' : 'text-[#14301F]'
          }`}
        >
          {renderTitle()}
        </h2>
        {description && (
          <p
            className={`mt-3 max-w-[54ch] font-sans text-base leading-[1.6] ${
              isLightText ? 'text-[#F6F1E7]/78' : 'text-[#68706A]'
            }`}
          >
            {description}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className={`group inline-flex h-11 shrink-0 items-center gap-2.5 self-start rounded-full border px-5 font-mono-label text-[11px] font-semibold uppercase tracking-[0.16em] transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] md:self-end ${
            isLightText
              ? 'border-[#F6F1E7]/30 bg-[#F6F1E7]/10 text-[#F6F1E7] hover:border-[#B08D57] hover:bg-[#B08D57] hover:text-[#0D2115]'
              : 'border-[#14301F]/25 bg-white text-[#14301F] hover:border-[#14301F] hover:bg-[#14301F] hover:text-[#F6F1E7]'
          }`}
        >
          <span>{actionLabel}</span>
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-200 group-hover:rotate-45"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  );
}

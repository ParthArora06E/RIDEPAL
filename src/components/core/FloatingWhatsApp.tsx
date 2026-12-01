'use client';

import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink } from '@/lib/whatsapp';

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const isDetailPage =
    (pathname.startsWith('/destinations/') && pathname !== '/destinations') ||
    (pathname.startsWith('/packages/') && pathname !== '/packages');

  const href = buildWhatsAppLink({ type: 'general' });

  return (
    <div
      className={`fixed bottom-6 right-5 z-[45] items-center gap-2.5 sm:right-8 ${
        isDetailPage ? 'hidden md:flex' : 'flex'
      }`}
    >
      <span className="pointer-events-none hidden rounded-full border border-[#14301F]/15 bg-[#F6F1E7]/95 px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-[#14301F] shadow-sm backdrop-blur-md sm:inline-block">
        Plan with an expert
      </span>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Plan with an expert on WhatsApp"
        data-cursor="WhatsApp"
        className="group relative flex h-12 w-12 items-center justify-center rounded-full border border-[#B08D57]/40 bg-[#14301F] text-[#F6F1E7] shadow-xl shadow-[#14301F]/25 transition-transform duration-300 hover:scale-105 hover:bg-[#B08D57] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
      >
        <span
          aria-hidden="true"
          className="animate-float-gentle absolute -inset-1 rounded-full border border-[#B08D57]/35"
        />
        <MessageCircle className="relative z-10 h-5 w-5" aria-hidden="true" />
      </a>
    </div>
  );
}

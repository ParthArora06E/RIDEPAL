'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';
import { EASE_EDITORIAL } from '@/lib/motion';

export interface AccordionEntry {
  id: string;
  title: string;
  tag?: string;
  content: string;
}

interface AccordionProps {
  items: AccordionEntry[];
  theme?: 'light' | 'dark';
  allowMultiple?: boolean;
}

export function Accordion({
  items,
  theme = 'dark',
  allowMultiple = false,
}: AccordionProps) {
  const [openIds, setOpenIds] = useState<string[]>(items[0] ? [items[0].id] : []);

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return allowMultiple ? [...prev, id] : [id];
    });
  };

  const borderClass = theme === 'light' ? 'border-[#F6F1E7]/15' : 'border-[#14301F]/14';
  const titleClass = theme === 'light' ? 'text-[#F6F1E7]' : 'text-[#14301F]';
  const bodyClass = theme === 'light' ? 'text-[#F6F1E7]/75' : 'text-[#68706A]';

  return (
    <div className={`divide-y ${borderClass} border-y ${borderClass}`}>
      {items.map((item) => {
        const isOpen = openIds.includes(item.id);
        return (
          <div key={item.id} className="py-5 sm:py-6">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(item.id)}
              className="group flex w-full items-center justify-between gap-6 rounded-lg py-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57]"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-5">
                {item.tag && (
                  <span className="font-mono-label text-[10px] uppercase tracking-[0.22em] text-[#B08D57]">
                    {item.tag}
                  </span>
                )}
                <span
                  className={`font-display text-xl font-normal tracking-tight transition-colors group-hover:text-[#B08D57] sm:text-2xl ${titleClass}`}
                >
                  {item.title}
                </span>
              </div>

              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  isOpen
                    ? 'border-[#14301F] bg-[#14301F] text-[#F6F1E7]'
                    : `${borderClass} ${titleClass} group-hover:border-[#B08D57]`
                }`}
              >
                <Plus
                  className={`h-4 w-4 transition-transform duration-300 ${
                    isOpen ? 'rotate-45' : 'rotate-0'
                  }`}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
                  className="overflow-hidden"
                >
                  <p className={`pr-10 pt-4 text-sm leading-relaxed sm:text-base ${bodyClass}`}>
                    {item.content}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

'use client';

import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { BlurImage } from './BlurImage';
import { EASE_EDITORIAL } from '@/lib/motion';

export interface LightboxSlide {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
}

interface LightboxProps {
  slides: LightboxSlide[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export function Lightbox({
  slides,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxProps) {
  const isOpen = activeIndex !== null && slides[activeIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % slides.length);
      if (e.key === 'ArrowLeft')
        onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, activeIndex, slides.length, onClose, onChangeIndex]);

  const current = activeIndex !== null ? slides[activeIndex] : null;

  return (
    <AnimatePresence>
      {isOpen && current && activeIndex !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image Gallery Lightbox"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-[60] flex flex-col items-center justify-between bg-[#14301F]/95 p-4 backdrop-blur-2xl sm:p-8"
        >
          <div
            className="flex w-full max-w-6xl items-center justify-between text-[#F6F1E7]"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#B08D57]">
              {String(activeIndex + 1).padStart(2, '0')} /{' '}
              {String(slides.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#F6F1E7]/25 bg-white/10 text-white transition-colors hover:bg-[#B08D57]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <motion.div
            key={current.src}
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            onDragEnd={(_, info) => {
              if (info.offset.x < -60) {
                onChangeIndex((activeIndex + 1) % slides.length);
              } else if (info.offset.x > 60) {
                onChangeIndex((activeIndex - 1 + slides.length) % slides.length);
              }
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative my-4 h-[62vh] w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10 shadow-2xl sm:h-[70vh]"
          >
            <BlurImage
              src={current.src}
              alt={current.alt}
              fill
              sizes="90vw"
              className="object-cover"
              priority
            />
          </motion.div>

          <div
            className="flex w-full max-w-6xl items-center justify-between gap-4 text-[#F6F1E7]"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              {current.title && (
                <p className="font-display text-2xl font-light sm:text-3xl">
                  {current.title}
                </p>
              )}
              {current.subtitle && (
                <p className="text-xs uppercase tracking-[0.2em] text-[#7DD3FC]">
                  {current.subtitle}
                </p>
              )}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label="Previous image"
                onClick={() =>
                  onChangeIndex((activeIndex - 1 + slides.length) % slides.length)
                }
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next image"
                onClick={() => onChangeIndex((activeIndex + 1) % slides.length)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

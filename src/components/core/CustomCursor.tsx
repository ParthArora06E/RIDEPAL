'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useMediaQuery } from '@/lib/useIsMobile';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>('');
  const [variant, setVariant] = useState<'default' | 'label' | 'pointer'>('default');

  const finePointer = useMediaQuery('(hover: hover) and (pointer: fine)');
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)');
  const enabled = finePointer && !reduced;

  useEffect(() => {
    if (!enabled) return;
    const el = cursorRef.current;
    if (!el) return;

    gsap.set(el, { xPercent: -50, yPercent: -50, opacity: 0 });

    const xTo = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3.out' });

    const handleMove = (e: MouseEvent) => {
      gsap.to(el, { opacity: 1, duration: 0.2, overwrite: 'auto' });
      xTo(e.clientX);
      yTo(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorZone = target?.closest<HTMLElement>('[data-cursor]');
      if (cursorZone) {
        setLabel(cursorZone.dataset.cursor || '');
        setVariant('label');
        return;
      }

      const interactive = target?.closest('a, button, [role="button"], input, select, textarea');
      if (interactive) {
        setLabel('');
        setVariant('pointer');
        return;
      }

      setLabel('');
      setVariant('default');
    };

    const handleLeave = () => {
      gsap.to(el, { opacity: 0, duration: 0.2 });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const sizeClass =
    variant === 'label'
      ? 'h-20 w-20 bg-[#14301F] text-[#F6F1E7] shadow-xl shadow-[#14301F]/25 border-[#B08D57]/40'
      : variant === 'pointer'
        ? 'h-9 w-9 bg-[#B08D57]/20 border-[#B08D57]/70 backdrop-blur-sm scale-110'
        : 'h-3.5 w-3.5 bg-[#14301F]/80 border-[#F6F1E7]/50';

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`custom-cursor-layer pointer-events-none fixed left-0 top-0 z-[90] flex items-center justify-center rounded-full border text-center transition-[width,height,background-color,transform] duration-300 ease-out ${sizeClass}`}
    >
      {variant === 'label' && label && (
        <span className="font-mono-label px-2 text-[10px] font-medium uppercase leading-tight tracking-[0.16em]">
          {label}
        </span>
      )}
    </div>
  );
}

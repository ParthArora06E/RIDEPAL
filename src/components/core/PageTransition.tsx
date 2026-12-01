'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { BRAND_NAME } from '@/config/site';
import { EASE_EDITORIAL } from '@/lib/motion';

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const reduced = useReducedMotion();

  if (reduced) {
    return <>{children}</>;
  }

  return (
    <div key={pathname} className="relative">
      {/* Non-blocking forest-green editorial reveal wipe on navigation */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
        style={{ transformOrigin: 'top' }}
        className="pointer-events-none fixed inset-0 z-[60] flex items-center justify-center bg-[#14301F]"
      >
        <span className="font-display text-2xl font-light tracking-[0.3em] text-[#F6F1E7]/85">
          {BRAND_NAME}
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: EASE_EDITORIAL }}
      >
        {children}
      </motion.div>
    </div>
  );
}

'use client';

import { useSyncExternalStore } from 'react';

function subscribeResize(cb: () => void) {
  window.addEventListener('resize', cb, { passive: true });
  return () => window.removeEventListener('resize', cb);
}

export function useIsMobile(breakpoint = 768): boolean {
  return useSyncExternalStore(
    subscribeResize,
    () => window.innerWidth < breakpoint,
    () => false
  );
}

function subscribeMedia(query: string, cb: () => void) {
  const mql = window.matchMedia(query);
  mql.addEventListener('change', cb);
  return () => mql.removeEventListener('change', cb);
}

export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (cb) => subscribeMedia(query, cb),
    () => window.matchMedia(query).matches,
    () => false
  );
}

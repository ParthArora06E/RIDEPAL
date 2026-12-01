'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL } from '@/lib/motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  mode?: 'lines' | 'words' | 'chars';
  delay?: number;
  immediate?: boolean;
}

export function AnimatedText({
  text,
  className = '',
  mode = 'words',
  delay = 0,
  immediate = false,
}: AnimatedTextProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return <span className={className}>{text}</span>;
  }

  const tokens =
    mode === 'chars'
      ? text.split('')
      : mode === 'lines'
        ? text.split('\n')
        : text.split(' ');

  return (
    <span className={`inline-flex flex-wrap ${className}`} aria-label={text}>
      {tokens.map((token, i) => (
        <span
          key={`${token}-${i}`}
          className="inline-block overflow-hidden pb-[0.15em] align-top"
          aria-hidden="true"
        >
          <motion.span
            className="inline-block"
            initial={{ y: '105%', opacity: 0 }}
            {...(immediate
              ? { animate: { y: '0%', opacity: 1 } }
              : {
                  whileInView: { y: '0%', opacity: 1 },
                  viewport: { once: true, amount: 0.25 },
                })}
            transition={{
              duration: 0.78,
              delay: delay + i * (mode === 'chars' ? 0.02 : 0.05),
              ease: EASE_EDITORIAL,
            }}
          >
            {token === ' ' ? '\u00A0' : token}
            {mode === 'words' && i < tokens.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

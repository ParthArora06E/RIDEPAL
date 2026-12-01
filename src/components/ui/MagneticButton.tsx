'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  external?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'forest' | 'brass' | 'ivory' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  showArrow?: boolean;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
  dataCursor?: string;
}

export function MagneticButton({
  children,
  href,
  external = false,
  onClick,
  type = 'button',
  variant = 'forest',
  size = 'md',
  showArrow = true,
  className = '',
  ariaLabel,
  disabled = false,
  dataCursor,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const relX = e.clientX - (rect.left + rect.width / 2);
    const relY = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: relX * 0.2, y: relY * 0.24 });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const variantStyles = {
    forest: 'bg-[#14301F] text-[#F6F1E7] hover:bg-[#0D2115]',
    brass: 'bg-[#B08D57] text-[#F6F1E7] hover:bg-[#967440]',
    ivory: 'bg-[#F6F1E7] text-[#14301F] hover:bg-white',
    outline:
      'border border-[#14301F]/25 bg-transparent text-[#14301F] hover:border-[#14301F] hover:bg-[#14301F] hover:text-[#F6F1E7]',
  }[variant];

  const sizeStyles = {
    sm: 'px-5 py-2.5 text-[11px]',
    md: 'px-7 py-3.5 text-[11px]',
    lg: 'px-8 py-4 text-xs',
  }[size];

  const innerContent = (
    <>
      <span>{children}</span>
      {showArrow && (
        <span className="relative flex h-4 w-4 items-center justify-center overflow-hidden">
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-4 group-hover:translate-x-4" />
          <ArrowUpRight className="absolute h-3.5 w-3.5 -translate-x-4 translate-y-4 transition-transform duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      )}
    </>
  );

  const sharedClasses = `group inline-flex items-center justify-center gap-2.5 rounded-full font-semibold uppercase tracking-[0.16em] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B08D57] focus-visible:ring-offset-2 ${variantStyles} ${sizeStyles} ${
    disabled ? 'cursor-not-allowed opacity-50' : ''
  } ${className}`;

  const isExternal = external || (href ? href.startsWith('http') : false);

  return (
    <div
      ref={ref}
      data-magnetic
      data-cursor={dataCursor}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition:
          offset.x === 0 ? 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)' : 'none',
      }}
      className="inline-block"
    >
      {href ? (
        isExternal ? (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={ariaLabel}
            className={sharedClasses}
          >
            {innerContent}
          </a>
        ) : (
          <Link href={href} aria-label={ariaLabel} className={sharedClasses}>
            {innerContent}
          </Link>
        )
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={sharedClasses}
        >
          {innerContent}
        </button>
      )}
    </div>
  );
}

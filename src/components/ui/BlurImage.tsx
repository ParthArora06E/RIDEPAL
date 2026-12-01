'use client';

import Image, { type ImageProps } from 'next/image';

const SHIMMER_SVG = `<svg width="100%" height="100%" viewBox="0 0 16 10" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#0B1B2E" offset="0%"/><stop stop-color="#122842" offset="50%"/><stop stop-color="#06111F" offset="100%"/></linearGradient></defs><rect width="16" height="10" fill="url(#g)"/></svg>`;

const BLUR_DATA_URL = `data:image/svg+xml;base64,${
  typeof window === 'undefined'
    ? Buffer.from(SHIMMER_SVG).toString('base64')
    : btoa(SHIMMER_SVG)
}`;

export function BlurImage({ alt, className = '', ...props }: ImageProps) {
  return (
    <Image
      alt={alt}
      placeholder="blur"
      blurDataURL={BLUR_DATA_URL}
      className={className}
      {...props}
    />
  );
}

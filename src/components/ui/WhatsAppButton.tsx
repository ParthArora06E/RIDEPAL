'use client';

import { MessageCircle } from 'lucide-react';
import { buildWhatsAppLink, type WhatsAppContext } from '@/lib/whatsapp';
import { MagneticButton } from './MagneticButton';

interface WhatsAppButtonProps {
  context: WhatsAppContext;
  label?: string;
  variant?: 'forest' | 'brass' | 'ivory' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function WhatsAppButton({
  context,
  label = 'Enquire on WhatsApp',
  variant = 'forest',
  size = 'md',
  className = '',
}: WhatsAppButtonProps) {
  const href = buildWhatsAppLink(context);

  return (
    <MagneticButton
      href={href}
      external
      variant={variant}
      size={size}
      dataCursor="WhatsApp"
      className={className}
    >
      <span className="inline-flex items-center gap-2">
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{label}</span>
      </span>
    </MagneticButton>
  );
}

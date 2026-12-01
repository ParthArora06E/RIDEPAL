import { BRAND_NAME, WHATSAPP_NUMBER } from '@/config/site';

export type WhatsAppContext =
  | { type: 'general' }
  | {
      type: 'destination';
      destination: string;
      dates?: string;
      travelers?: number;
    }
  | {
      type: 'package';
      title: string;
      duration?: string;
      dates?: string;
      travelers?: number;
      estimatedTotal?: number;
    }
  | { type: 'experience'; experience: string }
  | {
      type: 'quick-bar';
      destination?: string;
      dates?: string;
      travelers: number;
    }
  | {
      type: 'builder';
      destination: string;
      dates: string;
      travelers: number;
      tripType: string;
      budget: string;
    };

export function buildWhatsAppMessage(context: WhatsAppContext): string {
  switch (context.type) {
    case 'general':
      return `Hello ${BRAND_NAME}, I'd like to plan a trip. Could you please help me with options and pricing?`;

    case 'destination': {
      const details: string[] = [];
      if (context.dates) details.push(`Preferred Dates: ${context.dates}`);
      if (context.travelers) details.push(`Travelers: ${context.travelers}`);
      const suffix = details.length > 0 ? `\n\n${details.join('\n')}` : '';
      return `Hello ${BRAND_NAME}, I'm interested in a trip to ${context.destination}. Please share the best time to visit, itinerary options and pricing.${suffix}`;
    }

    case 'package': {
      const durationPart = context.duration ? ` (${context.duration})` : '';
      const extras: string[] = [];
      if (context.dates) extras.push(`Preferred Departure: ${context.dates}`);
      if (context.travelers) extras.push(`Travelers: ${context.travelers}`);
      if (context.estimatedTotal) {
        extras.push(`Estimated Budget: $${context.estimatedTotal.toLocaleString()}`);
      }
      const suffix = extras.length > 0 ? `\n\n${extras.join('\n')}` : '';
      return `Hello ${BRAND_NAME}, I'm interested in the ${context.title}${durationPart}. Please share details, availability and the total cost.${suffix}`;
    }

    case 'experience':
      return `Hello ${BRAND_NAME}, I'd love to explore your ${context.experience} journeys. Could you share curated routes and seasonal availability?`;

    case 'quick-bar': {
      const destText = context.destination || 'Open to recommendations';
      const dateText = context.dates || 'Flexible dates';
      return [
        `Hello ${BRAND_NAME}, I'd like to plan a journey:`,
        `- Destination: ${destText}`,
        `- Travel Dates: ${dateText}`,
        `- Travelers: ${context.travelers}`,
        '',
        'Please share curated itinerary options and pricing.',
      ].join('\n');
    }

    case 'builder':
      return [
        `Hello ${BRAND_NAME}, here are my bespoke trip details:`,
        `- Destination: ${context.destination}`,
        `- Travel Dates: ${context.dates}`,
        `- Travelers: ${context.travelers}`,
        `- Journey Style: ${context.tripType}`,
        `- Target Budget: ${context.budget}`,
        '',
        'Could you please craft an itinerary proposal and availability?',
      ].join('\n');
  }
}

export function buildWhatsAppLink(context: WhatsAppContext): string {
  const message = buildWhatsAppMessage(context);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

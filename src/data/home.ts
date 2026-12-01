import type {
  ExperienceItem,
  FAQItem,
  GalleryItem,
  Milestone,
  TeamMember,
  Testimonial,
} from '@/types/travel';

export const HERO_MEDIA = {
  videoUrl: 'https://videos.pexels.com/video-files/1093662/1093662-hd_1920_1080_30fps.mp4',
  posterUrl: '/images/travel/swiss-alps2.jpg',
};

export const HOME_STATS = [
  { label: 'Happy Travelers', value: 4800, suffix: '+' },
  { label: 'Destinations', value: 46, suffix: '' },
  { label: 'Years Crafting', value: 10, suffix: '+' },
  { label: 'Guest Rating', value: 49, prefix: '4.', suffix: '★' },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'exp-adventure',
    title: 'Adventure',
    subtitle: 'Alpine Ridges & Glacier Expeditions',
    description:
      'Heli-flights beneath the Matterhorn, kayaking blue Patagonian icefields, and crossing 5,000-meter Himalayan passes.',
    destinationsCount: 14,
    startingPrice: 4900,
    image: '/images/travel/patagonia.jpg',
    accent: '#D4A359',
  },
  {
    id: 'exp-wellness',
    title: 'Wellness Retreat',
    subtitle: 'Deep Restoration in Nature',
    description:
      'Cantilevered bamboo sanctuaries in Ubud, Keralan Ayurvedic river retreats, and cedar-scented thermal springs.',
    destinationsCount: 11,
    startingPrice: 3150,
    image: '/images/travel/wellness.jpg',
    accent: '#E5BC7A',
  },
  {
    id: 'exp-cultural',
    title: 'Cultural Journey',
    subtitle: 'Living Heritage & Insider Access',
    description:
      'Marrakech artisan riads, Ladakh dawn monastery chants, and private archaeologist-guided Mediterranean ruins.',
    destinationsCount: 18,
    startingPrice: 3900,
    image: '/images/travel/morocco2.jpg',
    accent: '#D4A359',
  },
  {
    id: 'exp-island',
    title: 'Island Holiday',
    subtitle: 'Turquoise Atolls & Private Yachts',
    description:
      'Dawn longtail sails into hidden Krabi lagoons, Maldivian coral reefs, and sunlit Cycladic harbors.',
    destinationsCount: 12,
    startingPrice: 3650,
    image: '/images/travel/krabi.jpg',
    accent: '#E5BC7A',
  },
  {
    id: 'exp-safari',
    title: 'Safari',
    subtitle: 'Conservation & Endless Savannas',
    description:
      'Private open-roof Land Cruisers, mobile canvas camps along Serengeti migration trails, and dawn balloon flights.',
    destinationsCount: 7,
    startingPrice: 7200,
    image: '/images/travel/safari.jpg',
    accent: '#D4A359',
  },
  {
    id: 'exp-honeymoon',
    title: 'Honeymoon',
    subtitle: 'Effortless Privacy for Two',
    description:
      'Caldera cliffside plunge suites, overwater glass villas, and starlit castaway dinners across the globe.',
    destinationsCount: 16,
    startingPrice: 4800,
    image: '/images/travel/honeymoon.jpg',
    accent: '#E5BC7A',
  },
];

export const WHY_CHOOSE_US = [
  {
    number: '01',
    title: 'Unlisted Sanctuary Access',
    description:
      'Over 60% of our partner estates, historic riads, and alpine refuges never appear on public booking portals. We work directly with estate custodians.',
    metric: '180+ Private Estates',
    image: '/images/travel/santorini2.jpg',
  },
  {
    number: '02',
    title: 'Direct WhatsApp Stewardship',
    description:
      'Zero ticket queues or impersonal bots. You speak directly on WhatsApp with the regional architect who scouted your route—before and throughout your voyage.',
    metric: '< 5 Min Response',
    image: '/images/travel/swiss-alps.jpg',
  },
  {
    number: '03',
    title: 'Documentary-Grade Pacing',
    description:
      'We build generous breathing room into every departure so sunrise climbs, quiet lagoon mornings, and unhurried coastal suppers never feel rushed.',
    metric: '100% Tailor-Made',
    image: '/images/travel/iceland.jpg',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 'gal-1', title: 'Emerald Subak Terraces', location: 'Ubud, Bali', category: 'Highlands', image: '/images/travel/bali.jpg', aspect: 'landscape' },
  { id: 'gal-2', title: 'Oia Golden Hour', location: 'Santorini, Greece', category: 'Islands', image: '/images/travel/santorini.jpg', aspect: 'landscape' },
  { id: 'gal-3', title: 'Granite Horns at Dawn', location: 'Torres del Paine, Patagonia', category: 'Expedition', image: '/images/travel/patagonia.jpg', aspect: 'landscape' },
  { id: 'gal-4', title: 'Erg Chebbi Dunes', location: 'Sahara, Morocco', category: 'Desert', image: '/images/travel/morocco.jpg', aspect: 'landscape' },
  { id: 'gal-5', title: 'Atoll Sapphire Reefs', location: 'Noonu Atoll, Maldives', category: 'Sanctuary', image: '/images/travel/maldives.jpg', aspect: 'landscape' },
  { id: 'gal-6', title: 'Matterhorn Alpenglow', location: 'Zermatt, Switzerland', category: 'Alpine', image: '/images/travel/swiss-alps.jpg', aspect: 'landscape' },
  { id: 'gal-7', title: 'Kirkjufell Waterfall', location: 'Snæfellsnes, Iceland', category: 'Arctic', image: '/images/travel/iceland.jpg', aspect: 'landscape' },
  { id: 'gal-8', title: 'Alleppey Reflections', location: 'Kerala, India', category: 'Backwaters', image: '/images/travel/kerala.jpg', aspect: 'landscape' },
  { id: 'gal-9', title: 'Pangong High Mirror', location: 'Ladakh, Himalayas', category: 'Altitude', image: '/images/travel/ladakh.jpg', aspect: 'landscape' },
  { id: 'gal-10', title: 'Serengeti Crossing', location: 'Tanzania', category: 'Safari', image: '/images/travel/safari.jpg', aspect: 'landscape' },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    quote:
      'RidePal turned a three-country anniversary dream into pure rhythm. Having our trip architect one WhatsApp message away made every transfer feel effortless.',
    author: 'Claire & Henrik Lindholm',
    role: 'Architectural Principals',
    trip: 'Santorini & Maldives · 14 Days',
    rating: 5,
    avatar: '/images/travel/avatar1.jpg',
    location: 'Copenhagen',
  },
  {
    id: 'test-2',
    quote:
      'We asked for raw wilderness without sacrificing warmth. Hiking beneath Fitz Roy with a world-class guide and returning to roaring cedar fires felt genuinely cinematic.',
    author: 'Julian Mercer',
    role: 'Documentary Producer',
    trip: 'Patagonia Granite Spires · 10 Days',
    rating: 5,
    avatar: '/images/travel/avatar2.jpg',
    location: 'New York',
  },
  {
    id: 'test-3',
    quote:
      'Our Marrakech riad felt like stepping inside a living painting. Their local curator opened artisan workshops we could never have discovered independently.',
    author: 'Amara Okafor',
    role: 'Creative Director',
    trip: 'Morocco Riads & Sahara · 10 Days',
    rating: 5,
    avatar: '/images/travel/avatar3.jpg',
    location: 'London',
  },
  {
    id: 'test-4',
    quote:
      'When Atlantic weather shifted our Icelandic ice-cave window, RidePal adjusted our super-jeep route and lodge timing on WhatsApp within minutes.',
    author: 'Kenji Takahashi',
    role: 'Venture Partner',
    trip: 'Iceland & Swiss Alps · 11 Days',
    rating: 5,
    avatar: '/images/travel/avatar4.jpg',
    location: 'Tokyo',
  },
  {
    id: 'test-5',
    quote:
      'A multi-generational family retreat in Zermatt with effortless rail logistics, private mountain guides, and fondue huts tucked far above the village.',
    author: 'Sophia Laurent',
    role: 'Gallery Founder',
    trip: 'Swiss Alps Chalet Week · 8 Days',
    rating: 5,
    avatar: '/images/travel/avatar5.jpg',
    location: 'Paris',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'WhatsApp Desk',
    question: 'How does trip planning on WhatsApp work?',
    answer:
      'Clicking any enquiry button opens WhatsApp with a prefilled brief containing your chosen destination, dates, or package. A dedicated Trip Architect replies directly—sharing tailored route drafts, live lodge availability, and transparent pricing.',
  },
  {
    id: 'faq-2',
    category: 'Customization',
    question: 'Can every itinerary be tailored to our pace and dates?',
    answer:
      'Yes. Every itinerary serves as an architectural starting blueprint. We adjust trip duration, property tier, private guides, and pacing completely around your travel window.',
  },
  {
    id: 'faq-3',
    category: 'Pricing',
    question: 'What is included in the starting package prices?',
    answer:
      'Quoted rates cover vetted boutique stays, private ground and marine transfers, regional scenic rail or seaplanes where listed, specialist guides, curated experiences, and 24/7 concierge care.',
  },
  {
    id: 'faq-4',
    category: 'Flights & Transfers',
    question: 'Do you coordinate international flights, seaplanes, and private transfers?',
    answer:
      'Yes. We advise on optimal international routings and handle all internal aviation, seaplanes, private drivers, and mountain rail reservations synced to your arrival.',
  },
  {
    id: 'faq-5',
    category: 'Flexibility',
    question: 'How far ahead should we enquire for peak seasons?',
    answer:
      'For peak-season Maldives water villas, Santorini caldera suites, or Patagonia eco-estancias, 5–8 months ahead offers the widest suite choice, though we regularly curate last-minute departures.',
  },
];

export const MILESTONES: Milestone[] = [
  {
    year: '2016',
    title: 'The Field Notebook Begins',
    description:
      'Founded in New York by architectural editors mapping hidden mountain refuges and coastal sanctuaries across Europe and the Himalayas.',
    metric: '6 Launch Countries',
  },
  {
    year: '2019',
    title: 'Direct Estate & Yacht Network',
    description:
      'Built direct relationships with unlisted private islands, Moroccan riads, and Patagonian conservation estancias.',
    metric: '85+ Sanctuary Partners',
  },
  {
    year: '2022',
    title: 'Direct WhatsApp Concierge Desk',
    description:
      'Replaced slow ticket portals with direct architect-to-traveler WhatsApp stewardship across every time zone.',
    metric: '< 5 Min Response',
  },
  {
    year: '2024',
    title: 'Regenerative Travel Charter',
    description:
      'Committed every expedition to verified marine reef restoration, wildlife corridor protection, and craft preservation.',
    metric: '46 Territories',
  },
  {
    year: '2026',
    title: 'Documentary Travel Atelier',
    description:
      'Trusted globally for combining calm editorial taste with seamless private expedition logistics.',
    metric: '4,800+ Travelers',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Elena Vance',
    role: 'Founder & Chief Curator',
    specialty: 'Mediterranean & Indian Ocean Sanctuaries',
    bio: 'Former architectural journal editor with 15 years scouting unlisted cliffside villas and boutique yachts.',
    image: '/images/travel/avatar1.jpg',
    countriesVisited: 68,
  },
  {
    id: 'team-2',
    name: 'Mateo Valdivia',
    role: 'Head of Expeditions',
    specialty: 'Patagonia, Swiss Alps & Iceland',
    bio: 'Certified alpine mountaineer crafting safe yet thrilling glacier, super-jeep, and high-pass routes.',
    image: '/images/travel/avatar2.jpg',
    countriesVisited: 54,
  },
  {
    id: 'team-3',
    name: 'Soraya Benali',
    role: 'Director of Cultural Access',
    specialty: 'North Africa, Silk Road & South Asia',
    bio: 'Art historian opening doors to master craft ateliers, private riads, and desert astronomical camps.',
    image: '/images/travel/avatar3.jpg',
    countriesVisited: 49,
  },
  {
    id: 'team-4',
    name: 'Liam Thorne',
    role: 'Lead Aviation & Concierge',
    specialty: 'Private Aviation & Marine Charters',
    bio: 'Orchestrates seamless multi-leg seaplane, rail, and superyacht logistics across all time zones.',
    image: '/images/travel/avatar4.jpg',
    countriesVisited: 61,
  },
];

export const PARTNER_LOGOS = [
  'AMAN SANCTUARIES',
  'SIX SENSES',
  'BELMOND RAIL',
  'EXPLORA PATAGONIA',
  'SINGITA RESERVES',
  'SONEVA ATOLLS',
  'BADRUTT’S PALACE',
  'ROYAL MANSOUR',
];

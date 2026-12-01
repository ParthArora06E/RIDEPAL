export type Region =
  | 'Asia'
  | 'Europe'
  | 'Africa'
  | 'Americas'
  | 'Oceania'
  | 'Middle East';

export type TravelType =
  | 'Adventure'
  | 'Wellness Retreat'
  | 'Cultural Journey'
  | 'Island Holiday'
  | 'Safari'
  | 'Honeymoon';

export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter' | 'Year-Round';

export type TripVibe = 'Adventure' | 'Relax' | 'Culture' | 'Romance';

export interface Coordinates {
  lat: number;
  lng: number;
}

export interface PointOfInterest {
  name: string;
  category: string;
  description: string;
  lat: number;
  lng: number;
}

export interface ItineraryDay {
  day: number;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
}

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: Region;
  type: TravelType;
  season: Season;
  tagline: string;
  summary: string;
  description: string;
  heroImage: string;
  gallery: string[];
  rating: number;
  reviewsCount: number;
  coordinates: Coordinates;
  bestTime: string;
  idealDuration: string;
  climate: string;
  currency: string;
  language: string;
  highlights: {
    title: string;
    detail: string;
    metric: string;
  }[];
  pointsOfInterest: PointOfInterest[];
  itinerary: ItineraryDay[];
  featured: boolean;
}

export interface PackageReview {
  id: string;
  author: string;
  location: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface TravelPackage {
  id: string;
  slug: string;
  title: string;
  destinationSlug: string;
  destinationName: string;
  region: Region;
  type: TravelType;
  vibes: TripVibe[];
  durationDays: number;
  durationLabel: string;
  price: number;
  rating: number;
  reviewsCount: number;
  shortDescription: string;
  overview: string;
  heroImage: string;
  gallery: string[];
  included: string[];
  excluded: string[];
  itinerary: ItineraryDay[];
  reviews: PackageReview[];
  featured: boolean;
  groupSize: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
  image: string;
}

export interface ExperienceItem {
  id: string;
  title: TravelType;
  subtitle: string;
  description: string;
  destinationsCount: number;
  startingPrice: number;
  image: string;
  accent: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  trip: string;
  rating: number;
  avatar: string;
  location: string;
}

export interface FAQItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  location: string;
  category: string;
  image: string;
  aspect: 'portrait' | 'landscape' | 'square';
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  image: string;
  countriesVisited: number;
}

export interface Milestone {
  year: string;
  title: string;
  description: string;
  metric: string;
}

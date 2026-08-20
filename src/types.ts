export type GalleryCategory =
  | 'ALL'
  | 'WEDDING'
  | 'ENGAGEMENT'
  | 'RECEPTION'
  | 'HALDI'
  | 'MEHNDI'
  | 'PRE-WEDDING'
  | 'BIRTHDAY'
  | 'PORTRAITS';

export interface GalleryPhoto {
  id: string;
  src: string;
  fallbackSrc?: string;
  alt: string;
  title: string;
  subtitle?: string;
  category: GalleryCategory;
  featured?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  tagline: string;
  features: string[];
}

export interface PackageItem {
  id: string;
  name: string;
  tier: string;
  popular?: boolean;
  tagline: string;
  deliverables: string[];
  idealFor: string;
}

export interface TestimonialItem {
  id: string;
  couple: string;
  event: string;
  location: string;
  quote: string;
  rating: number;
}

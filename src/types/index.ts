export interface NavLink {
  id: string;
  label: string;
  href: string;
}

export interface Service {
  id: string;
  title: string;
  shortDescription: string;
  features: string[];
  image: string;
  imageAlt: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface ProcessStep {
  id: string;
  step: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatar: string;
  rating: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  category: 'organizacao' | 'marcenaria' | 'treinamento';
  caption: string;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  role: string;
  tagline: string;
  description: string;
  url: string;
  whatsapp: string; // somente dígitos, formato internacional
  whatsappDisplay: string;
  whatsappMessage: string;
  instagram: string;
  instagramHandle: string;
  email: string;
  city: string;
  region: string;
  country: string;
  foundedYear: number;
  homesOrganized: number;
}

export type IconName =
  | 'clock'
  | 'sparkle'
  | 'leaf'
  | 'heart'
  | 'compass'
  | 'shield'
  | 'home'
  | 'ruler'
  | 'graduation';

export interface Stat {
  value: string;
  label: string;
}

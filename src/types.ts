export interface GalleryItem {
  id: string;
  title: string;
  category: 'polaroid' | 'mini-polaroid' | 'custom-frame' | 'couple' | 'birthday' | 'gift';
  categoryLabel: string;
  image: string;
  description: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  content: string;
  stars: number;
  date: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  image: string;
  priceTag: string;
  category: string;
}

export interface PricingCard {
  title: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  offerBadge?: string;
}

export interface FittingItem {
  id: string;
  title: string;
  price: number;
  description: string;
  image: string;
}

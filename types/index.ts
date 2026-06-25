export interface ItineraryDay {
  day: string;
  title: string;
  description: string;
  accommodation?: string;
  images?: string[];
}

export interface ItineraryPart {
  title: string;
  image: string;
  days: ItineraryDay[];
}

export interface Tour {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  duration: string;
  price: number;
  discountPrice?: number;
  image: string;
  category: string;
  highlights: string[];
  color: string;
  disableDefaultItineraryImages?: boolean;
  includes?: string[];
  excludes?: string[];
  keyDestinations?: string[];
  tourType?: string;
  tourMood?: string;
  itinerary?: ItineraryPart[];
  wildlife?: { name: string; image: string }[];
  useDefault?: boolean;
  showPrice?: boolean;
}

export interface Destination {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  images: string[];
  category: string;
  placesCount: number;
  featured: boolean;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  country: string;
  rating: number;
  text: string;
  avatar?: string;
  videoUrl?: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  title: string;
  description: string;
  category: string;
  location: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  date: string;
  image: string;
  category: string;
}

export interface BookingFormData {
  fullName: string;
  email: string;
  phone: string;
  tour: string;
  groupSize: string;
  startDate: string;
  specialRequests: string;
}

export type Language = 'en' | 'si';

export type ListingIntent = 'buy' | 'rent';
export type PropertyStatus = 'active' | 'pending' | 'sold' | 'rented' | 'draft';
export type PropertyType = 'house' | 'penthouse' | 'apartment' | 'villa' | 'townhouse' | 'estate' | 'land';
export type Amenity = 'pool' | 'garden' | 'waterfront' | 'parking' | 'furnished' | 'fireplace' | 'doorman' | 'terrace';

export type PropertyImage = {
  id: string;
  url: string;
  alt: string;
  isPrimary?: boolean;
};

export type Property = {
  id: string;
  slug: string;
  title: string;
  description: string;
  intent: ListingIntent;
  status: PropertyStatus;
  propertyType: PropertyType;
  location: {
    address: string;
    neighborhood: string;
    city: string;
    region: string;
    country: string;
    latitude: number;
    longitude: number;
  };
  pricing: {
    price: number;
    currency: 'USD' | 'GBP';
    hoaMonthly?: number;
    taxesAnnual?: number;
    deposit?: number;
    fees: string[];
  };
  bedrooms: number;
  bathrooms: number;
  squareFeet: number;
  lotSquareFeet?: number;
  yearBuilt?: number;
  images: PropertyImage[];
  amenities: Amenity[];
  highlights: string[];
  agent: {
    name: string;
    title: string;
    brokerage: string;
    phone: string;
    email: string;
    avatar: string;
  };
  availability?: string;
  createdAt: string;
  updatedAt: string;
  featured?: boolean;
  verified?: boolean;
  demo?: boolean;
};

export type PropertyFilters = {
  intent?: ListingIntent | 'all';
  location?: string;
  minPrice?: string;
  maxPrice?: string;
  propertyType?: PropertyType | 'all';
  bedrooms?: string;
  bathrooms?: string;
  minSquareFeet?: string;
  amenities?: Amenity[];
  sort?: 'relevant' | 'newest' | 'price-asc' | 'price-desc';
};

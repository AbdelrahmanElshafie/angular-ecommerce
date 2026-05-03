import { DateInfo, Image, LocalizedString } from './common.model';

export interface Vendor {
  id: string;
  handle: string; // URL-friendly identifier
  name: LocalizedString;
  description: LocalizedString;
  logo: Image;
  banner?: Image;
  rating: VendorRating;
  location?: VendorLocation;
  badges?: VendorBadge[];
  policies?: VendorPolicies;
  contactInfo?: VendorContact;
  stats?: VendorStats;
  dates: DateInfo;
}

export interface VendorRating {
  average: number;
  count: number;
}

export interface VendorLocation {
  city?: LocalizedString;
  country?: LocalizedString;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export interface VendorBadge {
  id: string;
  type: 'top_seller' | 'new' | 'fast_shipping' | 'verified' | 'eco_friendly';
  label: LocalizedString;
  icon?: string;
}

export interface VendorPolicies {
  returnPolicy?: LocalizedString;
  shippingPolicy?: LocalizedString;
  warrantyPolicy?: LocalizedString;
}

export interface VendorContact {
  email?: string;
  phone?: string;
  website?: string;
  socialMedia?: {
    facebook?: string;
    twitter?: string;
    instagram?: string;
  };
}

export interface VendorStats {
  totalProducts: number;
  totalSales?: number;
  responseTime?: string; // e.g., "within 24 hours"
  joinedDate: Date;
}

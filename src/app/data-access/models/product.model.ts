import { DateInfo, Image, LocalizedString, Price } from './common.model';
import { Vendor } from './vendor.model';

export interface Product {
  id: string;
  slug: string;
  name: LocalizedString;
  description: LocalizedString;
  shortDescription?: LocalizedString;
  images: Image[];
  price: Price;
  categoryId: string;
  category?: Category;
  vendorId: string;
  vendor?: Vendor;
  variants?: ProductVariant[];
  inventory: Inventory;
  specifications?: ProductSpecification[];
  tags?: string[];
  isFeatured?: boolean;
  isNew?: boolean;
  rating?: ProductRating;
  reviews?: Review[];
  relatedProductIds?: string[];
  seo?: SEOData;
  dates: DateInfo;
}

export interface ProductVariant {
  id: string;
  name: LocalizedString;
  options: VariantOption[];
  price?: Price; // Override product price if different
  sku: string;
  inventory: Inventory;
  images?: Image[];
}

export interface VariantOption {
  name: string; // e.g., "Color", "Size"
  value: string; // e.g., "Red", "Large"
}

export interface Inventory {
  quantity: number;
  isInStock: boolean;
  lowStockThreshold?: number;
  allowBackorder?: boolean;
}

export interface ProductSpecification {
  name: LocalizedString;
  value: LocalizedString;
}

export interface ProductRating {
  average: number;
  count: number;
  distribution: {
    [key: number]: number; // 1: 10, 2: 5, 3: 20, 4: 30, 5: 35
  };
}

export interface Review {
  id: string;
  productId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  title?: string;
  comment: string;
  images?: Image[];
  isVerifiedPurchase: boolean;
  helpfulCount: number;
  dates: DateInfo;
}

export interface Category {
  id: string;
  slug: string;
  name: LocalizedString;
  description?: LocalizedString;
  image?: Image;
  parentId?: string;
  subcategories?: Category[];
  productCount?: number;
  order?: number;
}

export interface SEOData {
  metaTitle?: LocalizedString;
  metaDescription?: LocalizedString;
  metaKeywords?: string[];
  ogImage?: string;
}

/**
 * Filter and search types
 */
export interface ProductFilters {
  categoryIds?: string[];
  vendorIds?: string[];
  priceRange?: {
    min: number;
    max: number;
  };
  rating?: number;
  inStock?: boolean;
  tags?: string[];
  search?: string;
}

export type ProductSortField =
  | 'name'
  | 'price'
  | 'rating'
  | 'createdAt'
  | 'popularity';

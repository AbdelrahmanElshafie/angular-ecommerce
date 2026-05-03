import { Product } from './product.model';
import { Vendor } from './vendor.model';
import { Category } from './product.model';

export interface SearchResult {
  products: Product[];
  vendors: Vendor[];
  categories: Category[];
  total: number;
  query: string;
}

export interface SearchSuggestion {
  type: 'product' | 'category' | 'vendor';
  id: string;
  text: string;
  image?: string;
  url: string;
}

export interface SearchQuery {
  q: string;
  filters?: {
    type?: ('product' | 'vendor' | 'category')[];
    categoryId?: string;
  };
  limit?: number;
}

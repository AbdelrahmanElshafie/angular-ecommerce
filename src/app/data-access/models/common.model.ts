/**
 * Common types used across the application
 */

export interface LocalizedString {
  en: string;
  ar?: string;
}

export interface Image {
  id: string;
  url: string;
  alt: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

export interface Price {
  amount: number;
  currency: string;
  compareAtAmount?: number; // For showing discounts
  locale?: string;
}

export interface DateInfo {
  createdAt: Date;
  updatedAt: Date;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface SortOption {
  field: string;
  direction: 'asc' | 'desc';
}

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

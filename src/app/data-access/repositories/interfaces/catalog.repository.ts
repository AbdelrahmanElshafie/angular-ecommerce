import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import {
  Category,
  Pagination,
  Product,
  ProductFilters,
  Review,
  SortOption,
} from '../../models';

/**
 * Repository interface for catalog/product operations
 * Implementations: MockCatalogRepository, FirebaseCatalogRepository
 */
export interface CatalogRepository {
  // Products
  getProducts(
    filters?: ProductFilters,
    sort?: SortOption,
    pagination?: Partial<Pagination>
  ): Observable<{ products: Product[]; pagination: Pagination }>;

  getProductById(id: string): Observable<Product>;

  getProductBySlug(slug: string): Observable<Product>;

  getFeaturedProducts(limit?: number): Observable<Product[]>;

  getRelatedProducts(productId: string, limit?: number): Observable<Product[]>;

  searchProducts(query: string, limit?: number): Observable<Product[]>;

  // Categories
  getCategories(): Observable<Category[]>;

  getCategoryById(id: string): Observable<Category>;

  getCategoryBySlug(slug: string): Observable<Category>;

  getCategoryTree(): Observable<Category[]>;

  // Reviews
  getProductReviews(
    productId: string,
    pagination?: Partial<Pagination>
  ): Observable<{ reviews: Review[]; pagination: Pagination }>;

  addReview(review: Omit<Review, 'id' | 'dates'>): Observable<Review>;
}

export const CATALOG_REPOSITORY = new InjectionToken<CatalogRepository>(
  'CatalogRepository',
  {
    providedIn: 'root',
    factory: () => {
      throw new Error(
        'CatalogRepository not provided! Make sure to configure the repository in app.config.ts'
      );
    },
  }
);

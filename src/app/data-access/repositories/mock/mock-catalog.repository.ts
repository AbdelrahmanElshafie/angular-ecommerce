import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { CatalogRepository } from '../interfaces/catalog.repository';
import {
  Category,
  Pagination,
  Product,
  ProductFilters,
  Review,
  SortOption,
} from '../../models';

/**
 * Mock implementation of CatalogRepository
 * Reads from JSON fixtures in src/assets/mocks/
 */
@Injectable()
export class MockCatalogRepository implements CatalogRepository {
  private products: Product[] = [];
  private categories: Category[] = [];
  private reviews: Review[] = [];

  constructor() {
    this.loadMockData();
  }

  /**
   * Load mock data from JSON fixtures
   * In production, this would fetch from assets/mocks/
   */
  private loadMockData(): void {
    // Load products from assets/mocks/products.json
    fetch('/assets/mocks/products.json')
      .then((res) => res.json())
      .then((data) => {
        this.products = data.map((p: any) => ({
          ...p,
          dates: {
            createdAt: new Date(p.dates.createdAt),
            updatedAt: new Date(p.dates.updatedAt),
          },
        }));
      })
      .catch(() => {
        // Fallback empty data
        this.products = [];
      });

    // Load categories from assets/mocks/categories.json
    fetch('/assets/mocks/categories.json')
      .then((res) => res.json())
      .then((data) => (this.categories = data))
      .catch(() => {
        this.categories = [];
      });

    // Load reviews from assets/mocks/reviews.json
    fetch('/assets/mocks/reviews.json')
      .then((res) => res.json())
      .then((data) => {
        this.reviews = data.map((r: any) => ({
          ...r,
          dates: {
            createdAt: new Date(r.dates.createdAt),
            updatedAt: new Date(r.dates.updatedAt),
          },
        }));
      })
      .catch(() => {
        this.reviews = [];
      });
  }

  /**
   * Get products with filtering, sorting, and pagination
   */
  getProducts(
    filters?: ProductFilters,
    sort?: SortOption,
    pagination?: Partial<Pagination>
  ): Observable<{ products: Product[]; pagination: Pagination }> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        let filtered = [...this.products];

        // Apply filters
        if (filters) {
          if (filters.categoryIds?.length) {
            filtered = filtered.filter((p) =>
              filters.categoryIds!.includes(p.categoryId)
            );
          }

          if (filters.vendorIds?.length) {
            filtered = filtered.filter((p) =>
              filters.vendorIds!.includes(p.vendorId)
            );
          }

          if (filters.priceRange) {
            filtered = filtered.filter(
              (p) =>
                p.price.amount >= filters.priceRange!.min &&
                p.price.amount <= filters.priceRange!.max
            );
          }

          if (filters.rating !== undefined) {
            filtered = filtered.filter(
              (p) => p.rating && p.rating.average >= filters.rating!
            );
          }

          if (filters.inStock !== undefined) {
            filtered = filtered.filter(
              (p) => p.inventory.isInStock === filters.inStock
            );
          }

          if (filters.tags?.length) {
            filtered = filtered.filter((p) =>
              filters.tags!.some((tag) => p.tags?.includes(tag))
            );
          }

          if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            filtered = filtered.filter(
              (p) =>
                p.name.en.toLowerCase().includes(searchLower) ||
                p.name.ar?.toLowerCase().includes(searchLower) ||
                p.description.en.toLowerCase().includes(searchLower) ||
                p.description.ar?.toLowerCase().includes(searchLower)
            );
          }
        }

        // Apply sorting
        if (sort) {
          filtered = this.sortProducts(filtered, sort);
        }

        // Apply pagination
        const page = pagination?.page || 1;
        const limit = pagination?.limit || 20;
        const total = filtered.length;
        const totalPages = Math.ceil(total / limit);
        const start = (page - 1) * limit;
        const end = start + limit;

        const paginatedProducts = filtered.slice(start, end);

        return {
          products: paginatedProducts,
          pagination: {
            page,
            limit,
            total,
            totalPages,
          },
        };
      })
    );
  }

  /**
   * Get product by ID
   */
  getProductById(id: string): Observable<Product> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const product = this.products.find((p) => p.id === id);
        if (!product) {
          throw new Error(`Product with ID ${id} not found`);
        }
        return product;
      })
    );
  }

  /**
   * Get product by slug
   */
  getProductBySlug(slug: string): Observable<Product> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const product = this.products.find((p) => p.slug === slug);
        if (!product) {
          throw new Error(`Product with slug ${slug} not found`);
        }
        return product;
      })
    );
  }

  /**
   * Get featured products
   */
  getFeaturedProducts(limit: number = 10): Observable<Product[]> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const featured = this.products.filter((p) => p.isFeatured);
        return featured.slice(0, limit);
      })
    );
  }

  /**
   * Get related products based on category and tags
   */
  getRelatedProducts(
    productId: string,
    limit: number = 6
  ): Observable<Product[]> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const product = this.products.find((p) => p.id === productId);
        if (!product) {
          return [];
        }

        // Find products with same category or similar tags
        let related = this.products.filter((p) => {
          if (p.id === productId) return false;
          if (p.categoryId === product.categoryId) return true;
          if (
            product.tags &&
            p.tags &&
            product.tags.some((tag) => p.tags!.includes(tag))
          ) {
            return true;
          }
          return false;
        });

        // Sort by relevance (same category first, then by rating)
        related.sort((a, b) => {
          if (a.categoryId === product.categoryId && b.categoryId !== product.categoryId) {
            return -1;
          }
          if (b.categoryId === product.categoryId && a.categoryId !== product.categoryId) {
            return 1;
          }
          return (b.rating?.average || 0) - (a.rating?.average || 0);
        });

        return related.slice(0, limit);
      })
    );
  }

  /**
   * Search products by query
   */
  searchProducts(query: string, limit: number = 20): Observable<Product[]> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const searchLower = query.toLowerCase();
        const results = this.products.filter(
          (p) =>
            p.name.en.toLowerCase().includes(searchLower) ||
            p.name.ar?.toLowerCase().includes(searchLower) ||
            p.description.en.toLowerCase().includes(searchLower) ||
            p.description.ar?.toLowerCase().includes(searchLower) ||
            p.tags?.some((tag) => tag.toLowerCase().includes(searchLower))
        );
        return results.slice(0, limit);
      })
    );
  }

  /**
   * Get all categories
   */
  getCategories(): Observable<Category[]> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => [...this.categories])
    );
  }

  /**
   * Get category by ID
   */
  getCategoryById(id: string): Observable<Category> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const category = this.categories.find((c) => c.id === id);
        if (!category) {
          throw new Error(`Category with ID ${id} not found`);
        }
        return category;
      })
    );
  }

  /**
   * Get category by slug
   */
  getCategoryBySlug(slug: string): Observable<Category> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const category = this.categories.find((c) => c.slug === slug);
        if (!category) {
          throw new Error(`Category with slug ${slug} not found`);
        }
        return category;
      })
    );
  }

  /**
   * Get category tree with parent-child relationships
   */
  getCategoryTree(): Observable<Category[]> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        // Build tree structure
        const categoryMap = new Map<string, Category>();
        const rootCategories: Category[] = [];

        // First pass: create map
        this.categories.forEach((cat) => {
          categoryMap.set(cat.id, { ...cat, subcategories: [] });
        });

        // Second pass: build tree
        this.categories.forEach((cat) => {
          const category = categoryMap.get(cat.id)!;
          if (cat.parentId) {
            const parent = categoryMap.get(cat.parentId);
            if (parent) {
              if (!parent.subcategories) {
                parent.subcategories = [];
              }
              parent.subcategories.push(category);
            }
          } else {
            rootCategories.push(category);
          }
        });

        // Sort by order
        const sortByOrder = (cats: Category[]) => {
          cats.sort((a, b) => (a.order || 0) - (b.order || 0));
          cats.forEach((cat) => {
            if (cat.subcategories?.length) {
              sortByOrder(cat.subcategories);
            }
          });
        };

        sortByOrder(rootCategories);
        return rootCategories;
      })
    );
  }

  /**
   * Get product reviews with pagination
   */
  getProductReviews(
    productId: string,
    pagination?: Partial<Pagination>
  ): Observable<{ reviews: Review[]; pagination: Pagination }> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const productReviews = this.reviews.filter(
          (r) => r.productId === productId
        );

        // Sort by date (newest first)
        productReviews.sort(
          (a, b) =>
            b.dates.createdAt.getTime() - a.dates.createdAt.getTime()
        );

        const page = pagination?.page || 1;
        const limit = pagination?.limit || 10;
        const total = productReviews.length;
        const totalPages = Math.ceil(total / limit);
        const start = (page - 1) * limit;
        const end = start + limit;

        return {
          reviews: productReviews.slice(start, end),
          pagination: {
            page,
            limit,
            total,
            totalPages,
          },
        };
      })
    );
  }

  /**
   * Add a new review
   */
  addReview(review: Omit<Review, 'id' | 'dates'>): Observable<Review> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const newReview: Review = {
          ...review,
          id: this.generateId(),
          dates: {
            createdAt: new Date(),
            updatedAt: new Date(),
          },
        };

        this.reviews.push(newReview);

        // Update product rating
        this.updateProductRating(review.productId);

        return newReview;
      })
    );
  }

  /**
   * Helper: Sort products
   */
  private sortProducts(products: Product[], sort: SortOption): Product[] {
    const sorted = [...products];

    sorted.sort((a, b) => {
      let aValue: any;
      let bValue: any;

      switch (sort.field) {
        case 'name':
          aValue = a.name.en.toLowerCase();
          bValue = b.name.en.toLowerCase();
          break;
        case 'price':
          aValue = a.price.amount;
          bValue = b.price.amount;
          break;
        case 'rating':
          aValue = a.rating?.average || 0;
          bValue = b.rating?.average || 0;
          break;
        case 'createdAt':
          aValue = a.dates.createdAt.getTime();
          bValue = b.dates.createdAt.getTime();
          break;
        case 'popularity':
          aValue = a.rating?.count || 0;
          bValue = b.rating?.count || 0;
          break;
        default:
          return 0;
      }

      if (sort.direction === 'asc') {
        return aValue > bValue ? 1 : aValue < bValue ? -1 : 0;
      } else {
        return aValue < bValue ? 1 : aValue > bValue ? -1 : 0;
      }
    });

    return sorted;
  }

  /**
   * Helper: Update product rating after new review
   */
  private updateProductRating(productId: string): void {
    const product = this.products.find((p) => p.id === productId);
    if (!product) return;

    const productReviews = this.reviews.filter((r) => r.productId === productId);
    if (productReviews.length === 0) return;

    const total = productReviews.reduce((sum, r) => sum + r.rating, 0);
    const average = total / productReviews.length;

    const distribution: { [key: number]: number } = {
      1: 0,
      2: 0,
      3: 0,
      4: 0,
      5: 0,
    };

    productReviews.forEach((r) => {
      distribution[r.rating] = (distribution[r.rating] || 0) + 1;
    });

    product.rating = {
      average: Math.round(average * 10) / 10,
      count: productReviews.length,
      distribution,
    };
  }

  /**
   * Helper: Generate random delay between 100-300ms
   */
  private getRandomDelay(): number {
    return Math.floor(Math.random() * 200) + 100;
  }

  /**
   * Helper: Generate unique ID
   */
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

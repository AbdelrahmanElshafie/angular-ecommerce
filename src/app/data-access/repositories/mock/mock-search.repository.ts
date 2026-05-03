import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { SearchRepository } from '../interfaces/search.repository';
import {
  Category,
  Product,
  SearchQuery,
  SearchResult,
  SearchSuggestion,
  Vendor,
} from '../../models';

/**
 * Mock implementation of SearchRepository
 * Provides search functionality across products, vendors, and categories
 */
@Injectable()
export class MockSearchRepository implements SearchRepository {
  private readonly RECENT_SEARCHES_KEY = 'araak_recent_searches';
  private readonly POPULAR_SEARCHES_KEY = 'araak_popular_searches';

  private products: Product[] = [];
  private vendors: Vendor[] = [];
  private categories: Category[] = [];

  constructor() {
    this.loadMockData();
    this.initializePopularSearches();
  }

  /**
   * Load mock data from fixtures
   */
  private loadMockData(): void {
    // Load products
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
        this.products = [];
      });

    // Load vendors
    fetch('/assets/mocks/vendors.json')
      .then((res) => res.json())
      .then((data) => {
        this.vendors = data.map((v: any) => ({
          ...v,
          dates: {
            createdAt: new Date(v.dates.createdAt),
            updatedAt: new Date(v.dates.updatedAt),
          },
        }));
      })
      .catch(() => {
        this.vendors = [];
      });

    // Load categories
    fetch('/assets/mocks/categories.json')
      .then((res) => res.json())
      .then((data) => (this.categories = data))
      .catch(() => {
        this.categories = [];
      });
  }

  /**
   * Initialize popular searches
   */
  private initializePopularSearches(): void {
    const stored = localStorage.getItem(this.POPULAR_SEARCHES_KEY);
    if (!stored) {
      const defaultPopular = [
        'laptop',
        'smartphone',
        'headphones',
        'camera',
        'watch',
        'shoes',
        'dress',
        'furniture',
        'books',
        'toys',
      ];
      localStorage.setItem(
        this.POPULAR_SEARCHES_KEY,
        JSON.stringify(defaultPopular)
      );
    }
  }

  /**
   * Search across products, vendors, and categories
   */
  search(query: SearchQuery): Observable<SearchResult> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const searchLower = query.q.toLowerCase();
        const limit = query.limit || 20;

        let products: Product[] = [];
        let vendors: Vendor[] = [];
        let categories: Category[] = [];

        // Determine which types to search
        const searchTypes = query.filters?.type || ['product', 'vendor', 'category'];

        // Search products
        if (searchTypes.includes('product')) {
          products = this.products.filter(
            (p) =>
              p.name.en.toLowerCase().includes(searchLower) ||
              p.name.ar?.toLowerCase().includes(searchLower) ||
              p.description.en.toLowerCase().includes(searchLower) ||
              p.description.ar?.toLowerCase().includes(searchLower) ||
              p.tags?.some((tag) => tag.toLowerCase().includes(searchLower))
          );

          // Apply category filter if provided
          if (query.filters?.categoryId) {
            products = products.filter(
              (p) => p.categoryId === query.filters!.categoryId
            );
          }

          // Sort by relevance (exact matches first, then by rating)
          products.sort((a, b) => {
            const aExact =
              a.name.en.toLowerCase() === searchLower ||
              a.name.ar?.toLowerCase() === searchLower;
            const bExact =
              b.name.en.toLowerCase() === searchLower ||
              b.name.ar?.toLowerCase() === searchLower;

            if (aExact && !bExact) return -1;
            if (!aExact && bExact) return 1;

            return (b.rating?.average || 0) - (a.rating?.average || 0);
          });

          products = products.slice(0, limit);
        }

        // Search vendors
        if (searchTypes.includes('vendor')) {
          vendors = this.vendors.filter(
            (v) =>
              v.name.en.toLowerCase().includes(searchLower) ||
              v.name.ar?.toLowerCase().includes(searchLower) ||
              v.description.en.toLowerCase().includes(searchLower) ||
              v.description.ar?.toLowerCase().includes(searchLower) ||
              v.handle.toLowerCase().includes(searchLower)
          );

          // Sort by rating
          vendors.sort((a, b) => b.rating.average - a.rating.average);
          vendors = vendors.slice(0, limit);
        }

        // Search categories
        if (searchTypes.includes('category')) {
          categories = this.categories.filter(
            (c) =>
              c.name.en.toLowerCase().includes(searchLower) ||
              c.name.ar?.toLowerCase().includes(searchLower) ||
              c.slug.toLowerCase().includes(searchLower)
          );

          // Sort by product count
          categories.sort(
            (a, b) => (b.productCount || 0) - (a.productCount || 0)
          );
          categories = categories.slice(0, limit);
        }

        const total = products.length + vendors.length + categories.length;

        return {
          products,
          vendors,
          categories,
          total,
          query: query.q,
        };
      })
    );
  }

  /**
   * Get search suggestions (autocomplete)
   */
  getSuggestions(query: string, limit: number = 10): Observable<SearchSuggestion[]> {
    return of(null).pipe(
      delay(this.getRandomDelay(50, 150)), // Faster for autocomplete
      map(() => {
        const searchLower = query.toLowerCase();
        const suggestions: SearchSuggestion[] = [];

        // Add product suggestions
        const productSuggestions = this.products
          .filter(
            (p) =>
              p.name.en.toLowerCase().includes(searchLower) ||
              p.name.ar?.toLowerCase().includes(searchLower)
          )
          .slice(0, 5)
          .map((p) => ({
            type: 'product' as const,
            id: p.id,
            text: p.name.en,
            image: p.images[0]?.url,
            url: `/products/${p.slug}`,
          }));

        suggestions.push(...productSuggestions);

        // Add category suggestions
        const categorySuggestions = this.categories
          .filter(
            (c) =>
              c.name.en.toLowerCase().includes(searchLower) ||
              c.name.ar?.toLowerCase().includes(searchLower)
          )
          .slice(0, 3)
          .map((c) => ({
            type: 'category' as const,
            id: c.id,
            text: c.name.en,
            image: c.image?.url,
            url: `/categories/${c.slug}`,
          }));

        suggestions.push(...categorySuggestions);

        // Add vendor suggestions
        const vendorSuggestions = this.vendors
          .filter(
            (v) =>
              v.name.en.toLowerCase().includes(searchLower) ||
              v.name.ar?.toLowerCase().includes(searchLower)
          )
          .slice(0, 2)
          .map((v) => ({
            type: 'vendor' as const,
            id: v.id,
            text: v.name.en,
            image: v.logo.url,
            url: `/vendors/${v.handle}`,
          }));

        suggestions.push(...vendorSuggestions);

        return suggestions.slice(0, limit);
      })
    );
  }

  /**
   * Get popular search queries
   */
  getPopularSearches(limit: number = 10): Observable<string[]> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const stored = localStorage.getItem(this.POPULAR_SEARCHES_KEY);
        const popular = stored ? JSON.parse(stored) : [];
        return popular.slice(0, limit);
      })
    );
  }

  /**
   * Get recent searches for a user
   */
  getRecentSearches(userId?: string, limit: number = 10): Observable<string[]> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const key = userId
          ? `${this.RECENT_SEARCHES_KEY}_${userId}`
          : this.RECENT_SEARCHES_KEY;

        const stored = localStorage.getItem(key);
        const recent = stored ? JSON.parse(stored) : [];
        return recent.slice(0, limit);
      })
    );
  }

  /**
   * Save a search query to recent searches
   */
  saveSearch(query: string, userId?: string): Observable<void> {
    return of(null).pipe(
      delay(this.getRandomDelay(50, 100)),
      map(() => {
        const key = userId
          ? `${this.RECENT_SEARCHES_KEY}_${userId}`
          : this.RECENT_SEARCHES_KEY;

        const stored = localStorage.getItem(key);
        let recent: string[] = stored ? JSON.parse(stored) : [];

        // Remove duplicate if exists
        recent = recent.filter((q) => q.toLowerCase() !== query.toLowerCase());

        // Add to beginning
        recent.unshift(query);

        // Keep only last 20
        recent = recent.slice(0, 20);

        localStorage.setItem(key, JSON.stringify(recent));

        // Update popular searches
        this.updatePopularSearches(query);
      })
    );
  }

  /**
   * Helper: Update popular searches
   */
  private updatePopularSearches(query: string): void {
    // This would track search frequency in a real app
    // For mock, we'll just ensure it's in the list
    const stored = localStorage.getItem(this.POPULAR_SEARCHES_KEY);
    let popular: string[] = stored ? JSON.parse(stored) : [];

    if (!popular.some((q) => q.toLowerCase() === query.toLowerCase())) {
      popular.push(query);
      // Keep only 50 popular searches
      popular = popular.slice(-50);
      localStorage.setItem(this.POPULAR_SEARCHES_KEY, JSON.stringify(popular));
    }
  }

  /**
   * Helper: Generate random delay
   */
  private getRandomDelay(min: number = 100, max: number = 300): number {
    return Math.floor(Math.random() * (max - min)) + min;
  }
}

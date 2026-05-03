import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { VendorRepository } from '../interfaces/vendor.repository';
import { Pagination, Product, Vendor } from '../../models';

/**
 * Mock implementation of VendorRepository
 * Reads from JSON fixtures in src/assets/mocks/
 */
@Injectable()
export class MockVendorRepository implements VendorRepository {
  private vendors: Vendor[] = [];
  private products: Product[] = [];

  constructor() {
    this.loadMockData();
  }

  /**
   * Load mock data from JSON fixtures
   */
  private loadMockData(): void {
    // Load vendors from assets/mocks/vendors.json
    fetch('/assets/mocks/vendors.json')
      .then((res) => res.json())
      .then((data) => {
        this.vendors = data.map((v: any) => ({
          ...v,
          dates: {
            createdAt: new Date(v.dates.createdAt),
            updatedAt: new Date(v.dates.updatedAt),
          },
          stats: v.stats
            ? {
                ...v.stats,
                joinedDate: new Date(v.stats.joinedDate),
              }
            : undefined,
        }));
      })
      .catch(() => {
        this.vendors = [];
      });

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
        this.products = [];
      });
  }

  /**
   * Get vendors with pagination
   */
  getVendors(
    pagination?: Partial<Pagination>
  ): Observable<{ vendors: Vendor[]; pagination: Pagination }> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const page = pagination?.page || 1;
        const limit = pagination?.limit || 20;
        const total = this.vendors.length;
        const totalPages = Math.ceil(total / limit);
        const start = (page - 1) * limit;
        const end = start + limit;

        const paginatedVendors = this.vendors.slice(start, end);

        return {
          vendors: paginatedVendors,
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
   * Get vendor by ID
   */
  getVendorById(id: string): Observable<Vendor> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const vendor = this.vendors.find((v) => v.id === id);
        if (!vendor) {
          throw new Error(`Vendor with ID ${id} not found`);
        }
        return vendor;
      })
    );
  }

  /**
   * Get vendor by handle (slug)
   */
  getVendorByHandle(handle: string): Observable<Vendor> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const vendor = this.vendors.find((v) => v.handle === handle);
        if (!vendor) {
          throw new Error(`Vendor with handle ${handle} not found`);
        }
        return vendor;
      })
    );
  }

  /**
   * Get featured vendors
   */
  getFeaturedVendors(limit: number = 10): Observable<Vendor[]> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        // Sort vendors by rating and get top ones
        const sorted = [...this.vendors].sort(
          (a, b) => b.rating.average - a.rating.average
        );
        return sorted.slice(0, limit);
      })
    );
  }

  /**
   * Get vendor products with pagination
   */
  getVendorProducts(
    vendorId: string,
    pagination?: Partial<Pagination>
  ): Observable<{ products: Product[]; pagination: Pagination }> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const vendorProducts = this.products.filter(
          (p) => p.vendorId === vendorId
        );

        // Sort by newest first
        vendorProducts.sort(
          (a, b) =>
            b.dates.createdAt.getTime() - a.dates.createdAt.getTime()
        );

        const page = pagination?.page || 1;
        const limit = pagination?.limit || 20;
        const total = vendorProducts.length;
        const totalPages = Math.ceil(total / limit);
        const start = (page - 1) * limit;
        const end = start + limit;

        return {
          products: vendorProducts.slice(start, end),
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
   * Search vendors by query
   */
  searchVendors(query: string, limit: number = 10): Observable<Vendor[]> {
    return of(null).pipe(
      delay(this.getRandomDelay()),
      map(() => {
        const searchLower = query.toLowerCase();
        const results = this.vendors.filter(
          (v) =>
            v.name.en.toLowerCase().includes(searchLower) ||
            v.name.ar?.toLowerCase().includes(searchLower) ||
            v.description.en.toLowerCase().includes(searchLower) ||
            v.description.ar?.toLowerCase().includes(searchLower) ||
            v.handle.toLowerCase().includes(searchLower)
        );
        return results.slice(0, limit);
      })
    );
  }

  /**
   * Helper: Generate random delay between 100-300ms
   */
  private getRandomDelay(): number {
    return Math.floor(Math.random() * 200) + 100;
  }
}

import { InjectionToken } from '@angular/core';
import { Observable } from 'rxjs';
import { Pagination, Product, Vendor } from '../../models';

/**
 * Repository interface for vendor operations
 * Implementations: MockVendorRepository, FirebaseVendorRepository
 */
export interface VendorRepository {
  getVendors(pagination?: Partial<Pagination>): Observable<{ vendors: Vendor[]; pagination: Pagination }>;

  getVendorById(id: string): Observable<Vendor>;

  getVendorByHandle(handle: string): Observable<Vendor>;

  getFeaturedVendors(limit?: number): Observable<Vendor[]>;

  getVendorProducts(
    vendorId: string,
    pagination?: Partial<Pagination>
  ): Observable<{ products: Product[]; pagination: Pagination }>;

  searchVendors(query: string, limit?: number): Observable<Vendor[]>;
}

export const VENDOR_REPOSITORY = new InjectionToken<VendorRepository>(
  'VendorRepository',
  {
    providedIn: 'root',
    factory: () => {
      throw new Error(
        'VendorRepository not provided! Make sure to configure the repository in app.config.ts'
      );
    },
  }
);

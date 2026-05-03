/**
 * Mock Repository Implementations
 *
 * These repositories use localStorage and JSON fixtures for data persistence.
 * Ideal for development, testing, and demos.
 *
 * Usage in app.config.ts:
 * ```typescript
 * import {
 *   MockAuthRepository,
 *   MockCatalogRepository,
 *   MockCartRepository
 * } from './data-access/repositories/mock';
 * import {
 *   AUTH_REPOSITORY,
 *   CATALOG_REPOSITORY,
 *   CART_REPOSITORY
 * } from './data-access/repositories/interfaces';
 *
 * export const appConfig: ApplicationConfig = {
 *   providers: [
 *     { provide: AUTH_REPOSITORY, useClass: MockAuthRepository },
 *     { provide: CATALOG_REPOSITORY, useClass: MockCatalogRepository },
 *     { provide: CART_REPOSITORY, useClass: MockCartRepository },
 *     // ... other repositories
 *   ]
 * };
 * ```
 */

export { MockAuthRepository } from './mock-auth.repository';
export { MockCatalogRepository } from './mock-catalog.repository';
export { MockCartRepository } from './mock-cart.repository';
export { MockCheckoutRepository } from './mock-checkout.repository';
export { MockOrderRepository } from './mock-order.repository';
export { MockSearchRepository } from './mock-search.repository';
export { MockVendorRepository } from './mock-vendor.repository';

import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withViewTransitions, withInMemoryScrolling } from '@angular/router';
import { provideClientHydration } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient, withFetch, withInterceptorsFromDi } from '@angular/common/http';
import { IMAGE_CONFIG } from '@angular/common';

import { routes } from './app.routes';
import { environment } from '../environments/environment';

// Repository providers
import {
  AUTH_REPOSITORY,
  CATALOG_REPOSITORY,
  CART_REPOSITORY,
  CHECKOUT_REPOSITORY,
  ORDER_REPOSITORY,
  SEARCH_REPOSITORY,
  VENDOR_REPOSITORY,
} from './data-access/repositories/interfaces';

// Mock repository implementations
import {
  MockAuthRepository,
  MockCatalogRepository,
  MockCartRepository,
  MockCheckoutRepository,
  MockOrderRepository,
  MockSearchRepository,
  MockVendorRepository,
} from './data-access/repositories/mock';

/**
 * Get repository providers based on environment
 * This allows easy switching between Mock and Firebase implementations
 */
function getRepositoryProviders() {
  // Check environment to determine which repositories to use
  const dataSource = environment.dataSource;

  if (dataSource === 'firebase') {
    // TODO: Import and use Firebase repositories when ready
    // import { FirebaseAuthRepository, ... } from './data-access/repositories/firebase';
    console.warn('Firebase repositories not yet implemented. Using mock repositories.');
  }

  // For now, always use mock repositories
  // When Firebase is ready, switch based on environment
  return [
    { provide: AUTH_REPOSITORY, useClass: MockAuthRepository },
    { provide: CATALOG_REPOSITORY, useClass: MockCatalogRepository },
    { provide: CART_REPOSITORY, useClass: MockCartRepository },
    { provide: CHECKOUT_REPOSITORY, useClass: MockCheckoutRepository },
    { provide: ORDER_REPOSITORY, useClass: MockOrderRepository },
    { provide: SEARCH_REPOSITORY, useClass: MockSearchRepository },
    { provide: VENDOR_REPOSITORY, useClass: MockVendorRepository },
  ];
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(
      routes,
      withViewTransitions(),
      withInMemoryScrolling({
        scrollPositionRestoration: 'enabled',
        anchorScrolling: 'enabled',
      })
    ),
    provideClientHydration(),
    provideAnimations(),
    provideHttpClient(withFetch(), withInterceptorsFromDi()),
    // Configure ngOptimizedImage
    {
      provide: IMAGE_CONFIG,
      useValue: {
        disableImageSizeWarning: false,
        disableImageLazyLoadWarning: false,
      },
    },
    // Repository providers
    ...getRepositoryProviders(),
  ],
};

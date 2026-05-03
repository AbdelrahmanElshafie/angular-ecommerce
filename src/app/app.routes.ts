import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/landing/landing.component').then((m) => m.LandingComponent),
    title: 'Araak - Premium Multivendor Marketplace',
    data: {
      seo: {
        description: 'Discover unique products from trusted vendors on Araak.',
      },
    },
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./features/catalog/pages/product-list/product-list.component').then(
        (m) => m.ProductListComponent
      ),
    title: 'Shop All Products | Araak',
    data: {
      seo: {
        description: 'Browse our complete product catalog from multiple vendors.',
      },
    },
  },
  {
    path: 'products/:slug',
    loadComponent: () =>
      import('./features/product/pages/product-detail/product-detail.component').then(
        (m) => m.ProductDetailComponent
      ),
  },
  {
    path: 'vendors',
    loadComponent: () =>
      import('./features/vendors/pages/vendor-list/vendor-list.component').then(
        (m) => m.VendorListComponent
      ),
    title: 'Our Vendors | Araak',
    data: {
      seo: {
        description: 'Explore our curated selection of trusted vendors.',
      },
    },
  },
  {
    path: 'vendors/:handle',
    loadComponent: () =>
      import('./features/vendors/pages/vendor-storefront/vendor-storefront.component').then(
        (m) => m.VendorStorefrontComponent
      ),
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./features/cart/pages/cart-page/cart-page.component').then(
        (m) => m.CartPageComponent
      ),
    title: 'Shopping Cart | Araak',
  },
  {
    path: 'checkout',
    loadComponent: () =>
      import('./features/checkout/pages/checkout-page/checkout-page.component').then(
        (m) => m.CheckoutPageComponent
      ),
    title: 'Checkout | Araak',
  },
  {
    path: 'auth',
    children: [
      {
        path: 'signin',
        loadComponent: () =>
          import('./features/auth/pages/signin/signin.component').then(
            (m) => m.SigninComponent
          ),
        title: 'Sign In | Araak',
      },
      {
        path: 'signup',
        loadComponent: () =>
          import('./features/auth/pages/signup/signup.component').then(
            (m) => m.SignupComponent
          ),
        title: 'Sign Up | Araak',
      },
      {
        path: '',
        redirectTo: 'signin',
        pathMatch: 'full',
      },
    ],
  },
  {
    path: 'orders',
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/orders/pages/order-list/order-list.component').then(
            (m) => m.OrderListComponent
          ),
        title: 'My Orders | Araak',
      },
      {
        path: ':id',
        loadComponent: () =>
          import('./features/orders/pages/order-detail/order-detail.component').then(
            (m) => m.OrderDetailComponent
          ),
        title: 'Order Details | Araak',
      },
    ],
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./features/profile/pages/profile-page/profile-page.component').then(
        (m) => m.ProfilePageComponent
      ),
    title: 'My Profile | Araak',
  },
  {
    path: 'search',
    loadComponent: () =>
      import('./features/search/pages/search-results/search-results.component').then(
        (m) => m.SearchResultsComponent
      ),
    title: 'Search | Araak',
  },
  {
    path: '**',
    loadComponent: () =>
      import('./core/pages/not-found/not-found.component').then((m) => m.NotFoundComponent),
    title: 'Page Not Found | Araak',
  },
];

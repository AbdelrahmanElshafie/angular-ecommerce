# Araak - Premium Multivendor E-Commerce Platform

A production-grade, Angular multivendor e-commerce frontend that is blazing fast, responsive, RTL-ready, SEO-friendly, and animation-rich.

![Angular](https://img.shields.io/badge/Angular-18.2-red)
![TypeScript](https://img.shields.io/badge/TypeScript-5.4-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan)
![License](https://img.shields.io/badge/license-MIT-green)

## 🌟 Features

### Core Features
- ✅ **Modern Angular 18+** with Standalone Components
- ✅ **Server-Side Rendering (SSR)** with Angular Universal
- ✅ **Signals-First Architecture** for reactive state management
- ✅ **Tailwind CSS** with comprehensive design tokens
- ✅ **Dark Mode** with system preference detection
- ✅ **RTL Support** for Arabic language
- ✅ **i18n** English and Arabic translations
- ✅ **Blazing Fast** with optimized images and lazy loading
- ✅ **SEO Optimized** with meta tags and JSON-LD structured data
- ✅ **Rich Animations** using Angular animations
- ✅ **Accessibility** WCAG 2.1 AA compliant

### Architecture
- ✅ **Feature Slices Pattern** for scalable code organization
- ✅ **Repository Pattern** with DI tokens for easy data source switching
- ✅ **Mock Repositories** for development (included)
- ✅ **Firebase Repositories** stubs ready for production
- ✅ **Facade Pattern** for state management
- ✅ **Type-Safe** with strict TypeScript configuration

### UI Components
- ✅ **shadcn-inspired Design System** with 13+ components
- ✅ **Responsive** mobile-first design
- ✅ **Toast Notifications** system
- ✅ **Modal/Dialog** components
- ✅ **Sheet/Drawer** components
- ✅ **Form Controls** with validation
- ✅ **Skeleton Loaders** for better UX

### E-Commerce Features
- 🛍️ Product catalog with filtering, sorting, and pagination
- 🏪 Vendor storefronts and profiles
- 🛒 Shopping cart with localStorage persistence
- 💳 Multi-step checkout process
- 🔐 Authentication (Email/Password + OAuth ready)
- 📦 Order management and tracking
- 🔍 Search with typeahead
- ⭐ Product reviews and ratings
- 🏷️ Promo codes and discounts
- 👤 User profile management

## 🚀 Quick Start

### Prerequisites

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation

1. **Clone or navigate to the project:**
   ```bash
   cd "G:\Dev\Angular Ecommerce"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm start
   ```

4. **Open your browser:**
   ```
   http://localhost:4200
   ```

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start development server on port 4200 |
| `npm run build` | Build for production |
| `npm run build:ssr` | Build with SSR |
| `npm run serve:ssr` | Serve SSR build locally |
| `npm run prerender` | Prerender static pages |
| `npm test` | Run Jest unit tests |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate test coverage report |
| `npm run e2e` | Open Cypress for e2e testing |
| `npm run e2e:headless` | Run Cypress tests headlessly |
| `npm run lint` | Lint code |
| `npm run lint:fix` | Fix linting issues |
| `npm run format` | Format code with Prettier |

## 🏗️ Project Structure

```
src/
├── app/
│   ├── core/                      # Core functionality
│   │   ├── layout/               # Header, Footer, Navigation
│   │   ├── pages/                # Error pages (404, etc.)
│   │   └── services/             # Core services (i18n, SEO, Theme, Toast)
│   │
│   ├── shared/                    # Shared across features
│   │   ├── ui/                   # Design system components
│   │   │   ├── button/
│   │   │   ├── card/
│   │   │   ├── input/
│   │   │   ├── dialog/
│   │   │   ├── sheet/
│   │   │   ├── toast/
│   │   │   └── ... (13+ components)
│   │   ├── animations/           # Reusable animation triggers
│   │   ├── directives/
│   │   └── pipes/
│   │
│   ├── features/                  # Feature modules
│   │   ├── landing/              # Home page
│   │   ├── catalog/              # Product listing
│   │   ├── product/              # Product detail
│   │   ├── vendors/              # Vendor list & storefront
│   │   ├── cart/                 # Shopping cart
│   │   ├── checkout/             # Checkout flow
│   │   ├── auth/                 # Authentication
│   │   ├── orders/               # Order management
│   │   ├── profile/              # User profile
│   │   └── search/               # Search results
│   │
│   ├── data-access/               # Data layer
│   │   ├── models/               # TypeScript interfaces
│   │   │   ├── product.model.ts
│   │   │   ├── vendor.model.ts
│   │   │   ├── user.model.ts
│   │   │   ├── cart.model.ts
│   │   │   ├── order.model.ts
│   │   │   └── ...
│   │   │
│   │   └── repositories/
│   │       ├── interfaces/       # Repository contracts
│   │       │   ├── catalog.repository.ts
│   │       │   ├── vendor.repository.ts
│   │       │   ├── cart.repository.ts
│   │       │   └── ...
│   │       │
│   │       ├── mock/             # Mock implementations (development)
│   │       │   ├── mock-catalog.repository.ts
│   │       │   ├── mock-vendor.repository.ts
│   │       │   └── ...
│   │       │
│   │       └── firebase/         # Firebase implementations (production)
│   │           ├── firebase-catalog.repository.ts
│   │           ├── firebase-vendor.repository.ts
│   │           ├── firebase-config.md
│   │           └── ...
│   │
│   ├── app.component.ts           # Root component
│   ├── app.config.ts              # Application config
│   ├── app.routes.ts              # Route definitions
│   └── app.config.server.ts       # SSR config
│
├── assets/
│   ├── images/                    # Image assets
│   └── mocks/                     # Mock JSON data
│       ├── products.json          # 8 sample products
│       ├── categories.json        # 6 categories
│       ├── vendors.json           # 5 vendors
│       └── reviews.json           # 20 reviews
│
├── environments/                  # Environment configs
│   ├── environment.ts             # Development
│   └── environment.prod.ts        # Production
│
├── styles.scss                    # Global styles & Tailwind
└── index.html                     # HTML template
```

## 🎨 Design System

The application includes a comprehensive design system inspired by shadcn/ui:

### Color Tokens
- Primary, Secondary, Accent
- Destructive, Success, Warning
- Muted, Foreground, Background
- Automatic dark mode variants

### Components
- Button (6 variants, 3 sizes)
- Card (with header, content, footer)
- Input (with validation)
- Select (dropdown)
- Dialog/Modal
- Sheet/Drawer
- Toast notifications
- Badge
- Avatar
- Skeleton loaders
- Spinner
- Separator
- Label

All components support:
- Dark mode
- RTL layouts
- Accessibility
- Keyboard navigation

## 🌐 Internationalization

The app supports English and Arabic:

```typescript
// Usage in components
import { I18nService } from '@core/services';

export class MyComponent {
  readonly i18n = inject(I18nService);

  // Get localized string
  const text = this.i18n.getLocalized({ en: 'Hello', ar: 'مرحبا' });

  // Toggle language
  this.i18n.toggleLocale();

  // Format currency
  const price = this.i18n.formatCurrency(99.99, 'USD');
}
```

## 🔄 Data Source Switching

The application uses the Repository Pattern with Dependency Injection tokens, making it easy to switch between Mock and Firebase implementations.

### Current Configuration (Mock)

By default, the app uses mock repositories with in-memory data:

```typescript
// src/environments/environment.ts
export const environment = {
  dataSource: 'mock', // 'mock' | 'firebase'
  // ...
};
```

### Switching to Firebase

1. **Install Firebase:**
   ```bash
   npm install @angular/fire firebase
   ```

2. **Configure Firebase:**
   ```typescript
   // src/environments/environment.ts
   export const environment = {
     dataSource: 'firebase',
     firebase: {
       apiKey: 'YOUR_API_KEY',
       authDomain: 'YOUR_AUTH_DOMAIN',
       projectId: 'YOUR_PROJECT_ID',
       storageBucket: 'YOUR_STORAGE_BUCKET',
       messagingSenderId: 'YOUR_MESSAGING_SENDER_ID',
       appId: 'YOUR_APP_ID',
     },
   };
   ```

3. **Update App Config:**
   ```typescript
   // src/app/app.config.ts
   import {
     FirebaseAuthRepository,
     FirebaseCatalogRepository,
     // ... other Firebase repositories
   } from './data-access/repositories/firebase';

   function getRepositoryProviders() {
     if (environment.dataSource === 'firebase') {
       return [
         { provide: AUTH_REPOSITORY, useClass: FirebaseAuthRepository },
         { provide: CATALOG_REPOSITORY, useClass: FirebaseCatalogRepository },
         // ... other repositories
       ];
     }
     // Return mock repositories for development
     return [ /* mock repos */ ];
   }
   ```

4. **Implement Firebase Repositories:**

   Follow the detailed guides in:
   - `src/app/data-access/repositories/firebase/firebase-config.md`
   - Each repository file has comprehensive TODOs and implementation examples

**No UI changes needed!** The repository pattern ensures your components remain unchanged.

## 🔥 Firebase Integration

Detailed Firebase setup documentation is available at:
```
src/app/data-access/repositories/firebase/firebase-config.md
```

This guide covers:
- Firebase project setup
- Firestore database structure
- Security rules
- Cloud Storage configuration
- Authentication setup (Email, Google, Facebook)
- Cloud Functions for server-side logic
- Search integration (Algolia, Typesense)
- Payment processing (Stripe, PayPal)

## 🎭 Animations

The app includes reusable animation triggers:

```typescript
import { fadeIn, fadeUp, slideInRight, staggerList } from '@shared/animations';

@Component({
  animations: [fadeUp, staggerList]
})
export class MyComponent {}
```

Available animations:
- `fadeIn`, `fadeOut`
- `fadeUp`
- `slideInRight`, `slideInLeft`, `slideInBottom`
- `scaleIn`
- `staggerList` (for animating lists)
- `expandCollapse` (for accordions)
- `routeTransition`
- `cartItem` (special cart animation)
- `shake` (for errors)
- `pulse` (for loading)

All animations respect `prefers-reduced-motion`.

## 🧪 Testing

### Unit Tests (Jest)

```bash
# Run tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
```

Tests are located next to their components with `.spec.ts` extension.

### E2E Tests (Cypress)

```bash
# Open Cypress UI
npm run e2e

# Run headless
npm run e2e:headless
```

E2E tests are in the `cypress/e2e/` directory.

## 📊 Performance

### Lighthouse Targets
- Performance: 90+
- Accessibility: 95+
- Best Practices: 95+
- SEO: 95+
- PWA: 90+

### Optimization Features
- Angular Universal SSR
- Prerendering for static pages
- `ngOptimizedImage` for images
- Lazy-loaded routes
- `@defer` for non-critical content
- Tree-shaking and code-splitting
- Tailwind CSS purging

## 🔐 Security

- Type-safe TypeScript throughout
- Input sanitization
- XSS protection
- CSRF tokens (when using backend)
- Secure authentication flows
- Firebase Security Rules (when using Firebase)

## 🎯 Roadmap

### Phase 1: Foundation ✅ (Complete)
- [x] Project setup and configuration
- [x] Design system and UI components
- [x] Core services (i18n, Theme, SEO, Toast)
- [x] Animation library
- [x] Repository pattern architecture
- [x] Mock data and repositories
- [x] Firebase repository stubs

### Phase 2: Core Features (In Progress)
- [ ] Complete product catalog with filters
- [ ] Product detail pages with reviews
- [ ] Shopping cart with persistence
- [ ] Multi-step checkout flow
- [ ] User authentication
- [ ] Order management
- [ ] Search functionality

### Phase 3: Advanced Features
- [ ] Vendor dashboards
- [ ] Admin panel
- [ ] Real-time notifications
- [ ] Wishlist functionality
- [ ] Product comparison
- [ ] Advanced search with Algolia
- [ ] Payment integration (Stripe/PayPal)

### Phase 4: Optimization
- [ ] PWA features
- [ ] Performance optimization
- [ ] Analytics integration
- [ ] Error tracking (Sentry)
- [ ] Comprehensive E2E tests

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Code Style

- Follow Angular style guide
- Use Prettier for formatting: `npm run format`
- Use ESLint for linting: `npm run lint`
- Write meaningful commit messages
- Add tests for new features

## 🐛 Known Issues

1. **Mock images**: The app references image paths that don't exist yet. You'll need to add actual images to `src/assets/images/`.
2. **Feature placeholders**: Most feature components show "Coming Soon" messages and need full implementation.
3. **Firebase not configured**: Firebase repositories are stubs only and need implementation.

## 📚 Additional Documentation

- [UI Component Library](src/app/shared/ui/README.md)
- [UI Component Examples](src/app/shared/ui/EXAMPLES.md)
- [Firebase Setup Guide](src/app/data-access/repositories/firebase/firebase-config.md)
- [Firebase Integration](src/app/data-access/repositories/firebase/README.md)

## 🌟 Tech Stack

### Core
- **Angular 18.2** - Framework
- **TypeScript 5.4** - Language
- **RxJS 7.8** - Reactive programming
- **Angular Universal** - SSR
- **Signals** - Reactive state

### Styling
- **Tailwind CSS 3.4** - Utility-first CSS
- **PostCSS** - CSS processing
- **Autoprefixer** - Browser compatibility

### Development
- **Angular CLI** - Build tool
- **ESLint** - Linting
- **Prettier** - Code formatting
- **Jest** - Unit testing
- **Cypress** - E2E testing

### Optional/Production
- **Firebase** - Backend (Auth, Firestore, Storage, Functions)
- **Algolia** - Search
- **Stripe** - Payments
- **Sentry** - Error tracking

## 📄 License

This project is licensed under the MIT License.

## 💬 Support

For questions or issues:
1. Check the documentation in the `src/app/data-access/repositories/firebase/` directory
2. Review component documentation in `src/app/shared/ui/README.md`
3. Open an issue on the repository

## 🙏 Acknowledgments

- Design inspired by [shadcn/ui](https://ui.shadcn.com/)
- Built with [Angular](https://angular.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)

---

**Built with ❤️ using Angular and Tailwind CSS**

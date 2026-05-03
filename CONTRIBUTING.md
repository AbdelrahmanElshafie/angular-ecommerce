# Contributing to Araak

Thank you for considering contributing to Araak! This document provides guidelines for contributing to the project.

## Development Setup

1. **Fork and clone the repository**
   ```bash
   git clone https://github.com/yourusername/araak.git
   cd araak
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create a branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

4. **Start development server**
   ```bash
   npm start
   ```

## Code Style

- Follow the [Angular Style Guide](https://angular.dev/style-guide)
- Use TypeScript strict mode
- Write meaningful commit messages
- Use Prettier for code formatting
- Use ESLint for linting

### Formatting

```bash
# Format code
npm run format

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix
```

## Component Guidelines

### Standalone Components
All new components should be standalone:

```typescript
@Component({
  selector: 'app-my-component',
  standalone: true,
  imports: [CommonModule, OtherComponent],
  templateUrl: './my-component.component.html',
})
export class MyComponent {}
```

### Use Signals
Prefer signals over traditional observables for local state:

```typescript
export class MyComponent {
  readonly count = signal(0);
  readonly doubled = computed(() => this.count() * 2);

  increment() {
    this.count.update(c => c + 1);
  }
}
```

### Dependency Injection
Use the `inject()` function:

```typescript
export class MyComponent {
  private readonly service = inject(MyService);
}
```

## Testing

### Unit Tests
- Write tests for all new components and services
- Use Jest for unit testing
- Aim for >80% code coverage

```bash
npm test
```

### E2E Tests
- Write E2E tests for critical user flows
- Use Cypress for E2E testing

```bash
npm run e2e
```

## Pull Request Process

1. **Update documentation** if needed
2. **Add tests** for new features
3. **Run tests** and ensure they pass
4. **Run linting** and fix any issues
5. **Update the README** if needed
6. **Create a Pull Request** with a clear description

### PR Title Format
- `feat: Add new feature`
- `fix: Fix bug in component`
- `docs: Update documentation`
- `style: Format code`
- `refactor: Refactor component`
- `test: Add tests`
- `chore: Update dependencies`

## Feature Implementation Priority

When implementing features, follow this priority:

1. **High Priority**
   - Product catalog with filters
   - Shopping cart functionality
   - Checkout process
   - User authentication

2. **Medium Priority**
   - Order management
   - Product reviews
   - Search functionality
   - Vendor storefronts

3. **Low Priority**
   - Admin dashboard
   - Advanced analytics
   - Social features
   - Wishlist

## Architecture Guidelines

### Repository Pattern
When adding new data sources:

1. Define interface in `src/app/data-access/repositories/interfaces/`
2. Create DI token
3. Implement mock repository in `mock/`
4. Add Firebase stub in `firebase/` with TODOs
5. Update `app.config.ts` providers

### Feature Slices
Organize features following this structure:

```
features/my-feature/
├── pages/              # Route components
├── components/         # Feature-specific components
├── services/          # Feature-specific services
└── my-feature.facade.ts  # State management facade
```

## Questions?

Feel free to open an issue for:
- Bug reports
- Feature requests
- Questions about the codebase
- Documentation improvements

Thank you for contributing! 🎉

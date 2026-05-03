# UI Component Usage Examples

Quick reference guide for common use cases with the Araak UI component library.

## Quick Start

Import components you need:

```typescript
import {
  ButtonComponent,
  CardComponent,
  InputComponent,
  ToastService
} from '@shared/ui';

@Component({
  standalone: true,
  imports: [
    ButtonComponent,
    CardComponent,
    InputComponent,
    // ... other components
  ]
})
```

---

## Common Patterns

### 1. Product Card

```html
<ui-card>
  <ui-card-header>
    <img src="product.jpg" alt="Product" class="w-full h-48 object-cover rounded-t-lg" />
  </ui-card-header>
  <ui-card-content>
    <ui-card-title>Product Name</ui-card-title>
    <ui-card-description>Product description goes here</ui-card-description>
    <div class="mt-4 flex items-center justify-between">
      <span class="text-2xl font-bold text-gray-900 dark:text-gray-100">$99.99</span>
      <ui-badge variant="success">In Stock</ui-badge>
    </div>
  </ui-card-content>
  <ui-card-footer>
    <ui-button variant="primary" fullWidth="true">
      Add to Cart
    </ui-button>
  </ui-card-footer>
</ui-card>
```

### 2. Login Form

```typescript
// component.ts
loginForm = this.fb.group({
  email: ['', [Validators.required, Validators.email]],
  password: ['', [Validators.required, Validators.minLength(8)]]
});

login() {
  if (this.loginForm.valid) {
    this.isLoading = true;
    // ... handle login
  }
}

getError(field: string): string {
  const control = this.loginForm.get(field);
  if (control?.hasError('required')) return 'This field is required';
  if (control?.hasError('email')) return 'Invalid email address';
  if (control?.hasError('minlength')) return 'Password must be at least 8 characters';
  return '';
}
```

```html
<!-- component.html -->
<ui-card>
  <ui-card-header>
    <ui-card-title>Login</ui-card-title>
    <ui-card-description>Enter your credentials to continue</ui-card-description>
  </ui-card-header>
  <ui-card-content>
    <form [formGroup]="loginForm" (ngSubmit)="login()">
      <div class="space-y-4">
        <ui-input
          label="Email"
          type="email"
          placeholder="you@example.com"
          formControlName="email"
          [error]="loginForm.get('email')?.touched ? getError('email') : ''"
          required
        ></ui-input>

        <ui-input
          label="Password"
          type="password"
          placeholder="Enter your password"
          formControlName="password"
          [error]="loginForm.get('password')?.touched ? getError('password') : ''"
          required
        ></ui-input>

        <ui-button
          type="submit"
          variant="primary"
          [fullWidth]="true"
          [loading]="isLoading"
          [disabled]="loginForm.invalid"
        >
          Sign In
        </ui-button>
      </div>
    </form>
  </ui-card-content>
</ui-card>
```

### 3. Shopping Cart Drawer

```typescript
// component.ts
isCartOpen = false;
cartItems: CartItem[] = [];

openCart() {
  this.isCartOpen = true;
}

removeItem(itemId: string) {
  // Remove logic
  this.toast.success('Item removed from cart');
}
```

```html
<!-- component.html -->
<ui-button variant="outline" (click)="openCart()">
  Cart ({{ cartItems.length }})
</ui-button>

<ui-sheet [open]="isCartOpen" (openChange)="isCartOpen = $event" side="right">
  <ui-sheet-header>
    <div class="flex items-center justify-between w-full">
      <ui-sheet-title>Shopping Cart</ui-sheet-title>
      <button (click)="isCartOpen = false" class="rounded-full p-1 hover:bg-gray-100">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
    <ui-sheet-description>{{ cartItems.length }} items in your cart</ui-sheet-description>
  </ui-sheet-header>

  <ui-sheet-content>
    <div *ngIf="cartItems.length === 0" class="text-center py-8">
      <p class="text-gray-500">Your cart is empty</p>
    </div>

    <div *ngFor="let item of cartItems" class="flex gap-4 py-4 border-b">
      <ui-avatar [src]="item.image" [alt]="item.name" size="lg"></ui-avatar>
      <div class="flex-1">
        <h4 class="font-medium">{{ item.name }}</h4>
        <p class="text-sm text-gray-500">{{ item.price | currency }}</p>
      </div>
      <ui-button variant="ghost" size="sm" (click)="removeItem(item.id)">
        Remove
      </ui-button>
    </div>
  </ui-sheet-content>

  <ui-sheet-footer>
    <div class="w-full space-y-2">
      <div class="flex justify-between text-lg font-semibold">
        <span>Total</span>
        <span>{{ getTotal() | currency }}</span>
      </div>
      <ui-button variant="primary" [fullWidth]="true">
        Checkout
      </ui-button>
    </div>
  </ui-sheet-footer>
</ui-sheet>
```

### 4. Confirmation Dialog

```typescript
// component.ts
showDeleteDialog = false;
itemToDelete?: Product;

confirmDelete(item: Product) {
  this.itemToDelete = item;
  this.showDeleteDialog = true;
}

deleteItem() {
  if (this.itemToDelete) {
    // Delete logic
    this.toast.success('Item deleted successfully');
    this.showDeleteDialog = false;
  }
}
```

```html
<!-- component.html -->
<ui-button variant="destructive" (click)="confirmDelete(product)">
  Delete
</ui-button>

<ui-dialog [open]="showDeleteDialog" (openChange)="showDeleteDialog = $event">
  <ui-dialog-header>
    <ui-dialog-title>Confirm Deletion</ui-dialog-title>
    <ui-dialog-description>
      Are you sure you want to delete "{{ itemToDelete?.name }}"? This action cannot be undone.
    </ui-dialog-description>
  </ui-dialog-header>

  <ui-dialog-footer>
    <ui-button variant="outline" (click)="showDeleteDialog = false">
      Cancel
    </ui-button>
    <ui-button variant="destructive" (click)="deleteItem()">
      Delete
    </ui-button>
  </ui-dialog-footer>
</ui-dialog>
```

### 5. Product Filters

```typescript
// component.ts
categories: SelectOption[] = [
  { value: 'all', label: 'All Categories' },
  { value: 'electronics', label: 'Electronics' },
  { value: 'clothing', label: 'Clothing' },
  { value: 'books', label: 'Books' }
];

sortOptions: SelectOption[] = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest First' }
];
```

```html
<!-- component.html -->
<div class="flex gap-4 mb-6">
  <ui-select
    label="Category"
    [options]="categories"
    [(ngModel)]="selectedCategory"
    class="flex-1"
  ></ui-select>

  <ui-select
    label="Sort By"
    [options]="sortOptions"
    [(ngModel)]="sortBy"
    class="flex-1"
  ></ui-select>
</div>
```

### 6. Loading States

```html
<!-- Product Grid with Skeletons -->
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
  <ng-container *ngIf="!loading; else loadingState">
    <ui-card *ngFor="let product of products">
      <!-- Product content -->
    </ui-card>
  </ng-container>

  <ng-template #loadingState>
    <ui-card *ngFor="let i of [1,2,3,4,5,6]">
      <ui-card-content>
        <ui-skeleton variant="rectangle" width="100%" height="200px"></ui-skeleton>
        <div class="mt-4 space-y-2">
          <ui-skeleton variant="text" width="80%"></ui-skeleton>
          <ui-skeleton variant="text" width="60%"></ui-skeleton>
          <ui-skeleton variant="text" width="40%"></ui-skeleton>
        </div>
      </ui-card-content>
    </ui-card>
  </ng-template>
</div>
```

### 7. User Profile Header

```html
<div class="flex items-center gap-4 p-4 border-b">
  <ui-avatar
    [src]="user.avatar"
    [fallback]="user.name"
    size="xl"
  ></ui-avatar>

  <div class="flex-1">
    <h2 class="text-xl font-semibold">{{ user.name }}</h2>
    <p class="text-gray-500">{{ user.email }}</p>
    <div class="flex gap-2 mt-2">
      <ui-badge variant="success">Verified</ui-badge>
      <ui-badge variant="secondary">Premium</ui-badge>
    </div>
  </div>

  <ui-button variant="outline">Edit Profile</ui-button>
</div>
```

### 8. Search with Filter

```typescript
// component.ts
searchForm = this.fb.group({
  query: [''],
  category: ['all'],
  minPrice: [0],
  maxPrice: [1000]
});

onSearch() {
  const filters = this.searchForm.value;
  // Perform search
}
```

```html
<!-- component.html -->
<ui-card>
  <ui-card-header>
    <ui-card-title>Search Products</ui-card-title>
  </ui-card-header>
  <ui-card-content>
    <form [formGroup]="searchForm" (ngSubmit)="onSearch()">
      <div class="space-y-4">
        <ui-input
          label="Search"
          placeholder="Search for products..."
          formControlName="query"
        ></ui-input>

        <ui-select
          label="Category"
          [options]="categories"
          formControlName="category"
        ></ui-select>

        <div class="grid grid-cols-2 gap-4">
          <ui-input
            label="Min Price"
            type="number"
            formControlName="minPrice"
          ></ui-input>

          <ui-input
            label="Max Price"
            type="number"
            formControlName="maxPrice"
          ></ui-input>
        </div>

        <ui-button type="submit" variant="primary" [fullWidth]="true">
          Search
        </ui-button>
      </div>
    </form>
  </ui-card-content>
</ui-card>
```

### 9. Toast Notifications

```typescript
// component.ts
constructor(private toast: ToastService) {}

addToCart(product: Product) {
  try {
    this.cartService.add(product);
    this.toast.success('Product added to cart!');
  } catch (error) {
    this.toast.error('Failed to add product to cart');
  }
}

checkout() {
  if (this.cartItems.length === 0) {
    this.toast.warning('Your cart is empty');
    return;
  }
  this.toast.info('Processing checkout...');
  // Checkout logic
}
```

### 10. Status Indicators

```html
<div class="space-y-2">
  <div class="flex items-center gap-2">
    <ui-badge variant="success">Active</ui-badge>
    <span>Order shipped</span>
  </div>

  <div class="flex items-center gap-2">
    <ui-badge variant="warning">Pending</ui-badge>
    <span>Payment processing</span>
  </div>

  <div class="flex items-center gap-2">
    <ui-badge variant="destructive">Failed</ui-badge>
    <span>Order cancelled</span>
  </div>

  <div class="flex items-center gap-2">
    <ui-badge variant="secondary">Draft</ui-badge>
    <span>Order in draft</span>
  </div>
</div>
```

---

## Component Combinations

### Full Page Layout Example

```html
<div class="container mx-auto p-6">
  <!-- Header -->
  <div class="flex items-center justify-between mb-8">
    <h1 class="text-3xl font-bold">Products</h1>
    <ui-button variant="primary" (click)="openCart()">
      <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
      Cart ({{ cartCount }})
    </ui-button>
  </div>

  <ui-separator class="mb-6"></ui-separator>

  <!-- Filters -->
  <ui-card class="mb-6">
    <ui-card-content>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ui-select label="Category" [options]="categories"></ui-select>
        <ui-select label="Sort By" [options]="sortOptions"></ui-select>
        <ui-input placeholder="Search products..." type="text"></ui-input>
      </div>
    </ui-card-content>
  </ui-card>

  <!-- Product Grid -->
  <div class="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
    <!-- Products here -->
  </div>
</div>
```

---

## Tips & Best Practices

1. **Always handle loading states** - Use spinners or skeletons for better UX
2. **Validate forms properly** - Show error messages using the error prop
3. **Use toast notifications** - Provide feedback for user actions
4. **Leverage dark mode** - All components support dark mode out of the box
5. **Accessibility** - Components include ARIA labels, test with screen readers
6. **Responsive design** - Use Tailwind responsive classes alongside components
7. **Type safety** - Import and use TypeScript types from components

---

## Need Help?

- Check the main README.md for full component API documentation
- All components are in `src/app/shared/ui/`
- Components are standalone and can be imported individually
- Use the barrel export `@shared/ui` for convenience

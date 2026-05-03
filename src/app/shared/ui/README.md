# Araak UI Component Library

A comprehensive, shadcn-inspired UI component library built with Angular standalone components and Tailwind CSS.

## Features

- Standalone Angular components (no module dependencies)
- Tailwind CSS styling with dark mode support
- Fully typed with TypeScript
- Accessibility-first (ARIA labels, keyboard navigation)
- Reactive Forms compatible
- Smooth animations using Angular animations
- Responsive design

## Components

### 1. Button Component

**Location:** `src/app/shared/ui/button/`

**Usage:**

```typescript
import { ButtonComponent } from '@shared/ui';

@Component({
  imports: [ButtonComponent]
})
```

```html
<ui-button variant="primary" size="md" [loading]="isLoading">
  Click me
</ui-button>
```

**Props:**
- `variant`: 'primary' | 'secondary' | 'ghost' | 'outline' | 'link' | 'destructive'
- `size`: 'sm' | 'md' | 'lg'
- `disabled`: boolean
- `loading`: boolean
- `type`: 'button' | 'submit' | 'reset'
- `fullWidth`: boolean

---

### 2. Card Components

**Location:** `src/app/shared/ui/card/`

**Usage:**

```typescript
import {
  CardComponent,
  CardHeaderComponent,
  CardContentComponent,
  CardFooterComponent,
  CardTitleComponent,
  CardDescriptionComponent
} from '@shared/ui';
```

```html
<ui-card>
  <ui-card-header>
    <ui-card-title>Card Title</ui-card-title>
    <ui-card-description>Card description goes here</ui-card-description>
  </ui-card-header>
  <ui-card-content>
    Card content...
  </ui-card-content>
  <ui-card-footer>
    Footer content
  </ui-card-footer>
</ui-card>
```

---

### 3. Badge Component

**Location:** `src/app/shared/ui/badge/`

**Usage:**

```typescript
import { BadgeComponent } from '@shared/ui';
```

```html
<ui-badge variant="success">Active</ui-badge>
<ui-badge variant="destructive">Error</ui-badge>
```

**Props:**
- `variant`: 'default' | 'secondary' | 'success' | 'warning' | 'destructive' | 'outline'

---

### 4. Input Component

**Location:** `src/app/shared/ui/input/`

**Usage:**

```typescript
import { InputComponent } from '@shared/ui';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
```

```html
<ui-input
  label="Email"
  placeholder="Enter your email"
  type="email"
  [formControl]="emailControl"
  [error]="emailControl.hasError('email') ? 'Invalid email' : ''"
  helperText="We'll never share your email"
  required
></ui-input>
```

**Props:**
- `label`: string
- `placeholder`: string
- `type`: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url'
- `error`: string
- `helperText`: string
- `disabled`: boolean
- `required`: boolean
- `id`: string

---

### 5. Sheet/Drawer Component

**Location:** `src/app/shared/ui/sheet/`

**Usage:**

```typescript
import {
  SheetComponent,
  SheetHeaderComponent,
  SheetContentComponent,
  SheetFooterComponent,
  SheetTitleComponent,
  SheetDescriptionComponent
} from '@shared/ui';
```

```html
<ui-sheet [open]="isOpen" (openChange)="isOpen = $event" side="right">
  <ui-sheet-header>
    <ui-sheet-title>Sheet Title</ui-sheet-title>
    <ui-sheet-description>Sheet description</ui-sheet-description>
  </ui-sheet-header>
  <ui-sheet-content>
    Content goes here
  </ui-sheet-content>
  <ui-sheet-footer>
    <ui-button (click)="isOpen = false">Close</ui-button>
  </ui-sheet-footer>
</ui-sheet>
```

**Props:**
- `open`: boolean
- `side`: 'left' | 'right'
- `openChange`: EventEmitter<boolean>

**Features:**
- Slide-in animation from left or right
- Backdrop with click-to-close
- ESC key to close
- Body scroll lock when open

---

### 6. Dialog/Modal Component

**Location:** `src/app/shared/ui/dialog/`

**Usage:**

```typescript
import {
  DialogComponent,
  DialogHeaderComponent,
  DialogContentComponent,
  DialogFooterComponent,
  DialogTitleComponent,
  DialogDescriptionComponent
} from '@shared/ui';
```

```html
<ui-dialog [open]="isDialogOpen" (openChange)="isDialogOpen = $event">
  <ui-dialog-header>
    <ui-dialog-title>Confirm Action</ui-dialog-title>
    <ui-dialog-description>Are you sure you want to proceed?</ui-dialog-description>
  </ui-dialog-header>
  <ui-dialog-content>
    Dialog content here
  </ui-dialog-content>
  <ui-dialog-footer>
    <ui-button variant="outline" (click)="isDialogOpen = false">Cancel</ui-button>
    <ui-button variant="primary">Confirm</ui-button>
  </ui-dialog-footer>
</ui-dialog>
```

**Props:**
- `open`: boolean
- `closeOnBackdropClick`: boolean (default: true)
- `openChange`: EventEmitter<boolean>

**Features:**
- Center modal with backdrop
- Scale-in animation
- ESC key to close
- Body scroll lock when open

---

### 7. Toast Component

**Location:** `src/app/shared/ui/toast/`

**Usage:**

Add the toast container to your app component:

```html
<!-- app.component.html -->
<ui-toast-container></ui-toast-container>
```

Use the ToastService to show toasts:

```typescript
import { ToastService } from '@shared/ui';

constructor(private toast: ToastService) {}

showSuccess() {
  this.toast.success('Operation completed successfully!');
}

showError() {
  this.toast.error('An error occurred', 5000);
}

showWarning() {
  this.toast.warning('Please be careful');
}

showInfo() {
  this.toast.info('Here is some information');
}
```

**ToastService Methods:**
- `success(message: string, duration?: number)`
- `error(message: string, duration?: number)`
- `warning(message: string, duration?: number)`
- `info(message: string, duration?: number)`
- `show(message: string, type: 'success' | 'error' | 'warning' | 'info', duration?: number)`

**Features:**
- Auto-dismiss after duration (default 5000ms)
- Slide-in animation
- Multiple toasts stacked
- Different icons for each type

---

### 8. Skeleton Component

**Location:** `src/app/shared/ui/skeleton/`

**Usage:**

```typescript
import { SkeletonComponent } from '@shared/ui';
```

```html
<!-- Text skeleton -->
<ui-skeleton variant="text" width="200px"></ui-skeleton>

<!-- Circle skeleton (avatar) -->
<ui-skeleton variant="circle" width="48px" height="48px"></ui-skeleton>

<!-- Rectangle skeleton -->
<ui-skeleton variant="rectangle" width="100%" height="200px"></ui-skeleton>
```

**Props:**
- `variant`: 'text' | 'circle' | 'rectangle'
- `width`: string (CSS width value)
- `height`: string (CSS height value)

**Features:**
- Shimmer animation effect
- Dark mode support
- Responsive sizing

---

### 9. Spinner Component

**Location:** `src/app/shared/ui/spinner/`

**Usage:**

```typescript
import { SpinnerComponent } from '@shared/ui';
```

```html
<ui-spinner size="md" label="Loading..."></ui-spinner>
<ui-spinner size="lg" [centered]="true"></ui-spinner>
```

**Props:**
- `size`: 'sm' | 'md' | 'lg' | 'xl'
- `label`: string (optional text label)
- `centered`: boolean (center the spinner)

---

### 10. Select Component

**Location:** `src/app/shared/ui/select/`

**Usage:**

```typescript
import { SelectComponent, SelectOption } from '@shared/ui';

options: SelectOption[] = [
  { value: '1', label: 'Option 1' },
  { value: '2', label: 'Option 2' },
  { value: '3', label: 'Option 3', disabled: true }
];
```

```html
<ui-select
  label="Choose an option"
  placeholder="Select..."
  [options]="options"
  [formControl]="selectControl"
  [error]="selectControl.hasError('required') ? 'This field is required' : ''"
  required
></ui-select>
```

**Props:**
- `label`: string
- `placeholder`: string
- `options`: SelectOption[]
- `error`: string
- `helperText`: string
- `disabled`: boolean
- `required`: boolean
- `id`: string
- `selectionChange`: EventEmitter<any>

**Features:**
- Reactive Forms compatible (ControlValueAccessor)
- Keyboard navigation (ESC to close)
- Disabled options support
- Custom option rendering
- Error state styling

---

## Accessibility

All components follow accessibility best practices:

- Proper ARIA labels and roles
- Keyboard navigation support
- Focus management
- Screen reader friendly
- High contrast support
- Respects `prefers-reduced-motion`

## Dark Mode

All components support dark mode using Tailwind's `dark:` variant. Dark mode is automatically applied based on system preferences or can be toggled manually.

## Animations

Components use Angular animations from `@shared/animations` for smooth transitions:

- Fade in/out
- Slide in/out
- Scale in/out
- Backdrop fade

## TypeScript

All components are fully typed with TypeScript interfaces and types exported for your convenience.

## Barrel Exports

Import any component from the barrel export:

```typescript
import {
  ButtonComponent,
  CardComponent,
  InputComponent,
  // ... etc
} from '@shared/ui';
```

## Examples

### Form Example

```html
<form [formGroup]="myForm">
  <ui-input
    label="Name"
    formControlName="name"
    [error]="getError('name')"
    required
  ></ui-input>

  <ui-select
    label="Country"
    [options]="countries"
    formControlName="country"
    required
  ></ui-select>

  <ui-button
    type="submit"
    [loading]="isSubmitting"
    [disabled]="myForm.invalid"
  >
    Submit
  </ui-button>
</form>
```

### Loading State Example

```html
<ui-card *ngIf="!loading; else loadingTemplate">
  <ui-card-header>
    <ui-card-title>Product Name</ui-card-title>
  </ui-card-header>
  <ui-card-content>
    Product details...
  </ui-card-content>
</ui-card>

<ng-template #loadingTemplate>
  <ui-card>
    <ui-card-header>
      <ui-skeleton variant="text" width="200px"></ui-skeleton>
    </ui-card-header>
    <ui-card-content>
      <ui-skeleton variant="rectangle" width="100%" height="100px"></ui-skeleton>
    </ui-card-content>
  </ui-card>
</ng-template>
```

### Dialog with Form Example

```html
<ui-dialog [open]="isOpen" (openChange)="isOpen = $event">
  <ui-dialog-header>
    <ui-dialog-title>Add New Item</ui-dialog-title>
    <ui-dialog-description>Fill in the details below</ui-dialog-description>
  </ui-dialog-header>

  <ui-dialog-content>
    <form [formGroup]="itemForm">
      <ui-input
        label="Item Name"
        formControlName="name"
        required
      ></ui-input>
    </form>
  </ui-dialog-content>

  <ui-dialog-footer>
    <ui-button variant="outline" (click)="isOpen = false">Cancel</ui-button>
    <ui-button variant="primary" (click)="saveItem()">Save</ui-button>
  </ui-dialog-footer>
</ui-dialog>
```

## Contributing

When adding new components:

1. Create component in appropriate directory under `src/app/shared/ui/`
2. Follow the existing naming conventions
3. Add exports to `index.ts`
4. Include TypeScript types
5. Add Tailwind classes with dark mode variants
6. Implement accessibility features
7. Add animations where appropriate
8. Document the component in this README

## License

Part of the Araak E-commerce Application

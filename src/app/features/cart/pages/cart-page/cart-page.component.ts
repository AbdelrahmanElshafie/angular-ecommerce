import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SeoService, I18nService, ToastService } from '../../../../core/services';
import { ButtonComponent } from '../../../../shared/ui/button/button.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { trigger, transition, style, animate } from '@angular/animations';

interface CartItem {
  id: string;
  productId: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  quantity: number;
  inStock: boolean;
  vendor: string;
}

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent, FormsModule],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
    trigger('slideOut', [
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'translateX(-100%)' })),
      ]),
    ]),
  ],
  template: `
    <div class="cart-page min-h-screen bg-gradient-to-br from-background via-background to-primary-50/10 dark:to-primary-950/10">
      <div class="container py-8 lg:py-12">
        <!-- Page Header -->
        <div class="mb-8" @fadeIn>
          <h1 class="text-4xl md:text-5xl font-bold mb-2">
            {{ i18n.locale() === 'ar' ? 'سلة التسوق' : 'Shopping Cart' }}
          </h1>
          <p class="text-lg text-muted-foreground">
            {{ i18n.locale() === 'ar'
              ? 'راجع العناصر في سلة التسوق الخاصة بك'
              : 'Review items in your shopping cart' }}
          </p>
        </div>

        @if (cartItems().length > 0) {
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Cart Items Section -->
            <div class="lg:col-span-2 space-y-6">
              <!-- Cart Items Card -->
              <ui-card class="p-6" @fadeIn>
                <div class="flex items-center justify-between mb-6">
                  <h2 class="text-2xl font-semibold">
                    {{ i18n.locale() === 'ar' ? 'العناصر' : 'Items' }} ({{ cartItems().length }})
                  </h2>
                  <button
                    (click)="clearCart()"
                    class="text-sm text-red-600 hover:text-red-700 transition-colors duration-300"
                  >
                    {{ i18n.locale() === 'ar' ? 'مسح السلة' : 'Clear Cart' }}
                  </button>
                </div>

                <!-- Cart Items List -->
                <div class="space-y-4">
                  @for (item of cartItems(); track item.id) {
                    <div class="cart-item flex gap-4 p-4 rounded-lg border-2 border-border hover:border-primary/50 transition-all duration-300" @slideOut>
                      <!-- Product Image -->
                      <div
                        class="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0 cursor-pointer group"
                        (click)="viewProduct(item.productId)"
                      >
                        <img
                          [src]="item.image"
                          [alt]="item.name"
                          class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                      </div>

                      <!-- Product Info -->
                      <div class="flex-1 min-w-0">
                        <h3
                          class="font-semibold mb-1 cursor-pointer hover:text-primary transition-colors duration-300"
                          (click)="viewProduct(item.productId)"
                        >
                          {{ item.name }}
                        </h3>
                        <p class="text-sm text-muted-foreground mb-2">{{ item.vendor }}</p>

                        @if (item.inStock) {
                          <div class="flex items-center gap-2 text-sm text-green-600 mb-3">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                            </svg>
                            <span>{{ i18n.locale() === 'ar' ? 'متوفر' : 'In Stock' }}</span>
                          </div>
                        } @else {
                          <div class="flex items-center gap-2 text-sm text-red-600 mb-3">
                            <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                              <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd" />
                            </svg>
                            <span>{{ i18n.locale() === 'ar' ? 'غير متوفر' : 'Out of Stock' }}</span>
                          </div>
                        }

                        <!-- Quantity Controls -->
                        <div class="flex items-center gap-4">
                          <div class="flex items-center border-2 border-border rounded-lg overflow-hidden">
                            <button
                              (click)="decreaseQuantity(item.id)"
                              class="w-8 h-8 flex items-center justify-center hover:bg-primary/10 transition-colors duration-300"
                              [disabled]="item.quantity === 1"
                            >
                              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
                              </svg>
                            </button>
                            <span class="w-12 text-center font-medium">{{ item.quantity }}</span>
                            <button
                              (click)="increaseQuantity(item.id)"
                              class="w-8 h-8 flex items-center justify-center hover:bg-primary/10 transition-colors duration-300"
                            >
                              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                              </svg>
                            </button>
                          </div>

                          <button
                            (click)="removeItem(item.id)"
                            class="text-sm text-muted-foreground hover:text-red-600 transition-colors duration-300 flex items-center gap-1"
                          >
                            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                            {{ i18n.locale() === 'ar' ? 'إزالة' : 'Remove' }}
                          </button>
                        </div>
                      </div>

                      <!-- Price -->
                      <div class="text-right flex flex-col justify-between">
                        <div>
                          <div class="text-xl font-bold text-primary">\${{ item.price * item.quantity }}</div>
                          @if (item.originalPrice) {
                            <div class="text-sm text-muted-foreground line-through">\${{ item.originalPrice * item.quantity }}</div>
                          }
                        </div>
                        <div class="text-sm text-muted-foreground">\${{ item.price }} {{ i18n.locale() === 'ar' ? 'لكل' : 'each' }}</div>
                      </div>
                    </div>
                  }
                </div>
              </ui-card>

              <!-- Coupon Code -->
              <ui-card class="p-6" @fadeIn>
                <h3 class="font-semibold mb-4">{{ i18n.locale() === 'ar' ? 'كود الخصم' : 'Coupon Code' }}</h3>
                <div class="flex gap-3">
                  <input
                    type="text"
                    [(ngModel)]="couponCode"
                    [placeholder]="i18n.locale() === 'ar' ? 'أدخل الكود' : 'Enter coupon code'"
                    class="flex-1 px-4 py-2 rounded-lg border-2 border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none"
                  />
                  <button
                    (click)="applyCoupon()"
                    class="px-6 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 font-medium"
                  >
                    {{ i18n.locale() === 'ar' ? 'تطبيق' : 'Apply' }}
                  </button>
                </div>
                @if (appliedCoupon()) {
                  <div class="mt-3 flex items-center gap-2 text-sm text-green-600">
                    <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                    </svg>
                    <span>{{ i18n.locale() === 'ar' ? 'تم تطبيق الكود' : 'Coupon applied' }}: {{ appliedCoupon() }}</span>
                  </div>
                }
              </ui-card>
            </div>

            <!-- Order Summary Section -->
            <div class="lg:col-span-1">
              <ui-card class="p-6 sticky top-4" @fadeIn>
                <h2 class="text-2xl font-semibold mb-6">
                  {{ i18n.locale() === 'ar' ? 'ملخص الطلب' : 'Order Summary' }}
                </h2>

                <div class="space-y-4 mb-6">
                  <div class="flex justify-between text-muted-foreground">
                    <span>{{ i18n.locale() === 'ar' ? 'المجموع الفرعي' : 'Subtotal' }}</span>
                    <span class="font-medium text-foreground">\${{ subtotal() }}</span>
                  </div>

                  @if (discount() > 0) {
                    <div class="flex justify-between text-green-600">
                      <span>{{ i18n.locale() === 'ar' ? 'الخصم' : 'Discount' }}</span>
                      <span class="font-medium">-\${{ discount() }}</span>
                    </div>
                  }

                  <div class="flex justify-between text-muted-foreground">
                    <span>{{ i18n.locale() === 'ar' ? 'الشحن' : 'Shipping' }}</span>
                    <span class="font-medium text-foreground">
                      @if (shipping() === 0) {
                        <span class="text-green-600">{{ i18n.locale() === 'ar' ? 'مجاني' : 'FREE' }}</span>
                      } @else {
                        <span>\${{ shipping() }}</span>
                      }
                    </span>
                  </div>

                  <div class="flex justify-between text-muted-foreground">
                    <span>{{ i18n.locale() === 'ar' ? 'الضريبة' : 'Tax' }}</span>
                    <span class="font-medium text-foreground">\${{ tax() }}</span>
                  </div>

                  <div class="border-t pt-4">
                    <div class="flex justify-between text-xl font-bold">
                      <span>{{ i18n.locale() === 'ar' ? 'المجموع' : 'Total' }}</span>
                      <span class="text-primary">\${{ total() }}</span>
                    </div>
                  </div>

                  @if (savings() > 0) {
                    <div class="p-3 rounded-lg bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-400 text-sm">
                      <div class="flex items-center gap-2">
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                        </svg>
                        <span class="font-medium">{{ i18n.locale() === 'ar' ? 'وفّرت' : 'You saved' }} \${{ savings() }}!</span>
                      </div>
                    </div>
                  }
                </div>

                <div class="space-y-3">
                  <button
                    (click)="proceedToCheckout()"
                    class="w-full py-3 px-6 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 font-semibold text-lg hover:scale-105"
                  >
                    {{ i18n.locale() === 'ar' ? 'المتابعة للدفع' : 'Proceed to Checkout' }}
                  </button>
                  <button
                    (click)="continueShopping()"
                    class="w-full py-2 px-6 rounded-lg border-2 border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 font-medium"
                  >
                    {{ i18n.locale() === 'ar' ? 'متابعة التسوق' : 'Continue Shopping' }}
                  </button>
                </div>

                <!-- Security Badge -->
                <div class="mt-6 pt-6 border-t">
                  <div class="flex items-center gap-3 text-sm text-muted-foreground">
                    <svg class="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                      <path fill-rule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                    </svg>
                    <span>{{ i18n.locale() === 'ar' ? 'دفع آمن ومشفر' : 'Secure & Encrypted Payment' }}</span>
                  </div>
                </div>
              </ui-card>
            </div>
          </div>
        } @else {
          <!-- Empty Cart State -->
          <div class="text-center py-16" @fadeIn>
            <ui-card class="p-12 max-w-lg mx-auto">
              <div class="w-32 h-32 mx-auto mb-6 relative">
                <svg class="w-full h-full text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <div class="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-full animate-pulse"></div>
              </div>

              <h3 class="text-3xl font-bold mb-3">
                {{ i18n.locale() === 'ar' ? 'سلة التسوق فارغة' : 'Your cart is empty' }}
              </h3>
              <p class="text-lg text-muted-foreground mb-8">
                {{ i18n.locale() === 'ar'
                  ? 'ابدأ التسوق لإضافة المنتجات إلى سلتك'
                  : 'Start shopping to add items to your cart' }}
              </p>

              <button
                (click)="continueShopping()"
                class="px-8 py-4 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 font-semibold text-lg hover:scale-105"
              >
                {{ i18n.locale() === 'ar' ? 'ابدأ التسوق' : 'Start Shopping' }}
              </button>
            </ui-card>
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-5px); }
    }

    .cart-item {
      animation: float 4s ease-in-out infinite;
    }

    .cart-item:nth-child(2n) {
      animation-delay: 0.5s;
    }

    .cart-item:nth-child(3n) {
      animation-delay: 1s;
    }
  `],
})
export class CartPageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  readonly i18n = inject(I18nService);

  // Signals
  cartItems = signal<CartItem[]>([
    {
      id: '1',
      productId: '1',
      name: 'Premium Leather Jacket',
      price: 299,
      originalPrice: 399,
      image: '/assets/images/products/malvestida-u79wy47kvVs-unsplash.jpg',
      quantity: 1,
      inStock: true,
      vendor: 'Fashion Gallery',
    },
    {
      id: '2',
      productId: '2',
      name: 'Minimalist Watch',
      price: 189,
      originalPrice: 249,
      image: '/assets/images/products/c-d-x-PDX_a_82obo-unsplash.jpg',
      quantity: 2,
      inStock: true,
      vendor: 'Fashion Gallery',
    },
    {
      id: '3',
      productId: '3',
      name: 'Designer Sunglasses',
      price: 159,
      image: '/assets/images/products/malvestida-DMl5gT0yr6s-unsplash.jpg',
      quantity: 1,
      inStock: false,
      vendor: 'Fashion Gallery',
    },
  ]);

  couponCode = signal('');
  appliedCoupon = signal('');

  // Computed values
  subtotal = computed(() => {
    return this.cartItems().reduce((sum, item) => sum + item.price * item.quantity, 0);
  });

  discount = computed(() => {
    if (this.appliedCoupon() === 'SAVE20') {
      return Math.round(this.subtotal() * 0.2);
    }
    return 0;
  });

  shipping = computed(() => {
    const sub = this.subtotal();
    return sub >= 100 ? 0 : 15;
  });

  tax = computed(() => {
    return Math.round((this.subtotal() - this.discount()) * 0.08);
  });

  total = computed(() => {
    return this.subtotal() - this.discount() + this.shipping() + this.tax();
  });

  savings = computed(() => {
    return this.cartItems().reduce((sum, item) => {
      if (item.originalPrice) {
        return sum + (item.originalPrice - item.price) * item.quantity;
      }
      return sum;
    }, 0) + this.discount();
  });

  ngOnInit(): void {
    this.seo.updateTags({
      title: 'Shopping Cart - Araak Marketplace',
      description: 'Review and manage items in your shopping cart.',
      keywords: ['cart', 'shopping cart', 'checkout', 'purchase'],
      type: 'website',
    });
  }

  increaseQuantity(itemId: string): void {
    this.cartItems.update(items =>
      items.map(item =>
        item.id === itemId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  }

  decreaseQuantity(itemId: string): void {
    this.cartItems.update(items =>
      items.map(item =>
        item.id === itemId && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  }

  removeItem(itemId: string): void {
    this.cartItems.update(items => items.filter(item => item.id !== itemId));
    this.toast.info('Item removed from cart');
  }

  clearCart(): void {
    this.cartItems.set([]);
    this.appliedCoupon.set('');
    this.toast.info('All items removed from cart');
  }

  applyCoupon(): void {
    const code = this.couponCode().toUpperCase();
    if (code === 'SAVE20') {
      this.appliedCoupon.set(code);
      this.toast.success('20% discount applied successfully!');
    } else if (code) {
      this.toast.error('The coupon code is invalid or expired');
    }
  }

  proceedToCheckout(): void {
    this.router.navigate(['/checkout']);
  }

  continueShopping(): void {
    this.router.navigate(['/products']);
  }

  viewProduct(productId: string): void {
    this.router.navigate(['/product', productId]);
  }
}

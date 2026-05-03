import { Component, OnInit, inject, signal, computed, HostListener, PLATFORM_ID } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { SeoService, I18nService, ToastService } from '../../../../core/services';
import { ButtonComponent } from '../../../../shared/ui/button/button.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { trigger, transition, style, animate, state } from '@angular/animations';

interface Review {
  id: string;
  author: string;
  avatar: string;
  rating: number;
  date: string;
  comment: string;
  helpful: number;
  images?: string[];
}

interface RelatedProduct {
  id: string;
  name: string;
  price: number;
  image: string;
  rating: number;
}

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
    trigger('slideIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-20px)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'translateX(0)' })),
      ]),
    ]),
    trigger('zoomIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.9)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'scale(1)' })),
      ]),
    ]),
  ],
  template: `
    <div class="product-detail-page min-h-screen bg-gradient-to-br from-background via-background to-primary-50/10 dark:to-primary-950/10">
      <div class="container py-8 lg:py-12">
        <!-- Breadcrumb -->
        <nav class="mb-8" @fadeIn>
          <div class="flex items-center gap-2 text-sm text-muted-foreground">
            <a routerLink="/" class="hover:text-primary transition-colors duration-300">
              {{ i18n.locale() === 'ar' ? 'الرئيسية' : 'Home' }}
            </a>
            <span>/</span>
            <a routerLink="/products" class="hover:text-primary transition-colors duration-300">
              {{ i18n.locale() === 'ar' ? 'المنتجات' : 'Products' }}
            </a>
            <span>/</span>
            <span class="text-foreground font-medium">{{ product.name }}</span>
          </div>
        </nav>

        <!-- Product Detail Grid -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16" @fadeIn>
          <!-- Image Gallery -->
          <div class="space-y-4" @slideIn>
            <!-- Main Image -->
            <div class="main-image-container relative overflow-hidden rounded-2xl bg-card shadow-xl group">
              <img
                [src]="selectedImage()"
                [alt]="product.name"
                class="w-full aspect-square object-cover transition-transform duration-700 ease-out"
                [class.scale-110]="isZoomed()"
                (mouseenter)="onImageHover()"
                (mouseleave)="onImageLeave()"
              />

              <!-- Image Navigation -->
              <div class="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <button
                  (click)="previousImage()"
                  class="w-12 h-12 rounded-full bg-white/90 dark:bg-gray-800/90 shadow-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 hover:scale-110"
                  [disabled]="currentImageIndex() === 0"
                >
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  (click)="nextImage()"
                  class="w-12 h-12 rounded-full bg-white/90 dark:bg-gray-800/90 shadow-lg flex items-center justify-center hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 hover:scale-110"
                  [disabled]="currentImageIndex() === product.images.length - 1"
                >
                  <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>

              <!-- Zoom Indicator -->
              @if (isZoomed()) {
                <div class="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm backdrop-blur-sm">
                  {{ i18n.locale() === 'ar' ? 'تكبير' : 'Zoomed' }}
                </div>
              }

              <!-- Discount Badge -->
              @if (product.discount) {
                <div class="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm shadow-lg animate-pulse">
                  {{ product.discount }}
                </div>
              }
            </div>

            <!-- Thumbnail Gallery -->
            <div class="grid grid-cols-5 gap-3">
              @for (img of product.images; track img; let i = $index) {
                <button
                  (click)="selectImage(i)"
                  class="thumbnail-btn aspect-square rounded-lg overflow-hidden border-2 transition-all duration-300"
                  [class.border-primary]="currentImageIndex() === i"
                  [class.border-transparent]="currentImageIndex() !== i"
                  [class.scale-95]="currentImageIndex() !== i"
                  [class.shadow-lg]="currentImageIndex() === i"
                >
                  <img [src]="img" [alt]="product.name" class="w-full h-full object-cover hover:scale-110 transition-transform duration-300" />
                </button>
              }
            </div>
          </div>

          <!-- Product Info -->
          <div class="space-y-6" @slideIn>
            <!-- Title & Rating -->
            <div>
              <h1 class="text-4xl font-bold mb-3 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                {{ product.name }}
              </h1>
              <div class="flex items-center gap-4 mb-4">
                <div class="flex items-center gap-1">
                  @for (star of [1, 2, 3, 4, 5]; track star) {
                    <svg
                      class="w-5 h-5 transition-transform duration-300 hover:scale-125"
                      [class.text-yellow-400]="star <= product.rating"
                      [class.text-gray-300]="star > product.rating"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  }
                </div>
                <span class="text-sm text-muted-foreground">
                  {{ product.rating }} ({{ product.reviews }} {{ i18n.locale() === 'ar' ? 'تقييم' : 'reviews' }})
                </span>
              </div>
            </div>

            <!-- Price -->
            <div class="flex items-baseline gap-4">
              <span class="text-5xl font-bold text-primary">
                \${{ product.price }}
              </span>
              @if (product.originalPrice) {
                <span class="text-2xl text-muted-foreground line-through">
                  \${{ product.originalPrice }}
                </span>
              }
            </div>

            <!-- Description -->
            <p class="text-lg text-muted-foreground leading-relaxed">
              {{ product.description }}
            </p>

            <!-- Stock Status -->
            <div class="flex items-center gap-2">
              <div
                class="w-3 h-3 rounded-full animate-pulse"
                [class.bg-green-500]="product.inStock"
                [class.bg-red-500]="!product.inStock"
              ></div>
              <span
                class="font-medium"
                [class.text-green-600]="product.inStock"
                [class.text-red-600]="!product.inStock"
              >
                {{ product.inStock
                  ? (i18n.locale() === 'ar' ? 'متوفر في المخزون' : 'In Stock')
                  : (i18n.locale() === 'ar' ? 'غير متوفر' : 'Out of Stock')
                }}
              </span>
            </div>

            <!-- Quantity & Add to Cart -->
            <ui-card class="p-6 space-y-4 bg-gradient-to-br from-card to-primary-50/30 dark:to-primary-950/30 border-2 border-primary/20">
              <div class="flex items-center gap-6">
                <!-- Quantity Selector -->
                <div class="flex items-center gap-3">
                  <span class="font-medium text-sm">{{ i18n.locale() === 'ar' ? 'الكمية:' : 'Quantity:' }}</span>
                  <div class="flex items-center border-2 border-primary/30 rounded-lg overflow-hidden">
                    <button
                      (click)="decreaseQuantity()"
                      class="w-10 h-10 flex items-center justify-center hover:bg-primary/10 transition-colors duration-300"
                      [disabled]="quantity() === 1"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4" />
                      </svg>
                    </button>
                    <span class="w-12 text-center font-semibold">{{ quantity() }}</span>
                    <button
                      (click)="increaseQuantity()"
                      class="w-10 h-10 flex items-center justify-center hover:bg-primary/10 transition-colors duration-300"
                    >
                      <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                      </svg>
                    </button>
                  </div>
                </div>

                <!-- Add to Cart Button -->
                <button
                  (click)="addToCart()"
                  [disabled]="!product.inStock"
                  class="flex-1 btn-cart py-4 px-8 rounded-xl font-semibold text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span class="flex items-center justify-center gap-2">
                    <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    {{ i18n.locale() === 'ar' ? 'أضف إلى السلة' : 'Add to Cart' }}
                  </span>
                </button>
              </div>

              <!-- Wishlist Button -->
              <button
                (click)="toggleWishlist()"
                class="w-full py-3 px-6 rounded-lg border-2 border-primary/30 hover:bg-primary/10 transition-all duration-300 flex items-center justify-center gap-2 font-medium"
              >
                <svg
                  class="w-5 h-5 transition-all duration-300"
                  [class.fill-red-500]="isInWishlist()"
                  [class.text-red-500]="isInWishlist()"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
                {{ isInWishlist()
                  ? (i18n.locale() === 'ar' ? 'في المفضلة' : 'In Wishlist')
                  : (i18n.locale() === 'ar' ? 'أضف للمفضلة' : 'Add to Wishlist')
                }}
              </button>
            </ui-card>

            <!-- Product Specifications -->
            <ui-card class="p-6">
              <h3 class="text-xl font-bold mb-4">
                {{ i18n.locale() === 'ar' ? 'المواصفات' : 'Specifications' }}
              </h3>
              <div class="space-y-3">
                @for (spec of product.specifications; track spec.label) {
                  <div class="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                    <span class="text-muted-foreground">{{ spec.label }}</span>
                    <span class="font-medium">{{ spec.value }}</span>
                  </div>
                }
              </div>
            </ui-card>

            <!-- Vendor Info -->
            <ui-card class="p-6 bg-gradient-to-br from-card to-accent/10">
              <div class="flex items-center gap-4">
                <img
                  [src]="product.vendor.logo"
                  [alt]="product.vendor.name"
                  class="w-16 h-16 rounded-full object-cover border-2 border-primary/30"
                />
                <div class="flex-1">
                  <h4 class="font-bold text-lg">{{ product.vendor.name }}</h4>
                  <div class="flex items-center gap-1 text-sm text-muted-foreground">
                    <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span>{{ product.vendor.rating }} ({{ product.vendor.reviews }} reviews)</span>
                  </div>
                </div>
                <button
                  (click)="viewVendor()"
                  class="px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-colors duration-300 font-medium"
                >
                  {{ i18n.locale() === 'ar' ? 'زيارة المتجر' : 'Visit Store' }}
                </button>
              </div>
            </ui-card>
          </div>
        </div>

        <!-- Reviews Section -->
        <div class="mb-16" @fadeIn>
          <div class="flex items-center justify-between mb-8">
            <h2 class="text-3xl font-bold">
              {{ i18n.locale() === 'ar' ? 'التقييمات' : 'Customer Reviews' }}
            </h2>
            <button class="px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 font-medium hover:scale-105">
              {{ i18n.locale() === 'ar' ? 'اكتب تقييم' : 'Write a Review' }}
            </button>
          </div>

          <!-- Reviews Summary -->
          <ui-card class="p-8 mb-8 bg-gradient-to-br from-card to-primary-50/20 dark:to-primary-950/20">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
              <!-- Overall Rating -->
              <div class="text-center">
                <div class="text-6xl font-bold text-primary mb-2">{{ product.rating }}</div>
                <div class="flex items-center justify-center gap-1 mb-2">
                  @for (star of [1, 2, 3, 4, 5]; track star) {
                    <svg
                      class="w-6 h-6"
                      [class.text-yellow-400]="star <= product.rating"
                      [class.text-gray-300]="star > product.rating"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  }
                </div>
                <p class="text-muted-foreground">{{ i18n.locale() === 'ar' ? 'بناءً على' : 'Based on' }} {{ product.reviews }} {{ i18n.locale() === 'ar' ? 'تقييم' : 'reviews' }}</p>
              </div>

              <!-- Rating Breakdown -->
              <div class="space-y-3">
                @for (rating of [5, 4, 3, 2, 1]; track rating) {
                  <div class="flex items-center gap-3">
                    <span class="text-sm font-medium w-8">{{ rating }} ★</span>
                    <div class="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                      <div
                        class="h-full bg-gradient-to-r from-yellow-400 to-yellow-500 transition-all duration-1000 ease-out"
                        [style.width.%]="getRatingPercentage(rating)"
                      ></div>
                    </div>
                    <span class="text-sm text-muted-foreground w-12">{{ getRatingPercentage(rating) }}%</span>
                  </div>
                }
              </div>
            </div>
          </ui-card>

          <!-- Individual Reviews -->
          <div class="space-y-6">
            @for (review of reviews; track review.id) {
              <ui-card class="p-6 hover:shadow-lg transition-shadow duration-300" @zoomIn>
                <div class="flex items-start gap-4">
                  <!-- Avatar -->
                  <img
                    [src]="review.avatar"
                    [alt]="review.author"
                    class="w-12 h-12 rounded-full object-cover"
                  />

                  <!-- Review Content -->
                  <div class="flex-1">
                    <div class="flex items-center justify-between mb-2">
                      <div>
                        <h4 class="font-bold">{{ review.author }}</h4>
                        <div class="flex items-center gap-2">
                          <div class="flex items-center gap-1">
                            @for (star of [1, 2, 3, 4, 5]; track star) {
                              <svg
                                class="w-4 h-4"
                                [class.text-yellow-400]="star <= review.rating"
                                [class.text-gray-300]="star > review.rating"
                                fill="currentColor"
                                viewBox="0 0 20 20"
                              >
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            }
                          </div>
                          <span class="text-sm text-muted-foreground">{{ review.date }}</span>
                        </div>
                      </div>
                      <button class="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 12h.01M12 12h.01M19 12h.01M6 12a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0zm7 0a1 1 0 11-2 0 1 1 0 012 0z" />
                        </svg>
                      </button>
                    </div>

                    <p class="text-muted-foreground mb-4">{{ review.comment }}</p>

                    <!-- Review Images -->
                    @if (review.images && review.images.length > 0) {
                      <div class="flex gap-2 mb-4">
                        @for (img of review.images; track img) {
                          <img
                            [src]="img"
                            alt="Review image"
                            class="w-20 h-20 object-cover rounded-lg cursor-pointer hover:scale-110 transition-transform duration-300"
                          />
                        }
                      </div>
                    }

                    <!-- Helpful Button -->
                    <button class="text-sm text-muted-foreground hover:text-primary transition-colors duration-300 flex items-center gap-2">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
                      </svg>
                      {{ i18n.locale() === 'ar' ? 'مفيد' : 'Helpful' }} ({{ review.helpful }})
                    </button>
                  </div>
                </div>
              </ui-card>
            }
          </div>
        </div>

        <!-- Related Products -->
        <div @fadeIn>
          <h2 class="text-3xl font-bold mb-8">
            {{ i18n.locale() === 'ar' ? 'منتجات مشابهة' : 'Related Products' }}
          </h2>
          <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
            @for (relatedProduct of relatedProducts; track relatedProduct.id) {
              <div
                class="related-product-card cursor-pointer group"
                (click)="viewProduct(relatedProduct.id)"
                @zoomIn
              >
                <ui-card class="overflow-hidden hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                  <div class="aspect-square overflow-hidden">
                    <img
                      [src]="relatedProduct.image"
                      [alt]="relatedProduct.name"
                      class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div class="p-4">
                    <h3 class="font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                      {{ relatedProduct.name }}
                    </h3>
                    <div class="flex items-center justify-between">
                      <span class="text-xl font-bold text-primary">\${{ relatedProduct.price }}</span>
                      <div class="flex items-center gap-1">
                        <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span class="text-sm">{{ relatedProduct.rating }}</span>
                      </div>
                    </div>
                  </div>
                </ui-card>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [`
    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-10px); }
    }

    .main-image-container {
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.05) 0%, rgba(168, 85, 247, 0.05) 100%);
    }

    .thumbnail-btn {
      background: rgba(255, 255, 255, 0.5);
      backdrop-filter: blur(10px);
    }

    .thumbnail-btn:hover {
      transform: scale(1.05);
    }

    .btn-cart {
      background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
      color: white;
      box-shadow: 0 10px 25px -5px rgba(99, 102, 241, 0.4);
      position: relative;
      overflow: hidden;
    }

    .btn-cart:hover:not(:disabled) {
      transform: translateY(-2px);
      box-shadow: 0 15px 35px -5px rgba(99, 102, 241, 0.5);
    }

    .btn-cart:active:not(:disabled) {
      transform: translateY(0);
    }

    .btn-cart::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
      transition: left 0.5s;
    }

    .btn-cart:hover::before {
      left: 100%;
    }

    .related-product-card {
      animation: float 6s ease-in-out infinite;
    }

    .related-product-card:nth-child(2) {
      animation-delay: 0.5s;
    }

    .related-product-card:nth-child(3) {
      animation-delay: 1s;
    }

    .related-product-card:nth-child(4) {
      animation-delay: 1.5s;
    }
  `],
})
export class ProductDetailComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  private readonly platformId = inject(PLATFORM_ID);
  readonly i18n = inject(I18nService);

  // Signals
  currentImageIndex = signal(0);
  isZoomed = signal(false);
  quantity = signal(1);
  isInWishlist = signal(false);
  selectedImage = computed(() => this.product.images[this.currentImageIndex()]);

  // Mock Product Data
  product = {
    id: '1',
    name: 'Premium Leather Jacket',
    price: 299,
    originalPrice: 399,
    discount: '-25%',
    rating: 4.8,
    reviews: 127,
    description: 'Crafted from the finest genuine leather, this premium jacket combines timeless style with modern comfort. Features include interior pockets, adjustable cuffs, and a luxurious silk lining. Perfect for any occasion.',
    inStock: true,
    images: [
      '/assets/images/products/malvestida-u79wy47kvVs-unsplash.jpg',
      '/assets/images/products/c-d-x-PDX_a_82obo-unsplash.jpg',
      '/assets/images/products/dom-hill-nimElTcTNyY-unsplash.jpg',
      '/assets/images/products/parker-burchfield-tvG4WvjgsEY-unsplash.jpg',
      '/assets/images/products/nicolas-foti-SBFMa77Z3Pk-unsplash.jpg',
    ],
    specifications: [
      { label: 'Material', value: '100% Genuine Leather' },
      { label: 'Color', value: 'Black' },
      { label: 'Brand', value: 'Premium Fashion' },
      { label: 'Care', value: 'Professional Leather Clean' },
      { label: 'Origin', value: 'Made in Italy' },
    ],
    vendor: {
      name: 'Fashion Gallery',
      logo: '/assets/images/products/irene-kredenets-KStSiM1UvPw-unsplash.jpg',
      rating: 4.9,
      reviews: 1520,
      id: 'vendor-1',
    },
  };

  reviews: Review[] = [
    {
      id: '1',
      author: 'Sarah Johnson',
      avatar: '/assets/images/products/joseph-gonzalez-iFgRcqHznqg-unsplash.jpg',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Absolutely love this jacket! The quality is outstanding and it fits perfectly. Worth every penny.',
      helpful: 24,
      images: ['/assets/images/products/malvestida-u79wy47kvVs-unsplash.jpg'],
    },
    {
      id: '2',
      author: 'Michael Chen',
      avatar: '/assets/images/products/alex-lvrs-mTw_GePuRUE-unsplash.jpg',
      rating: 5,
      date: '1 month ago',
      comment: 'Best purchase I\'ve made this year. The leather is soft yet durable, and the craftsmanship is impeccable.',
      helpful: 18,
    },
    {
      id: '3',
      author: 'Emma Wilson',
      avatar: '/assets/images/products/curology-DGH1u80sZik-unsplash.jpg',
      rating: 4,
      date: '1 month ago',
      comment: 'Great jacket overall. Only minor issue is it took a bit longer to ship than expected, but the product itself is fantastic.',
      helpful: 12,
    },
  ];

  relatedProducts: RelatedProduct[] = [
    {
      id: '2',
      name: 'Minimalist Watch',
      price: 189,
      image: '/assets/images/products/c-d-x-PDX_a_82obo-unsplash.jpg',
      rating: 4.9,
    },
    {
      id: '3',
      name: 'Designer Sunglasses',
      price: 159,
      image: '/assets/images/products/malvestida-DMl5gT0yr6s-unsplash.jpg',
      rating: 4.7,
    },
    {
      id: '4',
      name: 'Leather Wallet',
      price: 79,
      image: '/assets/images/products/dom-hill-nimElTcTNyY-unsplash.jpg',
      rating: 4.8,
    },
    {
      id: '5',
      name: 'Canvas Backpack',
      price: 129,
      image: '/assets/images/products/parker-burchfield-tvG4WvjgsEY-unsplash.jpg',
      rating: 4.6,
    },
  ];

  ngOnInit(): void {
    // Get product ID from route
    const productId = this.route.snapshot.paramMap.get('id');

    this.seo.updateTags({
      title: `${this.product.name} - Araak Marketplace`,
      description: this.product.description,
      keywords: ['leather jacket', 'fashion', 'premium', 'online shopping'],
      type: 'product',
    });

    // Vibrate on page load (mobile)
    this.vibrate(50);
  }

  selectImage(index: number): void {
    this.currentImageIndex.set(index);
    this.vibrate(10);
  }

  nextImage(): void {
    if (this.currentImageIndex() < this.product.images.length - 1) {
      this.currentImageIndex.update(i => i + 1);
      this.vibrate(10);
    }
  }

  previousImage(): void {
    if (this.currentImageIndex() > 0) {
      this.currentImageIndex.update(i => i - 1);
      this.vibrate(10);
    }
  }

  onImageHover(): void {
    this.isZoomed.set(true);
  }

  onImageLeave(): void {
    this.isZoomed.set(false);
  }

  increaseQuantity(): void {
    this.quantity.update(q => q + 1);
    this.vibrate(5);
  }

  decreaseQuantity(): void {
    if (this.quantity() > 1) {
      this.quantity.update(q => q - 1);
      this.vibrate(5);
    }
  }

  addToCart(): void {
    this.toast.success(`Added ${this.quantity()} item(s) to cart`);
    this.vibrate(20);
  }

  toggleWishlist(): void {
    this.isInWishlist.update(v => !v);
    if (this.isInWishlist()) {
      this.toast.success('Product saved to your wishlist');
    } else {
      this.toast.info('Product removed from your wishlist');
    }
    this.vibrate(15);
  }

  viewVendor(): void {
    this.router.navigate(['/vendors', this.product.vendor.id]);
  }

  viewProduct(id: string): void {
    this.router.navigate(['/product', id]);
    // Scroll to top
    if (isPlatformBrowser(this.platformId)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  getRatingPercentage(rating: number): number {
    // Mock rating distribution
    const distribution: { [key: number]: number } = {
      5: 70,
      4: 20,
      3: 7,
      2: 2,
      1: 1,
    };
    return distribution[rating] || 0;
  }

  private vibrate(duration: number): void {
    if (isPlatformBrowser(this.platformId) && 'vibrate' in navigator) {
      navigator.vibrate(duration);
    }
  }
}

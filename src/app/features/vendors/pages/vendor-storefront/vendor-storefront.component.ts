import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SeoService, I18nService, ToastService } from '../../../../core/services';
import { ButtonComponent } from '../../../../shared/ui/button/button.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { trigger, transition, style, animate } from '@angular/animations';

interface Product {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  discount?: string;
}

interface Vendor {
  id: string;
  name: string;
  logo: string;
  banner: string;
  description: string;
  about: string;
  rating: number;
  reviews: number;
  products: number;
  followers: number;
  verified: boolean;
  category: string;
  location: string;
  joinedDate: string;
  email: string;
  phone: string;
  responseTime: string;
}

@Component({
  selector: 'app-vendor-storefront',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent, FormsModule],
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
    trigger('scaleIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.95)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'scale(1)' })),
      ]),
    ]),
  ],
  template: `
    <div class="vendor-storefront-page min-h-screen bg-gradient-to-br from-background via-background to-primary-50/10 dark:to-primary-950/10">
      <!-- Vendor Header -->
      <div class="vendor-banner relative overflow-hidden" @fadeIn>
        <!-- Banner Image -->
        <div class="h-64 md:h-80 relative">
          <img
            [src]="vendor.banner"
            [alt]="vendor.name"
            class="w-full h-full object-cover"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
        </div>

        <!-- Vendor Info Overlay -->
        <div class="container relative -mt-24">
          <div class="flex flex-col md:flex-row gap-6 items-start md:items-end">
            <!-- Vendor Avatar -->
            <div class="vendor-avatar relative">
              <div class="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-4 border-background shadow-2xl bg-card">
                <img [src]="vendor.logo" [alt]="vendor.name" class="w-full h-full object-cover" />
              </div>
              @if (vendor.verified) {
                <div class="absolute -bottom-2 -right-2 w-12 h-12 bg-primary rounded-full flex items-center justify-center border-4 border-background shadow-lg">
                  <svg class="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                </div>
              }
            </div>

            <!-- Vendor Details -->
            <div class="flex-1">
              <ui-card class="p-6 backdrop-blur-sm bg-card/95">
                <div class="flex flex-col lg:flex-row gap-6 justify-between">
                  <div class="flex-1">
                    <h1 class="text-3xl md:text-4xl font-bold mb-2">{{ vendor.name }}</h1>
                    <p class="text-lg text-muted-foreground mb-4">{{ vendor.description }}</p>

                    <div class="flex flex-wrap gap-6 text-sm">
                      <div class="flex items-center gap-2">
                        <svg class="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        <span class="font-semibold">{{ vendor.rating }}</span>
                        <span class="text-muted-foreground">({{ vendor.reviews }} {{ i18n.locale() === 'ar' ? 'تقييم' : 'reviews' }})</span>
                      </div>
                      <div class="flex items-center gap-2 text-muted-foreground">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span>{{ vendor.location }}</span>
                      </div>
                      <div class="flex items-center gap-2 text-muted-foreground">
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{{ i18n.locale() === 'ar' ? 'عضو منذ' : 'Member since' }} {{ formatDate(vendor.joinedDate) }}</span>
                      </div>
                    </div>
                  </div>

                  <!-- Stats -->
                  <div class="grid grid-cols-3 gap-4 lg:gap-6">
                    <div class="text-center px-4 border-r border-border last:border-0">
                      <div class="text-2xl md:text-3xl font-bold text-primary">{{ vendor.products }}</div>
                      <div class="text-xs text-muted-foreground">{{ i18n.locale() === 'ar' ? 'منتجات' : 'Products' }}</div>
                    </div>
                    <div class="text-center px-4 border-r border-border last:border-0">
                      <div class="text-2xl md:text-3xl font-bold text-primary">{{ formatNumber(vendor.followers) }}</div>
                      <div class="text-xs text-muted-foreground">{{ i18n.locale() === 'ar' ? 'متابعين' : 'Followers' }}</div>
                    </div>
                    <div class="text-center px-4">
                      <div class="text-2xl md:text-3xl font-bold text-primary">{{ vendor.responseTime }}</div>
                      <div class="text-xs text-muted-foreground">{{ i18n.locale() === 'ar' ? 'الرد' : 'Response' }}</div>
                    </div>
                  </div>
                </div>

                <!-- Action Buttons -->
                <div class="flex gap-3 mt-6">
                  <button
                    (click)="followVendor()"
                    class="flex-1 md:flex-initial px-6 py-3 rounded-lg font-medium transition-all duration-300"
                    [class.bg-primary]="!isFollowing()"
                    [class.text-primary-foreground]="!isFollowing()"
                    [class.border-2]="isFollowing()"
                    [class.border-primary]="isFollowing()"
                    [class.text-primary]="isFollowing()"
                  >
                    <span class="flex items-center justify-center gap-2">
                      @if (isFollowing()) {
                        <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                          <path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd" />
                        </svg>
                        {{ i18n.locale() === 'ar' ? 'متابَع' : 'Following' }}
                      } @else {
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                        </svg>
                        {{ i18n.locale() === 'ar' ? 'متابعة' : 'Follow' }}
                      }
                    </span>
                  </button>
                  <button
                    (click)="contactVendor()"
                    class="px-6 py-3 rounded-lg border-2 border-border hover:border-primary hover:bg-primary/10 transition-all duration-300 font-medium"
                  >
                    <span class="flex items-center gap-2">
                      <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      {{ i18n.locale() === 'ar' ? 'تواصل' : 'Contact' }}
                    </span>
                  </button>
                  <button
                    class="px-4 py-3 rounded-lg border-2 border-border hover:border-primary hover:bg-primary/10 transition-all duration-300"
                  >
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                    </svg>
                  </button>
                </div>
              </ui-card>
            </div>
          </div>
        </div>
      </div>

      <!-- Main Content -->
      <div class="container py-12">
        <!-- Products Section -->
        <div class="mb-16" @fadeIn>
          <div class="flex items-center justify-between mb-8">
            <h2 class="text-3xl font-bold">
              {{ i18n.locale() === 'ar' ? 'المنتجات' : 'Products' }}
            </h2>
            <div class="flex gap-3">
              <select
                [(ngModel)]="sortOrder"
                class="px-4 py-2 rounded-lg border-2 border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none cursor-pointer"
              >
                <option value="default">{{ i18n.locale() === 'ar' ? 'افتراضي' : 'Default' }}</option>
                <option value="price-low">{{ i18n.locale() === 'ar' ? 'السعر: منخفض إلى مرتفع' : 'Price: Low to High' }}</option>
                <option value="price-high">{{ i18n.locale() === 'ar' ? 'السعر: مرتفع إلى منخفض' : 'Price: High to Low' }}</option>
                <option value="rating">{{ i18n.locale() === 'ar' ? 'الأعلى تقييماً' : 'Top Rated' }}</option>
              </select>
            </div>
          </div>

          <!-- Products Grid -->
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            @for (product of sortedProducts(); track product.id) {
              <div class="product-card group cursor-pointer" (click)="viewProduct(product.id)" @scaleIn>
                <ui-card class="overflow-hidden hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2">
                  <!-- Product Image -->
                  <div class="aspect-square overflow-hidden relative">
                    <img
                      [src]="product.image"
                      [alt]="product.name"
                      class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    <!-- Discount Badge -->
                    @if (product.discount) {
                      <div class="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                        {{ product.discount }}
                      </div>
                    }

                    <!-- Quick Actions -->
                    <div class="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button
                        (click)="addToCart(product.id); $event.stopPropagation()"
                        class="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center hover:scale-110 transition-transform duration-300 shadow-lg"
                      >
                        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                      </button>
                    </div>

                    <!-- Out of Stock Overlay -->
                    @if (!product.inStock) {
                      <div class="absolute inset-0 bg-black/60 flex items-center justify-center">
                        <span class="text-white font-bold text-lg">{{ i18n.locale() === 'ar' ? 'غير متوفر' : 'Out of Stock' }}</span>
                      </div>
                    }
                  </div>

                  <!-- Product Info -->
                  <div class="p-4">
                    <h3 class="font-semibold mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-300">
                      {{ product.name }}
                    </h3>

                    <div class="flex items-center gap-1 mb-3">
                      @for (star of [1, 2, 3, 4, 5]; track star) {
                        <svg
                          class="w-4 h-4"
                          [class.text-yellow-400]="star <= product.rating"
                          [class.text-gray-300]="star > product.rating"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      }
                      <span class="text-sm text-muted-foreground ml-1">({{ product.reviews }})</span>
                    </div>

                    <div class="flex items-center gap-2">
                      <span class="text-xl font-bold text-primary">\${{ product.price }}</span>
                      @if (product.originalPrice) {
                        <span class="text-sm text-muted-foreground line-through">\${{ product.originalPrice }}</span>
                      }
                    </div>
                  </div>
                </ui-card>
              </div>
            }
          </div>
        </div>

        <!-- About Vendor Section -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8" @fadeIn>
          <!-- About -->
          <div class="lg:col-span-2">
            <ui-card class="p-8">
              <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
                <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {{ i18n.locale() === 'ar' ? 'عن البائع' : 'About Vendor' }}
              </h2>
              <div class="prose dark:prose-invert max-w-none">
                <p class="text-muted-foreground leading-relaxed">{{ vendor.about }}</p>
              </div>

              <!-- Achievements -->
              <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                <div class="text-center p-4 rounded-lg bg-primary/10">
                  <svg class="w-8 h-8 mx-auto mb-2 text-primary" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                  <div class="font-bold">{{ i18n.locale() === 'ar' ? 'معتمد' : 'Verified' }}</div>
                  <div class="text-xs text-muted-foreground">{{ i18n.locale() === 'ar' ? 'البائع' : 'Seller' }}</div>
                </div>
                <div class="text-center p-4 rounded-lg bg-green-500/10">
                  <svg class="w-8 h-8 mx-auto mb-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
                  </svg>
                  <div class="font-bold">98%</div>
                  <div class="text-xs text-muted-foreground">{{ i18n.locale() === 'ar' ? 'إيجابي' : 'Positive' }}</div>
                </div>
                <div class="text-center p-4 rounded-lg bg-blue-500/10">
                  <svg class="w-8 h-8 mx-auto mb-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div class="font-bold">{{ vendor.responseTime }}</div>
                  <div class="text-xs text-muted-foreground">{{ i18n.locale() === 'ar' ? 'الرد' : 'Response' }}</div>
                </div>
                <div class="text-center p-4 rounded-lg bg-purple-500/10">
                  <svg class="w-8 h-8 mx-auto mb-2 text-purple-600" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                  <div class="font-bold">{{ vendor.rating }}</div>
                  <div class="text-xs text-muted-foreground">{{ i18n.locale() === 'ar' ? 'التقييم' : 'Rating' }}</div>
                </div>
              </div>
            </ui-card>
          </div>

          <!-- Contact Info -->
          <div class="space-y-6">
            <ui-card class="p-6">
              <h3 class="font-bold mb-4 flex items-center gap-2">
                <svg class="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                {{ i18n.locale() === 'ar' ? 'معلومات الاتصال' : 'Contact Information' }}
              </h3>
              <div class="space-y-3 text-sm">
                <div class="flex items-center gap-3 text-muted-foreground">
                  <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <span>{{ vendor.email }}</span>
                </div>
                <div class="flex items-center gap-3 text-muted-foreground">
                  <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <span>{{ vendor.phone }}</span>
                </div>
                <div class="flex items-center gap-3 text-muted-foreground">
                  <svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span>{{ vendor.location }}</span>
                </div>
              </div>
            </ui-card>

            <ui-card class="p-6">
              <h3 class="font-bold mb-4">{{ i18n.locale() === 'ar' ? 'سياسات المتجر' : 'Store Policies' }}</h3>
              <div class="space-y-3 text-sm text-muted-foreground">
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                  <span>{{ i18n.locale() === 'ar' ? 'شحن مجاني للطلبات أكثر من $50' : 'Free shipping on orders over $50' }}</span>
                </div>
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                  <span>{{ i18n.locale() === 'ar' ? 'إرجاع لمدة 30 يوماً' : '30-day return policy' }}</span>
                </div>
                <div class="flex items-start gap-3">
                  <svg class="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                    <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                  </svg>
                  <span>{{ i18n.locale() === 'ar' ? 'ضمان الجودة' : 'Quality guarantee' }}</span>
                </div>
              </div>
            </ui-card>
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

    .vendor-banner {
      position: relative;
    }

    .vendor-avatar {
      position: relative;
      animation: float 4s ease-in-out infinite;
    }

    .product-card {
      animation: float 6s ease-in-out infinite;
    }

    .product-card:nth-child(2n) {
      animation-delay: 0.5s;
    }

    .product-card:nth-child(3n) {
      animation-delay: 1s;
    }

    .product-card:nth-child(4n) {
      animation-delay: 1.5s;
    }

    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `],
})
export class VendorStorefrontComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);
  readonly i18n = inject(I18nService);

  // Signals
  isFollowing = signal(false);
  sortOrder = signal('default');

  // Mock Vendor Data
  vendor: Vendor = {
    id: '1',
    name: 'Fashion Gallery',
    logo: '/assets/images/products/irene-kredenets-KStSiM1UvPw-unsplash.jpg',
    banner: '/assets/images/products/malvestida-u79wy47kvVs-unsplash.jpg',
    description: 'Premium fashion and lifestyle products with timeless elegance',
    about: 'Fashion Gallery has been a leading provider of premium fashion items since 2022. We curate the finest collection of clothing, accessories, and lifestyle products from around the world. Our commitment to quality, authenticity, and customer satisfaction has earned us the trust of thousands of satisfied customers. We believe in sustainable fashion and work directly with artisans and manufacturers who share our values.',
    rating: 4.9,
    reviews: 1520,
    products: 245,
    followers: 12500,
    verified: true,
    category: 'fashion',
    location: 'New York, USA',
    joinedDate: '2022-01-15',
    email: 'contact@fashiongallery.com',
    phone: '+1 (555) 123-4567',
    responseTime: '< 2hrs',
  };

  // Mock Products from this vendor
  products: Product[] = [
    { id: '1', name: 'Premium Leather Jacket', price: 299, originalPrice: 399, image: '/assets/images/products/malvestida-u79wy47kvVs-unsplash.jpg', category: 'fashion', rating: 5, reviews: 127, inStock: true, discount: '-25%' },
    { id: '2', name: 'Minimalist Watch', price: 189, originalPrice: 249, image: '/assets/images/products/c-d-x-PDX_a_82obo-unsplash.jpg', category: 'fashion', rating: 5, reviews: 203, inStock: true, discount: '-24%' },
    { id: '3', name: 'Designer Sunglasses', price: 159, image: '/assets/images/products/malvestida-DMl5gT0yr6s-unsplash.jpg', category: 'fashion', rating: 4, reviews: 89, inStock: true },
    { id: '4', name: 'Leather Wallet', price: 79, image: '/assets/images/products/dom-hill-nimElTcTNyY-unsplash.jpg', category: 'fashion', rating: 5, reviews: 156, inStock: true },
    { id: '5', name: 'Canvas Backpack', price: 129, image: '/assets/images/products/parker-burchfield-tvG4WvjgsEY-unsplash.jpg', category: 'fashion', rating: 4, reviews: 92, inStock: true },
    { id: '6', name: 'Classic Belt', price: 59, originalPrice: 79, image: '/assets/images/products/nicolas-foti-SBFMa77Z3Pk-unsplash.jpg', category: 'fashion', rating: 5, reviews: 134, inStock: true, discount: '-25%' },
    { id: '7', name: 'Sneakers', price: 139, image: '/assets/images/products/ox-street-TLZaPv-m0fc-unsplash.jpg', category: 'fashion', rating: 4, reviews: 178, inStock: false },
    { id: '8', name: 'Wool Scarf', price: 49, image: '/assets/images/products/nick-karvounis-TkZYCXmrKK4-unsplash.jpg', category: 'fashion', rating: 5, reviews: 98, inStock: true },
  ];

  // Sorted products computed signal
  sortedProducts = computed(() => {
    const sorted = [...this.products];
    const order = this.sortOrder();

    switch (order) {
      case 'price-low':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-high':
        return sorted.sort((a, b) => b.price - a.price);
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      default:
        return sorted;
    }
  });

  ngOnInit(): void {
    const vendorId = this.route.snapshot.paramMap.get('id');

    this.seo.updateTags({
      title: `${this.vendor.name} - Araak Marketplace`,
      description: this.vendor.description,
      keywords: ['vendor', 'store', 'products', this.vendor.category],
      type: 'website',
    });
  }

  followVendor(): void {
    this.isFollowing.update(v => !v);
    if (this.isFollowing()) {
      this.toast.success(`You are now following ${this.vendor.name}`);
    } else {
      this.toast.info(`You unfollowed ${this.vendor.name}`);
    }
  }

  contactVendor(): void {
    this.toast.info('Opening contact form...');
  }

  viewProduct(id: string): void {
    this.router.navigate(['/product', id]);
  }

  addToCart(id: string): void {
    this.toast.success('Product added successfully');
  }

  formatNumber(num: number): string {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short' });
  }
}

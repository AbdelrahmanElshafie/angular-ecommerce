import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { SeoService, I18nService } from '../../../../core/services';
import { ButtonComponent } from '../../../../shared/ui/button/button.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { trigger, transition, style, animate } from '@angular/animations';

interface Vendor {
  id: string;
  name: string;
  logo: string;
  banner: string;
  description: string;
  rating: number;
  reviews: number;
  products: number;
  followers: number;
  verified: boolean;
  featured: boolean;
  category: string;
  location: string;
  joinedDate: string;
}

@Component({
  selector: 'app-vendor-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent, FormsModule],
  animations: [
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(20px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
    trigger('staggerIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.95)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'scale(1)' })),
      ]),
    ]),
  ],
  template: `
    <div class="vendor-list-page min-h-screen bg-gradient-to-br from-background via-background to-primary-50/10 dark:to-primary-950/10">
      <div class="container py-8 lg:py-12">
        <!-- Page Header -->
        <div class="max-w-3xl mx-auto text-center mb-12" @fadeIn>
          <h1 class="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-purple-600 to-primary bg-clip-text text-transparent">
            {{ i18n.locale() === 'ar' ? 'الباعة المعتمدون' : 'Trusted Vendors' }}
          </h1>
          <p class="text-xl text-muted-foreground">
            {{ i18n.locale() === 'ar'
              ? 'اكتشف أفضل الباعة المعتمدين والموثوقين'
              : 'Discover verified and trusted vendors for quality products' }}
          </p>
          <div class="flex items-center justify-center gap-6 mt-6 text-sm">
            <div class="flex items-center gap-2">
              <div class="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
              <span>{{ vendors.length }} {{ i18n.locale() === 'ar' ? 'بائع نشط' : 'Active Vendors' }}</span>
            </div>
            <div class="flex items-center gap-2">
              <svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
              </svg>
              <span>{{ verifiedCount() }} {{ i18n.locale() === 'ar' ? 'معتمد' : 'Verified' }}</span>
            </div>
          </div>
        </div>

        <!-- Search and Filter Bar -->
        <div class="mb-8" @fadeIn>
          <ui-card class="p-6 shadow-xl">
            <div class="flex flex-col md:flex-row gap-4">
              <!-- Search Input -->
              <div class="flex-1 relative">
                <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  [(ngModel)]="searchQuery"
                  (ngModelChange)="onSearchChange()"
                  [placeholder]="i18n.locale() === 'ar' ? 'ابحث عن بائع...' : 'Search for vendors...'"
                  class="w-full h-12 pl-12 pr-4 rounded-lg border-2 border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none"
                />
              </div>

              <!-- Category Filter -->
              <select
                [(ngModel)]="selectedCategory"
                (ngModelChange)="onFilterChange()"
                class="w-full md:w-48 h-12 px-4 rounded-lg border-2 border-border bg-background focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all duration-300 outline-none cursor-pointer"
              >
                <option value="all">{{ i18n.locale() === 'ar' ? 'جميع الفئات' : 'All Categories' }}</option>
                <option value="fashion">{{ i18n.locale() === 'ar' ? 'الموضة' : 'Fashion' }}</option>
                <option value="beauty">{{ i18n.locale() === 'ar' ? 'الجمال' : 'Beauty' }}</option>
                <option value="electronics">{{ i18n.locale() === 'ar' ? 'إلكترونيات' : 'Electronics' }}</option>
                <option value="home">{{ i18n.locale() === 'ar' ? 'المنزل' : 'Home & Living' }}</option>
                <option value="sports">{{ i18n.locale() === 'ar' ? 'رياضة' : 'Sports' }}</option>
              </select>

              <!-- Verified Filter -->
              <button
                (click)="toggleVerifiedFilter()"
                class="h-12 px-6 rounded-lg border-2 transition-all duration-300 font-medium whitespace-nowrap flex items-center gap-2"
                [class.border-primary]="showVerifiedOnly()"
                [class.bg-primary]="showVerifiedOnly()"
                [class.text-primary-foreground]="showVerifiedOnly()"
                [class.border-border]="!showVerifiedOnly()"
              >
                <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                </svg>
                {{ i18n.locale() === 'ar' ? 'معتمد فقط' : 'Verified Only' }}
              </button>
            </div>

            <!-- Active Filters -->
            @if (searchQuery() || selectedCategory() !== 'all' || showVerifiedOnly()) {
              <div class="flex items-center gap-2 mt-4 flex-wrap">
                <span class="text-sm text-muted-foreground">{{ i18n.locale() === 'ar' ? 'التصفيات النشطة:' : 'Active filters:' }}</span>
                @if (searchQuery()) {
                  <button
                    (click)="clearSearch()"
                    class="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm flex items-center gap-2 hover:bg-primary/20 transition-colors duration-300"
                  >
                    <span>{{ searchQuery() }}</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                }
                @if (selectedCategory() !== 'all') {
                  <button
                    (click)="clearCategory()"
                    class="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm flex items-center gap-2 hover:bg-primary/20 transition-colors duration-300"
                  >
                    <span>{{ selectedCategory() }}</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                }
                @if (showVerifiedOnly()) {
                  <button
                    (click)="toggleVerifiedFilter()"
                    class="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm flex items-center gap-2 hover:bg-primary/20 transition-colors duration-300"
                  >
                    <span>{{ i18n.locale() === 'ar' ? 'معتمد فقط' : 'Verified Only' }}</span>
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                }
                <button
                  (click)="clearAllFilters()"
                  class="px-3 py-1 rounded-full text-muted-foreground text-sm hover:text-foreground transition-colors duration-300"
                >
                  {{ i18n.locale() === 'ar' ? 'مسح الكل' : 'Clear all' }}
                </button>
              </div>
            }
          </ui-card>
        </div>

        <!-- Results Count -->
        <div class="mb-6" @fadeIn>
          <p class="text-muted-foreground">
            {{ i18n.locale() === 'ar' ? 'عرض' : 'Showing' }}
            <span class="font-bold text-foreground">{{ filteredVendors().length }}</span>
            {{ i18n.locale() === 'ar' ? 'بائع' : 'vendors' }}
          </p>
        </div>

        <!-- Featured Vendors -->
        @if (featuredVendors().length > 0) {
          <div class="mb-12" @fadeIn>
            <h2 class="text-2xl font-bold mb-6 flex items-center gap-2">
              <svg class="w-6 h-6 text-yellow-500" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              {{ i18n.locale() === 'ar' ? 'الباعة المميزون' : 'Featured Vendors' }}
            </h2>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              @for (vendor of featuredVendors(); track vendor.id) {
                <div (click)="viewVendor(vendor.id)" class="vendor-card-featured cursor-pointer group" @staggerIn>
                  <ui-card class="overflow-hidden hover:shadow-2xl transition-all duration-500 border-2 border-primary/20">
                    <div class="relative">
                      <!-- Banner -->
                      <div class="h-40 overflow-hidden relative">
                        <img
                          [src]="vendor.banner"
                          [alt]="vendor.name"
                          class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      </div>

                      <!-- Logo -->
                      <div class="absolute -bottom-12 left-6">
                        <div class="w-24 h-24 rounded-full border-4 border-background overflow-hidden shadow-xl">
                          <img [src]="vendor.logo" [alt]="vendor.name" class="w-full h-full object-cover" />
                        </div>
                      </div>

                      <!-- Featured Badge -->
                      <div class="absolute top-4 right-4 px-3 py-1 rounded-full bg-yellow-500 text-white text-sm font-bold shadow-lg flex items-center gap-1">
                        <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                        {{ i18n.locale() === 'ar' ? 'مميز' : 'Featured' }}
                      </div>
                    </div>

                    <div class="pt-16 px-6 pb-6">
                      <div class="flex items-start justify-between mb-3">
                        <div class="flex-1">
                          <h3 class="text-xl font-bold mb-1 group-hover:text-primary transition-colors duration-300 flex items-center gap-2">
                            {{ vendor.name }}
                            @if (vendor.verified) {
                              <svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                                <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                              </svg>
                            }
                          </h3>
                          <p class="text-sm text-muted-foreground mb-2">{{ vendor.description }}</p>
                          <div class="flex items-center gap-4 text-sm">
                            <div class="flex items-center gap-1">
                              <svg class="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                              <span class="font-semibold">{{ vendor.rating }}</span>
                              <span class="text-muted-foreground">({{ vendor.reviews }})</span>
                            </div>
                            <span class="text-muted-foreground">•</span>
                            <span class="text-muted-foreground">{{ vendor.products }} {{ i18n.locale() === 'ar' ? 'منتج' : 'products' }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </ui-card>
                </div>
              }
            </div>
          </div>
        }

        <!-- All Vendors Grid -->
        @if (filteredVendors().length > 0) {
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            @for (vendor of filteredVendors(); track vendor.id) {
              @if (!vendor.featured) {
                <div (click)="viewVendor(vendor.id)" class="vendor-card cursor-pointer group" @staggerIn>
                  <ui-card class="overflow-hidden hover:shadow-xl transition-all duration-500 group-hover:-translate-y-2">
                    <!-- Banner -->
                    <div class="h-32 overflow-hidden relative">
                      <img
                        [src]="vendor.banner"
                        [alt]="vendor.name"
                        class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div class="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                    </div>

                    <!-- Logo -->
                    <div class="px-6 -mt-12 mb-4 relative z-10">
                      <div class="w-20 h-20 rounded-full border-4 border-background overflow-hidden shadow-lg">
                        <img [src]="vendor.logo" [alt]="vendor.name" class="w-full h-full object-cover" />
                      </div>
                    </div>

                    <!-- Vendor Info -->
                    <div class="px-6 pb-6">
                      <h3 class="text-lg font-bold mb-2 group-hover:text-primary transition-colors duration-300 flex items-center gap-2">
                        {{ vendor.name }}
                        @if (vendor.verified) {
                          <svg class="w-5 h-5 text-primary" fill="currentColor" viewBox="0 0 20 20">
                            <path fill-rule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd" />
                          </svg>
                        }
                      </h3>

                      <p class="text-sm text-muted-foreground mb-4 line-clamp-2">{{ vendor.description }}</p>

                      <!-- Stats -->
                      <div class="grid grid-cols-3 gap-3 mb-4">
                        <div class="text-center">
                          <div class="text-lg font-bold text-primary">{{ vendor.rating }}</div>
                          <div class="text-xs text-muted-foreground">{{ i18n.locale() === 'ar' ? 'التقييم' : 'Rating' }}</div>
                        </div>
                        <div class="text-center border-x border-border">
                          <div class="text-lg font-bold">{{ vendor.products }}</div>
                          <div class="text-xs text-muted-foreground">{{ i18n.locale() === 'ar' ? 'منتجات' : 'Products' }}</div>
                        </div>
                        <div class="text-center">
                          <div class="text-lg font-bold">{{ formatNumber(vendor.followers) }}</div>
                          <div class="text-xs text-muted-foreground">{{ i18n.locale() === 'ar' ? 'متابعين' : 'Followers' }}</div>
                        </div>
                      </div>

                      <!-- Actions -->
                      <div class="flex gap-2">
                        <button
                          (click)="viewVendor(vendor.id); $event.stopPropagation()"
                          class="flex-1 py-2 px-4 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 font-medium text-sm hover:scale-105"
                        >
                          {{ i18n.locale() === 'ar' ? 'زيارة المتجر' : 'Visit Store' }}
                        </button>
                        <button
                          (click)="followVendor(vendor.id); $event.stopPropagation()"
                          class="px-4 py-2 rounded-lg border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                        >
                          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </ui-card>
                </div>
              }
            }
          </div>
        } @else {
          <!-- Empty State -->
          <div class="text-center py-16" @fadeIn>
            <ui-card class="p-12 max-w-md mx-auto">
              <svg class="w-24 h-24 mx-auto text-muted-foreground mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <h3 class="text-2xl font-bold mb-2">
                {{ i18n.locale() === 'ar' ? 'لم يتم العثور على بائعين' : 'No vendors found' }}
              </h3>
              <p class="text-muted-foreground mb-6">
                {{ i18n.locale() === 'ar'
                  ? 'جرب تغيير معايير البحث أو التصفية'
                  : 'Try adjusting your search or filter criteria' }}
              </p>
              <button
                (click)="clearAllFilters()"
                class="px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 font-medium"
              >
                {{ i18n.locale() === 'ar' ? 'مسح جميع التصفيات' : 'Clear all filters' }}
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
      50% { transform: translateY(-8px); }
    }

    .vendor-card {
      animation: float 6s ease-in-out infinite;
    }

    .vendor-card:nth-child(2n) {
      animation-delay: 0.5s;
    }

    .vendor-card:nth-child(3n) {
      animation-delay: 1s;
    }

    .vendor-card-featured {
      animation: float 5s ease-in-out infinite;
    }

    .line-clamp-2 {
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }
  `],
})
export class VendorListComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly router = inject(Router);
  readonly i18n = inject(I18nService);

  // Signals for filters
  searchQuery = signal('');
  selectedCategory = signal('all');
  showVerifiedOnly = signal(false);

  // Computed filtered vendors
  filteredVendors = computed(() => {
    let result = [...this.vendors];

    // Filter by search query
    const query = this.searchQuery().toLowerCase();
    if (query) {
      result = result.filter(v =>
        v.name.toLowerCase().includes(query) ||
        v.description.toLowerCase().includes(query)
      );
    }

    // Filter by category
    const category = this.selectedCategory();
    if (category !== 'all') {
      result = result.filter(v => v.category === category);
    }

    // Filter by verified
    if (this.showVerifiedOnly()) {
      result = result.filter(v => v.verified);
    }

    return result;
  });

  // Computed featured vendors
  featuredVendors = computed(() => {
    return this.filteredVendors().filter(v => v.featured);
  });

  // Computed verified count
  verifiedCount = computed(() => {
    return this.vendors.filter(v => v.verified).length;
  });

  // Mock vendor data
  vendors: Vendor[] = [
    {
      id: '1',
      name: 'Fashion Gallery',
      logo: '/assets/images/products/irene-kredenets-KStSiM1UvPw-unsplash.jpg',
      banner: '/assets/images/products/malvestida-u79wy47kvVs-unsplash.jpg',
      description: 'Premium fashion and lifestyle products with timeless elegance',
      rating: 4.9,
      reviews: 1520,
      products: 245,
      followers: 12500,
      verified: true,
      featured: true,
      category: 'fashion',
      location: 'New York, USA',
      joinedDate: '2022-01-15',
    },
    {
      id: '2',
      name: 'Beauty Essentials',
      logo: '/assets/images/products/curology-DGH1u80sZik-unsplash.jpg',
      banner: '/assets/images/products/shawnee-wilborn-VBH3ChFp5c4-unsplash.jpg',
      description: 'Natural and organic beauty products for radiant skin',
      rating: 4.8,
      reviews: 890,
      products: 156,
      followers: 8300,
      verified: true,
      featured: true,
      category: 'beauty',
      location: 'Los Angeles, USA',
      joinedDate: '2022-03-20',
    },
    {
      id: '3',
      name: 'Tech Hub Store',
      logo: '/assets/images/products/alex-lvrs-mTw_GePuRUE-unsplash.jpg',
      banner: '/assets/images/products/daniel-korpai-hbTKIbuMmBI-unsplash.jpg',
      description: 'Latest gadgets and electronics at competitive prices',
      rating: 4.7,
      reviews: 2100,
      products: 380,
      followers: 15600,
      verified: true,
      featured: false,
      category: 'electronics',
      location: 'San Francisco, USA',
      joinedDate: '2021-08-10',
    },
    {
      id: '4',
      name: 'Home & Living Co',
      logo: '/assets/images/products/alexandra-gorn-7Mtz-FAcP98-unsplash.jpg',
      banner: '/assets/images/products/alexandra-gorn-W5dsm9n6e3g-unsplash.jpg',
      description: 'Transform your space with our curated home decor collection',
      rating: 4.6,
      reviews: 650,
      products: 189,
      followers: 5400,
      verified: true,
      featured: false,
      category: 'home',
      location: 'Chicago, USA',
      joinedDate: '2022-05-12',
    },
    {
      id: '5',
      name: 'Sports & Fitness',
      logo: '/assets/images/products/taylor-smith-fqz7uUBxPmE-unsplash.jpg',
      banner: '/assets/images/products/humphrey-muleba-LOA2mTj1vhc-unsplash.jpg',
      description: 'High-performance sports gear and fitness equipment',
      rating: 4.8,
      reviews: 1230,
      products: 298,
      followers: 9800,
      verified: true,
      featured: false,
      category: 'sports',
      location: 'Miami, USA',
      joinedDate: '2021-11-05',
    },
    {
      id: '6',
      name: 'Urban Style',
      logo: '/assets/images/products/dom-hill-nimElTcTNyY-unsplash.jpg',
      banner: '/assets/images/products/parker-burchfield-tvG4WvjgsEY-unsplash.jpg',
      description: 'Trendy streetwear and urban fashion for modern lifestyle',
      rating: 4.5,
      reviews: 780,
      products: 167,
      followers: 6200,
      verified: false,
      featured: false,
      category: 'fashion',
      location: 'Brooklyn, USA',
      joinedDate: '2022-09-18',
    },
    {
      id: '7',
      name: 'Glow Beauty',
      logo: '/assets/images/products/joseph-gonzalez-iFgRcqHznqg-unsplash.jpg',
      banner: '/assets/images/products/kevin-laminto-ND4fk3NGZGM-unsplash.jpg',
      description: 'Luxury skincare and makeup from top international brands',
      rating: 4.9,
      reviews: 1680,
      products: 223,
      followers: 11400,
      verified: true,
      featured: false,
      category: 'beauty',
      location: 'Beverly Hills, USA',
      joinedDate: '2021-12-01',
    },
    {
      id: '8',
      name: 'Smart Living',
      logo: '/assets/images/products/nicolas-foti-SBFMa77Z3Pk-unsplash.jpg',
      banner: '/assets/images/products/nrd-D6Tu_L3chLE-unsplash.jpg',
      description: 'Smart home devices and innovative living solutions',
      rating: 4.7,
      reviews: 950,
      products: 142,
      followers: 7800,
      verified: true,
      featured: false,
      category: 'electronics',
      location: 'Seattle, USA',
      joinedDate: '2022-02-28',
    },
  ];

  ngOnInit(): void {
    this.seo.updateTags({
      title: 'Trusted Vendors - Araak Marketplace',
      description: 'Discover verified and trusted vendors on Araak marketplace. Shop with confidence from our curated selection of quality sellers.',
      keywords: ['vendors', 'sellers', 'merchants', 'marketplace', 'trusted', 'verified'],
      type: 'website',
    });
  }

  onSearchChange(): void {
    // Trigger filtering through signal
  }

  onFilterChange(): void {
    // Trigger filtering through signal
  }

  toggleVerifiedFilter(): void {
    this.showVerifiedOnly.update(v => !v);
  }

  clearSearch(): void {
    this.searchQuery.set('');
  }

  clearCategory(): void {
    this.selectedCategory.set('all');
  }

  clearAllFilters(): void {
    this.searchQuery.set('');
    this.selectedCategory.set('all');
    this.showVerifiedOnly.set(false);
  }

  viewVendor(id: string): void {
    this.router.navigate(['/vendors', id]);
  }

  followVendor(id: string): void {
    console.log('Follow vendor:', id);
    // TODO: Implement follow functionality
  }

  formatNumber(num: number): string {
    if (num >= 1000) {
      return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
  }
}

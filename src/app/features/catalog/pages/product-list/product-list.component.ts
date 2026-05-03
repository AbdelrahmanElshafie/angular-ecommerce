import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { SeoService, I18nService } from '../../../../core/services';
import { ButtonComponent } from '../../../../shared/ui/button/button.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';
import { BadgeComponent } from '../../../../shared/ui/badge/badge.component';
import { SelectComponent } from '../../../../shared/ui/select/select.component';
import { fadeUp, staggerList, scaleIn } from '../../../../shared/animations';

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

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent, BadgeComponent, SelectComponent],
  animations: [fadeUp, staggerList, scaleIn],
  styles: [`
    .product-card {
      position: relative;
      overflow: hidden;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;
    }

    .product-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.2);
    }

    .product-card img {
      transition: transform 0.6s ease;
    }

    .product-card:hover img {
      transform: scale(1.1);
    }

    .product-card::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(99, 102, 241, 0.1) 0%, rgba(139, 92, 246, 0.1) 100%);
      opacity: 0;
      transition: opacity 0.4s ease;
      z-index: 1;
      pointer-events: none;
    }

    .product-card:hover::before {
      opacity: 1;
    }

    .filter-badge {
      cursor: pointer;
      transition: all 0.3s ease;
    }

    .filter-badge:hover {
      transform: scale(1.05);
    }

    .filter-badge.active {
      background: hsl(var(--primary));
      color: hsl(var(--primary-foreground));
    }

    @keyframes slideIn {
      from {
        opacity: 0;
        transform: translateX(-20px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }

    .filter-section {
      animation: slideIn 0.3s ease-out;
    }
  `],
  template: `
    <div class="product-list-page min-h-screen bg-gradient-to-b from-background to-muted/20">
      <!-- Page Header -->
      <section class="bg-gradient-to-r from-primary-600 to-purple-600 text-white py-16" [@fadeUp]>
        <div class="container">
          <div class="max-w-3xl">
            <h1 class="text-4xl md:text-5xl font-bold mb-4">
              {{ getPageTitle() }}
            </h1>
            <p class="text-lg opacity-90">
              {{ i18n.locale() === 'ar'
                ? 'اكتشف مجموعتنا الواسعة من المنتجات المميزة'
                : 'Discover our extensive collection of premium products' }}
            </p>
          </div>
        </div>
      </section>

      <div class="container py-12">
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Filters Sidebar -->
          <aside class="lg:col-span-1">
            <!-- Categories Filter -->
            <div class="mb-6 filter-section" [@fadeUp]>
              <h3 class="text-lg font-semibold mb-4">
                {{ i18n.locale() === 'ar' ? 'الفئات' : 'Categories' }}
              </h3>
              <div class="flex flex-wrap gap-2">
                @for (cat of categories; track cat.id) {
                  <ui-badge
                    class="filter-badge"
                    [class.active]="selectedCategory() === cat.id"
                    (click)="filterByCategory(cat.id)">
                    {{ cat.name }} ({{ cat.count }})
                  </ui-badge>
                }
              </div>
            </div>

            <!-- Price Range -->
            <ui-card class="p-6 mb-6 filter-section" [@fadeUp]>
              <h3 class="text-lg font-semibold mb-4">
                {{ i18n.locale() === 'ar' ? 'نطاق السعر' : 'Price Range' }}
              </h3>
              <div class="space-y-3">
                @for (range of priceRanges; track range.id) {
                  <label class="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="radio"
                      [name]="'price'"
                      [checked]="selectedPriceRange() === range.id"
                      (change)="filterByPriceRange(range.id)"
                      class="w-4 h-4 text-primary">
                    <span class="group-hover:text-primary transition-colors">
                      {{ range.label }}
                    </span>
                  </label>
                }
              </div>
            </ui-card>

            <!-- Rating Filter -->
            <ui-card class="p-6 filter-section" [@fadeUp]>
              <h3 class="text-lg font-semibold mb-4">
                {{ i18n.locale() === 'ar' ? 'التقييم' : 'Rating' }}
              </h3>
              <div class="space-y-3">
                @for (rating of [5, 4, 3]; track rating) {
                  <label class="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="radio"
                      [name]="'rating'"
                      [checked]="selectedRating() === rating"
                      (change)="filterByRating(rating)"
                      class="w-4 h-4 text-primary">
                    <div class="flex items-center gap-1">
                      @for (star of [1,2,3,4,5]; track star) {
                        <svg class="w-4 h-4" [class.text-yellow-400]="star <= rating" [class.text-gray-300]="star > rating" [class.fill-current]="star <= rating" stroke="currentColor" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                        </svg>
                      }
                      <span class="ml-1 text-sm text-muted-foreground">& up</span>
                    </div>
                  </label>
                }
              </div>
            </ui-card>

            <!-- Reset Filters -->
            <ui-button
              variant="outline"
              class="w-full"
              (click)="resetFilters()">
              {{ i18n.locale() === 'ar' ? 'إعادة تعيين الفلاتر' : 'Reset Filters' }}
            </ui-button>
          </aside>

          <!-- Product Grid -->
          <div class="lg:col-span-3">
            <!-- Toolbar -->
            <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8" [@fadeUp]>
              <div>
                <p class="text-sm text-muted-foreground">
                  {{ i18n.locale() === 'ar'
                    ? 'عرض ' + filteredProducts().length + ' من ' + allProducts.length + ' منتج'
                    : 'Showing ' + filteredProducts().length + ' of ' + allProducts.length + ' products' }}
                </p>
              </div>

              <div class="flex items-center gap-2">
                <label class="text-sm font-medium">
                  {{ i18n.locale() === 'ar' ? 'ترتيب حسب:' : 'Sort by:' }}
                </label>
                <select
                  (change)="sortProducts($event)"
                  class="px-4 py-2 border rounded-lg bg-background">
                  <option value="default">{{ i18n.locale() === 'ar' ? 'افتراضي' : 'Default' }}</option>
                  <option value="price-low">{{ i18n.locale() === 'ar' ? 'السعر: من الأقل للأعلى' : 'Price: Low to High' }}</option>
                  <option value="price-high">{{ i18n.locale() === 'ar' ? 'السعر: من الأعلى للأقل' : 'Price: High to Low' }}</option>
                  <option value="rating">{{ i18n.locale() === 'ar' ? 'أعلى تقييم' : 'Highest Rated' }}</option>
                  <option value="newest">{{ i18n.locale() === 'ar' ? 'الأحدث' : 'Newest' }}</option>
                </select>
              </div>
            </div>

            <!-- Product Grid -->
            @if (filteredProducts().length > 0) {
              <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6" [@staggerList]>
                @for (product of filteredProducts(); track product.id) {
                  <div class="product-card bg-card rounded-xl overflow-hidden shadow-md" [@scaleIn] [routerLink]="['/products', product.id]">
                    <div class="relative aspect-square overflow-hidden bg-muted">
                      <img
                        [src]="product.image"
                        [alt]="product.name"
                        class="w-full h-full object-cover"
                        loading="lazy" />

                      @if (product.discount) {
                        <ui-badge variant="destructive" class="absolute top-4 right-4 z-10">
                          {{ product.discount }}
                        </ui-badge>
                      }

                      @if (!product.inStock) {
                        <div class="absolute inset-0 bg-black/50 flex items-center justify-center z-10">
                          <ui-badge variant="secondary">
                            {{ i18n.locale() === 'ar' ? 'غير متوفر' : 'Out of Stock' }}
                          </ui-badge>
                        </div>
                      }
                    </div>

                    <div class="p-4 relative z-10">
                      <h3 class="font-semibold text-lg mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                        {{ product.name }}
                      </h3>

                      <div class="flex items-center gap-2 mb-3">
                        <div class="flex items-center">
                          @for (star of [1,2,3,4,5]; track star) {
                            <svg class="w-4 h-4" [class.text-yellow-400]="star <= product.rating" [class.text-gray-300]="star > product.rating" [class.fill-current]="star <= product.rating" viewBox="0 0 20 20">
                              <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                            </svg>
                          }
                        </div>
                        <span class="text-sm text-muted-foreground">({{ product.reviews }})</span>
                      </div>

                      <div class="flex items-center gap-2">
                        <span class="text-2xl font-bold text-primary">\${{ product.price }}</span>
                        @if (product.originalPrice) {
                          <span class="text-sm text-muted-foreground line-through">\${{ product.originalPrice }}</span>
                        }
                      </div>

                      <ui-button
                        variant="outline"
                        size="sm"
                        class="w-full mt-4"
                        [routerLink]="['/products', product.id]">
                        {{ i18n.locale() === 'ar' ? 'عرض التفاصيل' : 'View Details' }}
                      </ui-button>
                    </div>
                  </div>
                }
              </div>
            } @else {
              <div class="text-center py-20" [@fadeUp]>
                <div class="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg class="w-10 h-10 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                  </svg>
                </div>
                <h3 class="text-xl font-semibold mb-2">
                  {{ i18n.locale() === 'ar' ? 'لم يتم العثور على منتجات' : 'No Products Found' }}
                </h3>
                <p class="text-muted-foreground mb-4">
                  {{ i18n.locale() === 'ar'
                    ? 'حاول تعديل الفلاتر للعثور على ما تبحث عنه'
                    : 'Try adjusting your filters to find what you\'re looking for' }}
                </p>
                <ui-button variant="outline" (click)="resetFilters()">
                  {{ i18n.locale() === 'ar' ? 'إعادة تعيين الفلاتر' : 'Reset Filters' }}
                </ui-button>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class ProductListComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly route = inject(ActivatedRoute);
  readonly i18n = inject(I18nService);

  // Filters
  selectedCategory = signal<string | null>(null);
  selectedPriceRange = signal<string | null>(null);
  selectedRating = signal<number | null>(null);
  sortOrder = signal<string>('default');

  categories = [
    { id: 'all', name: this.i18n.locale() === 'ar' ? 'الكل' : 'All', count: 34 },
    { id: 'fashion', name: this.i18n.locale() === 'ar' ? 'الموضة' : 'Fashion', count: 12 },
    { id: 'beauty', name: this.i18n.locale() === 'ar' ? 'الجمال' : 'Beauty', count: 8 },
    { id: 'tech', name: this.i18n.locale() === 'ar' ? 'التكنولوجيا' : 'Tech', count: 6 },
    { id: 'home', name: this.i18n.locale() === 'ar' ? 'المنزل' : 'Home', count: 5 },
    { id: 'sports', name: this.i18n.locale() === 'ar' ? 'الرياضة' : 'Sports', count: 3 },
  ];

  priceRanges = [
    { id: 'all', label: this.i18n.locale() === 'ar' ? 'جميع الأسعار' : 'All Prices' },
    { id: 'under-50', label: this.i18n.locale() === 'ar' ? 'أقل من $50' : 'Under $50', min: 0, max: 50 },
    { id: '50-100', label: '$50 - $100', min: 50, max: 100 },
    { id: '100-200', label: '$100 - $200', min: 100, max: 200 },
    { id: '200-plus', label: this.i18n.locale() === 'ar' ? 'أكثر من $200' : '$200+', min: 200, max: Infinity },
  ];

  // All products data
  allProducts: Product[] = [
    { id: '1', name: 'Premium Leather Jacket', price: 299, originalPrice: 399, image: '/assets/images/products/malvestida-u79wy47kvVs-unsplash.jpg', category: 'fashion', rating: 5, reviews: 127, inStock: true, discount: '-25%' },
    { id: '2', name: 'Minimalist Watch', price: 189, originalPrice: 249, image: '/assets/images/products/c-d-x-PDX_a_82obo-unsplash.jpg', category: 'fashion', rating: 5, reviews: 203, inStock: true, discount: '-24%' },
    { id: '3', name: 'Organic Skincare Set', price: 129, originalPrice: 179, image: '/assets/images/products/curology-DGH1u80sZik-unsplash.jpg', category: 'beauty', rating: 5, reviews: 156, inStock: true, discount: '-28%' },
    { id: '4', name: 'Wireless Keyboard', price: 159, originalPrice: 199, image: '/assets/images/products/daniel-korpai-hbTKIbuMmBI-unsplash.jpg', category: 'tech', rating: 5, reviews: 98, inStock: true, discount: '-20%' },
    { id: '5', name: 'Designer Ceramic Vase', price: 89, image: '/assets/images/products/domino-studio-164_6wVEHfI-unsplash.jpg', category: 'home', rating: 5, reviews: 74, inStock: true },
    { id: '6', name: 'Luxury Perfume Collection', price: 249, originalPrice: 329, image: '/assets/images/products/harper-sunday-5adPowUq_h0-unsplash.jpg', category: 'beauty', rating: 5, reviews: 185, inStock: true, discount: '-24%' },
    { id: '7', name: 'Smart Fitness Tracker', price: 119, originalPrice: 149, image: '/assets/images/products/headway-5QgIuuBxKwM-unsplash.jpg', category: 'sports', rating: 5, reviews: 142, inStock: true, discount: '-20%' },
    { id: '8', name: 'Vintage Leather Notebook', price: 49, image: '/assets/images/products/reuben-mansell-nwOip8AOZz0-unsplash.jpg', category: 'home', rating: 5, reviews: 89, inStock: true },
    { id: '9', name: 'Premium Wireless Headphones', price: 349, originalPrice: 449, image: '/assets/images/products/marten-bjork-6dW3xyQvcYE-unsplash.jpg', category: 'tech', rating: 5, reviews: 267, inStock: true, discount: '-22%' },
    { id: '10', name: 'Modern Table Lamp', price: 79, originalPrice: 99, image: '/assets/images/products/paul-gaudriault-a-QH9MAAVNI-unsplash.jpg', category: 'home', rating: 5, reviews: 112, inStock: true, discount: '-20%' },
    { id: '11', name: 'Designer Sunglasses', price: 199, originalPrice: 279, image: '/assets/images/products/alex-lvrs-mTw_GePuRUE-unsplash.jpg', category: 'fashion', rating: 5, reviews: 145, inStock: true, discount: '-29%' },
    { id: '12', name: 'Elegant Evening Dress', price: 459, originalPrice: 599, image: '/assets/images/products/priscilla-du-preez-5NQkmZyT03s-unsplash.jpg', category: 'fashion', rating: 5, reviews: 78, inStock: true, discount: '-23%' },
    { id: '13', name: 'Minimalist Desk Organizer', price: 69, image: '/assets/images/products/unseen-studio-s9CC2SKySJM-unsplash.jpg', category: 'home', rating: 4, reviews: 96, inStock: true },
    { id: '14', name: 'Premium Yoga Mat', price: 89, originalPrice: 119, image: '/assets/images/products/mathilde-langevin-baKm-5z7ikk-unsplash.jpg', category: 'sports', rating: 5, reviews: 167, inStock: true, discount: '-25%' },
    { id: '15', name: 'Luxury Hand Cream Set', price: 59, originalPrice: 79, image: '/assets/images/products/harper-sunday-tBKYocAkzRU-unsplash.jpg', category: 'beauty', rating: 5, reviews: 134, inStock: true, discount: '-25%' },
    { id: '16', name: 'Retro Film Camera', price: 279, image: '/assets/images/products/martin-masson-aRtYS16ziVU-unsplash.jpg', category: 'tech', rating: 5, reviews: 87, inStock: true },
    { id: '17', name: 'Artisan Coffee Set', price: 149, originalPrice: 189, image: '/assets/images/products/julian-o-hayon-Bs-zngH79Ds-unsplash.jpg', category: 'home', rating: 5, reviews: 201, inStock: true, discount: '-21%' },
    { id: '18', name: 'Designer Backpack', price: 139, originalPrice: 179, image: '/assets/images/products/kadarius-seegars-Mxy5gokl8mE-unsplash.jpg', category: 'fashion', rating: 5, reviews: 156, inStock: true, discount: '-22%' },
    { id: '19', name: 'Modern Wall Clock', price: 59, image: '/assets/images/products/mathias-reding-XKSbRkt-MEo-unsplash.jpg', category: 'home', rating: 4, reviews: 103, inStock: true },
    { id: '20', name: 'Luxury Scented Candles', price: 79, originalPrice: 99, image: '/assets/images/products/shana-van-roosbroek-b5XdN2vAATo-unsplash.jpg', category: 'home', rating: 5, reviews: 178, inStock: true, discount: '-20%' },
    { id: '21', name: 'Premium Running Shoes', price: 169, originalPrice: 219, image: '/assets/images/products/imani-bahati-LxVxPA1LOVM-unsplash.jpg', category: 'sports', rating: 5, reviews: 234, inStock: true, discount: '-23%' },
    { id: '22', name: 'Artisan Chocolate Box', price: 89, image: '/assets/images/products/rachit-tank-2cFZ_FB08UM-unsplash.jpg', category: 'beauty', rating: 5, reviews: 312, inStock: true },
    { id: '23', name: 'Modern Pendant Lamp', price: 129, originalPrice: 169, image: '/assets/images/products/fadhil-abhimantra-sAkdwA21rD4-unsplash.jpg', category: 'home', rating: 5, reviews: 98, inStock: true, discount: '-24%' },
    { id: '24', name: 'Vintage Typewriter', price: 349, image: '/assets/images/products/will-breen-pRW8jdVMxt4-unsplash.jpg', category: 'home', rating: 5, reviews: 56, inStock: false },
    { id: '25', name: 'Premium Yoga Blocks', price: 39, originalPrice: 54, image: '/assets/images/products/anastasiya-badun-g5rnOVpNSaM-unsplash.jpg', category: 'sports', rating: 5, reviews: 142, inStock: true, discount: '-28%' },
    { id: '26', name: 'Designer Tote Bag', price: 219, originalPrice: 289, image: '/assets/images/products/priscilla-du-preez-KtFiOgyz5IU-unsplash.jpg', category: 'fashion', rating: 5, reviews: 189, inStock: true, discount: '-24%' },
    { id: '27', name: 'Premium Dumbbell Set', price: 399, originalPrice: 549, image: '/assets/images/products/samuel-arkwright-WCWDT67Hr2s-unsplash.jpg', category: 'sports', rating: 5, reviews: 276, inStock: true, discount: '-27%' },
    { id: '28', name: 'Luxury Turkish Bathrobe', price: 119, originalPrice: 159, image: '/assets/images/products/irene-kredenets-dwKiHoqqxk8-unsplash.jpg', category: 'home', rating: 5, reviews: 167, inStock: true, discount: '-25%' },
    { id: '29', name: 'Professional Chef Knife', price: 149, originalPrice: 199, image: '/assets/images/products/lokesh-paduchuri-CsvF30-9bX8-unsplash.jpg', category: 'home', rating: 5, reviews: 234, inStock: true, discount: '-25%' },
    { id: '30', name: 'Vintage Books Collection', price: 189, image: '/assets/images/products/shreesha-bhat-IS9ICGyPvPc-unsplash.jpg', category: 'home', rating: 5, reviews: 89, inStock: true },
    { id: '31', name: 'Modern Street Sneakers', price: 129, originalPrice: 169, image: '/assets/images/products/austin-ramsey-AuPSxFlqP_8-unsplash.jpg', category: 'fashion', rating: 5, reviews: 201, inStock: true, discount: '-24%' },
    { id: '32', name: 'Premium Pet Accessories', price: 69, originalPrice: 89, image: '/assets/images/products/charlesdeluvio-Lks7vei-eAg-unsplash.jpg', category: 'home', rating: 5, reviews: 178, inStock: true, discount: '-22%' },
    { id: '33', name: 'Organic Tea Collection', price: 59, originalPrice: 79, image: '/assets/images/products/david-clode-jhivrUe0Pfw-unsplash.jpg', category: 'beauty', rating: 5, reviews: 145, inStock: true, discount: '-25%' },
    { id: '34', name: 'Designer Sunglasses Collection', price: 229, originalPrice: 299, image: '/assets/images/products/alexandra-gorn-7Mtz-FAcP98-unsplash.jpg', category: 'fashion', rating: 5, reviews: 192, inStock: true, discount: '-23%' },
  ];

  // Computed filtered products
  filteredProducts = computed(() => {
    let products = [...this.allProducts];

    // Filter by category
    const category = this.selectedCategory();
    if (category && category !== 'all') {
      products = products.filter(p => p.category === category);
    }

    // Filter by price range
    const priceRange = this.selectedPriceRange();
    if (priceRange && priceRange !== 'all') {
      const range = this.priceRanges.find(r => r.id === priceRange);
      if (range && 'min' in range && 'max' in range && range.min !== undefined && range.max !== undefined) {
        products = products.filter(p => p.price >= range.min && p.price <= range.max);
      }
    }

    // Filter by rating
    const rating = this.selectedRating();
    if (rating) {
      products = products.filter(p => p.rating >= rating);
    }

    // Sort products
    const sort = this.sortOrder();
    switch (sort) {
      case 'price-low':
        products.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        products.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        products.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        products.reverse();
        break;
    }

    return products;
  });

  ngOnInit(): void {
    // Check for category from route params
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.selectedCategory.set(params['category']);
      }
    });

    this.seo.updateTags({
      title: 'Products - Araak Marketplace',
      description: 'Browse our extensive collection of products from trusted vendors.',
      keywords: ['products', 'shop', 'online shopping', 'marketplace'],
      type: 'website',
    });
  }

  getPageTitle(): string {
    const category = this.selectedCategory();
    if (category && category !== 'all') {
      const cat = this.categories.find(c => c.id === category);
      return cat ? cat.name : (this.i18n.locale() === 'ar' ? 'المنتجات' : 'Products');
    }
    return this.i18n.locale() === 'ar' ? 'جميع المنتجات' : 'All Products';
  }

  filterByCategory(categoryId: string) {
    this.selectedCategory.set(categoryId === this.selectedCategory() ? null : categoryId);
  }

  filterByPriceRange(rangeId: string) {
    this.selectedPriceRange.set(rangeId === this.selectedPriceRange() ? null : rangeId);
  }

  filterByRating(rating: number) {
    this.selectedRating.set(rating === this.selectedRating() ? null : rating);
  }

  sortProducts(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.sortOrder.set(value);
  }

  resetFilters() {
    this.selectedCategory.set(null);
    this.selectedPriceRange.set(null);
    this.selectedRating.set(null);
    this.sortOrder.set('default');
  }
}

import { Component, OnInit, OnDestroy, inject, signal, HostListener, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService, I18nService } from '../../core/services';
import { ButtonComponent } from '../../shared/ui/button/button.component';
import { CardComponent } from '../../shared/ui/card/card.component';
import { BadgeComponent } from '../../shared/ui/badge/badge.component';
import { fadeUp, staggerList, fadeIn, scaleIn } from '../../shared/animations';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent, BadgeComponent],
  styles: [`
    .hero {
      position: relative;
      overflow: hidden;
      min-height: 90vh;
      display: flex;
      align-items: center;
    }

    .hero::before {
      content: '';
      position: absolute;
      top: -50%;
      right: -50%;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle, rgba(99, 102, 241, 0.15) 0%, transparent 70%);
      animation: float 20s ease-in-out infinite;
    }

    .hero::after {
      content: '';
      position: absolute;
      bottom: -50%;
      left: -50%;
      width: 100%;
      height: 100%;
      background: radial-gradient(circle, rgba(139, 92, 246, 0.15) 0%, transparent 70%);
      animation: float 25s ease-in-out infinite reverse;
    }

    @keyframes float {
      0%, 100% { transform: translate(0, 0) rotate(0deg); }
      33% { transform: translate(30px, -30px) rotate(5deg); }
      66% { transform: translate(-20px, 20px) rotate(-5deg); }
    }

    .parallax-element {
      transition: transform 0.3s ease-out;
      will-change: transform;
    }

    .product-card {
      position: relative;
      overflow: hidden;
      border-radius: 1rem;
      transition: all 0.5s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .product-card:hover {
      transform: translateY(-12px) scale(1.02);
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    }

    .product-card img {
      transition: transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .product-card:hover img {
      transform: scale(1.1) rotate(2deg);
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
      transition: opacity 0.5s ease;
      z-index: 1;
    }

    .product-card:hover::before {
      opacity: 1;
    }

    .category-card {
      position: relative;
      cursor: pointer;
      border-radius: 1.5rem;
      overflow: hidden;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .category-card:hover {
      transform: translateY(-8px);
      box-shadow: 0 20px 40px -10px rgba(0, 0, 0, 0.3);
    }

    .category-card::after {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(180deg, transparent 0%, rgba(0, 0, 0, 0.7) 100%);
      z-index: 1;
    }

    .category-card img {
      transition: transform 0.6s ease;
    }

    .category-card:hover img {
      transform: scale(1.15);
    }

    .floating-badge {
      animation: float-badge 3s ease-in-out infinite;
    }

    @keyframes float-badge {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }

    .shimmer {
      position: relative;
      overflow: hidden;
    }

    .shimmer::after {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
      animation: shimmer 3s infinite;
    }

    @keyframes shimmer {
      to { left: 100%; }
    }

    .gradient-text {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    @media (prefers-reduced-motion: reduce) {
      * {
        animation: none !important;
        transition: none !important;
      }
    }
  `],
  template: `
    <div class="landing-page relative">
      <!-- Hero Section with Parallax -->
      <section class="hero bg-gradient-to-br from-primary-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900/20 dark:to-pink-900/20" #heroSection>
        <div class="container relative z-10">
          <div class="grid md:grid-cols-2 gap-12 items-center">
            <div class="parallax-element" [style.transform]="'translateY(' + mouseY() * 0.02 + 'px)'" [@fadeUp]>
              <ui-badge variant="secondary" class="floating-badge mb-4 inline-block">
                {{ i18n.locale() === 'ar' ? '✨ جديد' : '✨ New Arrivals' }}
              </ui-badge>
              <h1 class="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                <span class="gradient-text">
                  {{ i18n.locale() === 'ar'
                    ? 'اكتشف عالم التسوق'
                    : 'Discover Shopping' }}
                </span>
                <br/>
                <span class="text-foreground">
                  {{ i18n.locale() === 'ar' ? 'الفاخر' : 'Reimagined' }}
                </span>
              </h1>
              <p class="text-xl text-muted-foreground mb-8 leading-relaxed">
                {{ i18n.locale() === 'ar'
                  ? 'تسوق من مجموعة منسقة من المنتجات الممتازة. تجربة تسوق سلسة مع أفضل البائعين.'
                  : 'Shop curated premium products. Seamless shopping experience with the best vendors.' }}
              </p>
              <div class="flex gap-4 flex-wrap">
                <ui-button routerLink="/products" size="lg" variant="primary" class="shimmer group">
                  <span class="flex items-center gap-2">
                    {{ i18n.locale() === 'ar' ? 'تسوق الآن' : 'Shop Now' }}
                    <svg class="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </ui-button>
                <ui-button routerLink="/vendors" size="lg" variant="outline">
                  {{ i18n.locale() === 'ar' ? 'استكشف الباعة' : 'Explore Vendors' }}
                </ui-button>
              </div>
            </div>

            <div class="relative parallax-element" [style.transform]="'translateY(' + mouseY() * -0.03 + 'px)'" [@scaleIn]>
              <div class="grid grid-cols-2 gap-4">
                <div class="space-y-4 translate-y-8">
                  <div class="product-card bg-card shadow-lg p-2">
                    <img src="/assets/images/products/malvestida-u79wy47kvVs-unsplash.jpg" alt="Fashion" class="w-full h-48 object-cover rounded-lg" />
                    <div class="p-2">
                      <p class="font-semibold text-sm">Premium Fashion</p>
                      <p class="text-xs text-muted-foreground">Starting at $299</p>
                    </div>
                  </div>
                  <div class="product-card bg-card shadow-lg p-2">
                    <img src="/assets/images/products/curology-DGH1u80sZik-unsplash.jpg" alt="Beauty" class="w-full h-48 object-cover rounded-lg" />
                    <div class="p-2">
                      <p class="font-semibold text-sm">Organic Skincare</p>
                      <p class="text-xs text-muted-foreground">From $29</p>
                    </div>
                  </div>
                </div>
                <div class="space-y-4">
                  <div class="product-card bg-card shadow-lg p-2">
                    <img src="/assets/images/products/c-d-x-PDX_a_82obo-unsplash.jpg" alt="Accessories" class="w-full h-48 object-cover rounded-lg" />
                    <div class="p-2">
                      <p class="font-semibold text-sm">Luxury Watches</p>
                      <p class="text-xs text-muted-foreground">From $189</p>
                    </div>
                  </div>
                  <div class="product-card bg-card shadow-lg p-2">
                    <img src="/assets/images/products/daniel-korpai-hbTKIbuMmBI-unsplash.jpg" alt="Tech" class="w-full h-48 object-cover rounded-lg" />
                    <div class="p-2">
                      <p class="font-semibold text-sm">Tech Accessories</p>
                      <p class="text-xs text-muted-foreground">From $159</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- Shop by Category Section -->
      <section class="py-20 bg-muted/30">
        <div class="container">
          <div class="text-center mb-12" [@fadeUp]>
            <h2 class="text-4xl font-bold mb-4">
              {{ i18n.locale() === 'ar' ? 'تسوق حسب الفئة' : 'Shop by Category' }}
            </h2>
            <p class="text-xl text-muted-foreground">
              {{ i18n.locale() === 'ar' ? 'استكشف مجموعاتنا المنسقة' : 'Explore our curated collections' }}
            </p>
          </div>

          <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6" [@staggerList]>
            @for (category of categories; track category.id) {
              <div class="category-card bg-card h-48 group" [@scaleIn] [routerLink]="['/products']" [queryParams]="{category: category.id}">
                <img [src]="category.image" [alt]="category.name" class="w-full h-full object-cover" />
                <div class="absolute inset-0 z-10 flex flex-col items-center justify-center p-4 text-white">
                  <h3 class="text-lg font-bold mb-2 text-center">{{ category.name }}</h3>
                  <p class="text-sm opacity-90">{{ category.count }}+ {{ i18n.locale() === 'ar' ? 'منتجات' : 'Products' }}</p>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Featured Products -->
      <section class="py-20">
        <div class="container">
          <div class="text-center mb-12" [@fadeUp]>
            <h2 class="text-4xl font-bold mb-4">
              {{ i18n.locale() === 'ar' ? 'المنتجات المميزة' : 'Featured Products' }}
            </h2>
            <p class="text-xl text-muted-foreground">
              {{ i18n.locale() === 'ar' ? 'اكتشف أفضل منتجاتنا المختارة' : 'Discover our hand-picked favorites' }}
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" [@staggerList]>
            @for (product of featuredProducts; track product.id) {
              <div class="product-card bg-card shadow-lg overflow-hidden group" [@scaleIn] [routerLink]="['/products', product.id]">
                <div class="relative overflow-hidden">
                  <img [src]="product.image" [alt]="product.name" class="w-full h-64 object-cover" />
                  <ui-badge variant="destructive" class="absolute top-4 right-4 z-10">
                    {{ product.discount }}
                  </ui-badge>
                </div>
                <div class="p-4 relative z-10">
                  <h3 class="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">{{ product.name }}</h3>
                  <div class="flex items-center gap-2 mb-2">
                    <div class="flex items-center">
                      @for (star of [1,2,3,4,5]; track star) {
                        <svg class="w-4 h-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                        </svg>
                      }
                    </div>
                    <span class="text-sm text-muted-foreground">({{ product.reviews }})</span>
                  </div>
                  <div class="flex items-center gap-2">
                    <span class="text-2xl font-bold text-primary">\${{ product.price }}</span>
                    <span class="text-sm text-muted-foreground line-through">\${{ product.originalPrice }}</span>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </section>

      <!-- Stats Section -->
      <section class="py-20 bg-gradient-to-r from-primary-600 to-purple-600 text-white">
        <div class="container">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-8 text-center" [@staggerList]>
            <div [@fadeUp]>
              <div class="text-5xl font-bold mb-2">10K+</div>
              <div class="text-lg opacity-90">{{ i18n.locale() === 'ar' ? 'منتجات' : 'Products' }}</div>
            </div>
            <div [@fadeUp]>
              <div class="text-5xl font-bold mb-2">500+</div>
              <div class="text-lg opacity-90">{{ i18n.locale() === 'ar' ? 'بائع' : 'Vendors' }}</div>
            </div>
            <div [@fadeUp]>
              <div class="text-5xl font-bold mb-2">50K+</div>
              <div class="text-lg opacity-90">{{ i18n.locale() === 'ar' ? 'عملاء' : 'Customers' }}</div>
            </div>
            <div [@fadeUp]>
              <div class="text-5xl font-bold mb-2">98%</div>
              <div class="text-lg opacity-90">{{ i18n.locale() === 'ar' ? 'رضا' : 'Satisfaction' }}</div>
            </div>
          </div>
        </div>
      </section>

      <!-- CTA Section -->
      <section class="py-32 relative overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-br from-primary-50 to-purple-50 dark:from-gray-900 dark:to-purple-900/20"></div>
        <div class="container relative z-10">
          <div class="max-w-3xl mx-auto text-center" [@fadeUp]>
            <h2 class="text-4xl md:text-5xl font-bold mb-6">
              {{ i18n.locale() === 'ar' ? 'هل أنت مستعد للبدء؟' : 'Ready to Get Started?' }}
            </h2>
            <p class="text-xl text-muted-foreground mb-8">
              {{ i18n.locale() === 'ar'
                ? 'انضم إلى آلاف العملاء الراضين الذين يتسوقون معنا اليوم'
                : 'Join thousands of happy customers shopping with us today' }}
            </p>
            <ui-button routerLink="/products" size="lg" variant="primary" class="shimmer">
              {{ i18n.locale() === 'ar' ? 'تصفح المنتجات' : 'Browse Products' }}
            </ui-button>
          </div>
        </div>
      </section>
    </div>
  `,
  animations: [fadeUp, staggerList, fadeIn, scaleIn],
})
export class LandingComponent implements OnInit, OnDestroy {
  private readonly seo = inject(SeoService);
  readonly i18n = inject(I18nService);

  // Mouse tracking for parallax
  mouseX = signal(0);
  mouseY = signal(0);

  // Data
  categories = [
    { id: 'fashion', name: this.i18n.locale() === 'ar' ? 'الموضة' : 'Fashion', image: '/assets/images/products/malvestida-u79wy47kvVs-unsplash.jpg', count: 120 },
    { id: 'beauty', name: this.i18n.locale() === 'ar' ? 'الجمال' : 'Beauty', image: '/assets/images/products/curology-DGH1u80sZik-unsplash.jpg', count: 85 },
    { id: 'tech', name: this.i18n.locale() === 'ar' ? 'التكنولوجيا' : 'Tech', image: '/assets/images/products/daniel-korpai-hbTKIbuMmBI-unsplash.jpg', count: 95 },
    { id: 'home', name: this.i18n.locale() === 'ar' ? 'المنزل' : 'Home', image: '/assets/images/products/domino-studio-164_6wVEHfI-unsplash.jpg', count: 150 },
    { id: 'sports', name: this.i18n.locale() === 'ar' ? 'الرياضة' : 'Sports', image: '/assets/images/products/imani-bahati-LxVxPA1LOVM-unsplash.jpg', count: 70 },
    { id: 'books', name: this.i18n.locale() === 'ar' ? 'الكتب' : 'Books', image: '/assets/images/products/reuben-mansell-nwOip8AOZz0-unsplash.jpg', count: 200 },
  ];

  featuredProducts = [
    { id: '1', name: 'Premium Leather Jacket', image: '/assets/images/products/priscilla-du-preez-5NQkmZyT03s-unsplash.jpg', price: 299, originalPrice: 399, discount: '-25%', reviews: 127 },
    { id: '2', name: 'Minimalist Watch', image: '/assets/images/products/c-d-x-PDX_a_82obo-unsplash.jpg', price: 189, originalPrice: 249, discount: '-24%', reviews: 203 },
    { id: '3', name: 'Organic Skincare Set', image: '/assets/images/products/harper-sunday-5adPowUq_h0-unsplash.jpg', price: 129, originalPrice: 179, discount: '-28%', reviews: 156 },
    { id: '4', name: 'Wireless Headphones', image: '/assets/images/products/marten-bjork-6dW3xyQvcYE-unsplash.jpg', price: 349, originalPrice: 449, discount: '-22%', reviews: 267 },
  ];

  @HostListener('document:mousemove', ['$event'])
  onMouseMove(event: MouseEvent) {
    if (typeof window !== 'undefined') {
      this.mouseX.set((event.clientX - window.innerWidth / 2) / 50);
      this.mouseY.set((event.clientY - window.innerHeight / 2) / 50);
    }
  }

  // Haptic feedback for mobile
  vibrate() {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(10);
    }
  }

  ngOnInit(): void {
    this.seo.updateTags({
      title: 'Araak - Premium Multivendor Marketplace',
      description: 'Discover unique products from trusted vendors on Araak.',
      keywords: ['ecommerce', 'marketplace', 'online shopping', 'multivendor'],
      type: 'website',
    });
  }

  ngOnDestroy(): void {
    // Cleanup if needed
  }
}

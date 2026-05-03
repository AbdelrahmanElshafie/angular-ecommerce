import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { SeoService, I18nService } from '../../../../core/services';
import { ButtonComponent } from '../../../../shared/ui/button/button.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent],
  template: `
    <div class="order-detail-page">
      <div class="container py-12">
        <!-- Breadcrumb -->
        <nav class="mb-8">
          <div class="flex items-center gap-2 text-sm text-muted-foreground">
            <a routerLink="/" class="hover:text-foreground">
              {{ i18n.locale() === 'ar' ? 'الرئيسية' : 'Home' }}
            </a>
            <span>/</span>
            <a routerLink="/orders" class="hover:text-foreground">
              {{ i18n.locale() === 'ar' ? 'طلباتي' : 'My Orders' }}
            </a>
            <span>/</span>
            <span class="text-foreground">
              {{ i18n.locale() === 'ar' ? 'تفاصيل الطلب' : 'Order Details' }}
            </span>
          </div>
        </nav>

        <!-- Order Header -->
        <div class="mb-8">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <div class="h-8 bg-muted/30 rounded w-48 mb-2 animate-pulse"></div>
              <div class="h-4 bg-muted/30 rounded w-64 animate-pulse"></div>
            </div>
            <div class="flex gap-3">
              <div class="h-10 bg-muted/30 rounded w-32 animate-pulse"></div>
              <div class="h-10 bg-muted/30 rounded w-32 animate-pulse"></div>
            </div>
          </div>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Order Details Section -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Order Status Timeline -->
            <ui-card class="p-6">
              <h2 class="text-xl font-semibold mb-6">
                {{ i18n.locale() === 'ar' ? 'حالة الطلب' : 'Order Status' }}
              </h2>

              <div class="space-y-6">
                @for (step of [1, 2, 3, 4]; track step) {
                  <div class="flex gap-4">
                    <div class="flex flex-col items-center">
                      <div class="w-10 h-10 rounded-full bg-muted/30 animate-pulse"></div>
                      @if (step < 4) {
                        <div class="w-0.5 h-16 bg-muted/30 my-2"></div>
                      }
                    </div>
                    <div class="flex-1 space-y-2">
                      <div class="h-5 bg-muted/30 rounded w-40 animate-pulse"></div>
                      <div class="h-4 bg-muted/30 rounded w-32 animate-pulse"></div>
                    </div>
                  </div>
                }
              </div>
            </ui-card>

            <!-- Order Items -->
            <ui-card class="p-6">
              <h2 class="text-xl font-semibold mb-6">
                {{ i18n.locale() === 'ar' ? 'عناصر الطلب' : 'Order Items' }}
              </h2>

              <div class="space-y-4">
                @for (item of [1, 2, 3]; track item) {
                  <div class="flex gap-4 pb-4 border-b last:border-b-0">
                    <div class="w-20 h-20 bg-muted/30 rounded animate-pulse"></div>
                    <div class="flex-1 space-y-2">
                      <div class="h-5 bg-muted/30 rounded w-3/4 animate-pulse"></div>
                      <div class="h-4 bg-muted/30 rounded w-1/2 animate-pulse"></div>
                      <div class="h-4 bg-muted/30 rounded w-1/3 animate-pulse"></div>
                    </div>
                    <div class="text-right space-y-2">
                      <div class="h-5 bg-muted/30 rounded w-20 animate-pulse"></div>
                      <div class="h-4 bg-muted/30 rounded w-16 animate-pulse"></div>
                    </div>
                  </div>
                }
              </div>
            </ui-card>

            <!-- Shipping Information -->
            <ui-card class="p-6">
              <h2 class="text-xl font-semibold mb-6">
                {{ i18n.locale() === 'ar' ? 'معلومات الشحن' : 'Shipping Information' }}
              </h2>

              <div class="space-y-4">
                <div class="space-y-2">
                  <div class="h-4 bg-muted/30 rounded w-32 animate-pulse"></div>
                  <div class="h-5 bg-muted/30 rounded w-full animate-pulse"></div>
                  <div class="h-4 bg-muted/30 rounded w-3/4 animate-pulse"></div>
                </div>

                <div class="space-y-2 pt-4 border-t">
                  <div class="h-4 bg-muted/30 rounded w-32 animate-pulse"></div>
                  <div class="h-5 bg-muted/30 rounded w-2/3 animate-pulse"></div>
                </div>
              </div>
            </ui-card>
          </div>

          <!-- Order Summary Sidebar -->
          <div class="lg:col-span-1">
            <ui-card class="p-6 sticky top-4">
              <h2 class="text-xl font-semibold mb-6">
                {{ i18n.locale() === 'ar' ? 'ملخص الطلب' : 'Order Summary' }}
              </h2>

              <div class="space-y-4 mb-6 pb-6 border-b">
                <div class="flex justify-between">
                  <span class="text-muted-foreground">
                    {{ i18n.locale() === 'ar' ? 'المجموع الفرعي' : 'Subtotal' }}
                  </span>
                  <div class="h-5 bg-muted/30 rounded w-20 animate-pulse"></div>
                </div>
                <div class="flex justify-between">
                  <span class="text-muted-foreground">
                    {{ i18n.locale() === 'ar' ? 'الشحن' : 'Shipping' }}
                  </span>
                  <div class="h-5 bg-muted/30 rounded w-20 animate-pulse"></div>
                </div>
                <div class="flex justify-between">
                  <span class="text-muted-foreground">
                    {{ i18n.locale() === 'ar' ? 'الضريبة' : 'Tax' }}
                  </span>
                  <div class="h-5 bg-muted/30 rounded w-20 animate-pulse"></div>
                </div>
              </div>

              <div class="flex justify-between text-lg font-semibold mb-6">
                <span>{{ i18n.locale() === 'ar' ? 'المجموع' : 'Total' }}</span>
                <div class="h-6 bg-muted/30 rounded w-24 animate-pulse"></div>
              </div>

              <div class="space-y-3 pt-6 border-t">
                <div class="h-4 bg-muted/30 rounded w-full animate-pulse"></div>
                <div class="h-4 bg-muted/30 rounded w-3/4 animate-pulse"></div>
              </div>
            </ui-card>
          </div>
        </div>

        <!-- Coming Soon Message -->
        <div class="mt-12 text-center">
          <ui-card class="p-8 max-w-md mx-auto bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
            <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">
              {{ i18n.locale() === 'ar' ? 'تفاصيل الطلب قريباً' : 'Order Details Coming Soon' }}
            </h3>
            <p class="text-muted-foreground">
              {{ i18n.locale() === 'ar'
                ? 'نحن نعمل على إضافة تتبع تفصيلي للطلبات'
                : 'We are working on adding detailed order tracking' }}
            </p>
          </ui-card>
        </div>
      </div>
    </div>
  `,
})
export class OrderDetailComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly route = inject(ActivatedRoute);
  readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.seo.updateTags({
      title: 'Order Details - Araak Marketplace',
      description: 'View detailed information about your order.',
      keywords: ['order', 'tracking', 'details', 'status'],
      type: 'website',
    });
  }
}

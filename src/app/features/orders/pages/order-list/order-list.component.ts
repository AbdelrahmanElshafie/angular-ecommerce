import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService, I18nService } from '../../../../core/services';
import { ButtonComponent } from '../../../../shared/ui/button/button.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-order-list',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent],
  template: `
    <div class="order-list-page">
      <div class="container py-12">
        <!-- Page Header -->
        <div class="mb-8">
          <h1 class="text-4xl font-bold mb-2">
            {{ i18n.locale() === 'ar' ? 'طلباتي' : 'My Orders' }}
          </h1>
          <p class="text-muted-foreground">
            {{ i18n.locale() === 'ar'
              ? 'عرض وإدارة طلباتك'
              : 'View and manage your orders' }}
          </p>
        </div>

        <!-- Filter and Search Bar -->
        <div class="mb-8">
          <ui-card class="p-6">
            <div class="flex flex-col md:flex-row gap-4">
              <div class="flex-1 h-12 bg-muted/30 rounded animate-pulse"></div>
              <div class="w-full md:w-48 h-12 bg-muted/30 rounded animate-pulse"></div>
              <div class="w-full md:w-48 h-12 bg-muted/30 rounded animate-pulse"></div>
            </div>
          </ui-card>
        </div>

        <!-- Orders List -->
        <div class="space-y-4 mb-12">
          @for (order of [1, 2, 3, 4]; track order) {
            <ui-card class="p-6 hover:shadow-lg transition-shadow cursor-pointer">
              <div class="flex flex-col lg:flex-row gap-6">
                <!-- Order Info -->
                <div class="flex-1 space-y-4">
                  <div class="flex items-start justify-between">
                    <div class="space-y-1">
                      <div class="h-5 bg-muted/30 rounded w-40 animate-pulse"></div>
                      <div class="h-4 bg-muted/30 rounded w-32 animate-pulse"></div>
                    </div>
                    <div class="h-6 bg-muted/30 rounded w-24 animate-pulse"></div>
                  </div>

                  <!-- Order Items Preview -->
                  <div class="flex gap-3">
                    @for (item of [1, 2, 3]; track item) {
                      <div class="w-16 h-16 bg-muted/30 rounded animate-pulse"></div>
                    }
                  </div>

                  <div class="flex items-center justify-between pt-4 border-t">
                    <div class="space-y-2">
                      <div class="h-4 bg-muted/30 rounded w-32 animate-pulse"></div>
                      <div class="h-6 bg-muted/30 rounded w-24 animate-pulse"></div>
                    </div>
                    <div class="flex gap-3">
                      <div class="h-10 bg-muted/30 rounded w-32 animate-pulse"></div>
                      <div class="h-10 bg-muted/30 rounded w-24 animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>
            </ui-card>
          }
        </div>

        <!-- Empty State (Alternative View) -->
        <div class="text-center py-12">
          <ui-card class="p-12 max-w-md mx-auto">
            <div class="w-20 h-20 bg-muted/30 rounded-full mx-auto mb-6 animate-pulse"></div>
            <h3 class="text-xl font-semibold mb-2">
              {{ i18n.locale() === 'ar' ? 'لا توجد طلبات' : 'No Orders Yet' }}
            </h3>
            <p class="text-muted-foreground mb-6">
              {{ i18n.locale() === 'ar'
                ? 'لم تقم بأي طلبات بعد. ابدأ التسوق الآن!'
                : "You haven't placed any orders yet. Start shopping now!" }}
            </p>
            <div class="h-12 bg-muted/30 rounded w-48 mx-auto animate-pulse"></div>
          </ui-card>
        </div>

        <!-- Coming Soon Message -->
        <div class="text-center">
          <ui-card class="p-8 max-w-md mx-auto bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
            <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">
              {{ i18n.locale() === 'ar' ? 'إدارة الطلبات قريباً' : 'Order Management Coming Soon' }}
            </h3>
            <p class="text-muted-foreground">
              {{ i18n.locale() === 'ar'
                ? 'نحن نعمل على إضافة نظام إدارة الطلبات'
                : 'We are working on adding order management functionality' }}
            </p>
          </ui-card>
        </div>
      </div>
    </div>
  `,
})
export class OrderListComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.seo.updateTags({
      title: 'My Orders - Araak Marketplace',
      description: 'View and manage your orders on Araak marketplace.',
      keywords: ['orders', 'order history', 'purchases', 'tracking'],
      type: 'website',
    });
  }
}

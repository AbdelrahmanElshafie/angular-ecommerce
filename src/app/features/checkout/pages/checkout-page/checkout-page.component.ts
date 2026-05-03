import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService, I18nService } from '../../../../core/services';
import { ButtonComponent } from '../../../../shared/ui/button/button.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-checkout-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent],
  template: `
    <div class="checkout-page">
      <div class="container py-12">
        <!-- Page Header -->
        <div class="mb-8">
          <h1 class="text-4xl font-bold mb-2">
            {{ i18n.locale() === 'ar' ? 'إتمام الطلب' : 'Checkout' }}
          </h1>
          <p class="text-muted-foreground">
            {{ i18n.locale() === 'ar'
              ? 'أكمل طلبك بأمان'
              : 'Complete your order securely' }}
          </p>
        </div>

        <!-- Checkout Steps Indicator -->
        <div class="mb-8">
          <ui-card class="p-6">
            <div class="flex items-center justify-between">
              @for (step of [1, 2, 3]; track step) {
                <div class="flex items-center flex-1">
                  <div class="flex items-center">
                    <div class="w-10 h-10 rounded-full bg-muted/30 animate-pulse"></div>
                    <div class="ml-4 h-4 bg-muted/30 rounded w-24 animate-pulse"></div>
                  </div>
                  @if (step < 3) {
                    <div class="flex-1 h-1 bg-muted/30 mx-4"></div>
                  }
                </div>
              }
            </div>
          </ui-card>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <!-- Checkout Form Section -->
          <div class="lg:col-span-2 space-y-6">
            <!-- Shipping Information -->
            <ui-card class="p-6">
              <h2 class="text-xl font-semibold mb-6">
                {{ i18n.locale() === 'ar' ? 'معلومات الشحن' : 'Shipping Information' }}
              </h2>

              <div class="space-y-4">
                @for (field of [1, 2, 3, 4]; track field) {
                  <div>
                    <div class="h-4 bg-muted/30 rounded w-32 mb-2 animate-pulse"></div>
                    <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
                  </div>
                }
              </div>
            </ui-card>

            <!-- Payment Method -->
            <ui-card class="p-6">
              <h2 class="text-xl font-semibold mb-6">
                {{ i18n.locale() === 'ar' ? 'طريقة الدفع' : 'Payment Method' }}
              </h2>

              <div class="space-y-4">
                @for (method of [1, 2, 3]; track method) {
                  <div class="flex items-center gap-4 p-4 border rounded">
                    <div class="w-6 h-6 bg-muted/30 rounded-full animate-pulse"></div>
                    <div class="h-5 bg-muted/30 rounded w-40 animate-pulse"></div>
                  </div>
                }
              </div>
            </ui-card>

            <!-- Billing Address -->
            <ui-card class="p-6">
              <h2 class="text-xl font-semibold mb-6">
                {{ i18n.locale() === 'ar' ? 'عنوان الفواتير' : 'Billing Address' }}
              </h2>

              <div class="space-y-4">
                @for (field of [1, 2, 3]; track field) {
                  <div>
                    <div class="h-4 bg-muted/30 rounded w-32 mb-2 animate-pulse"></div>
                    <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
                  </div>
                }
              </div>
            </ui-card>
          </div>

          <!-- Order Summary Section -->
          <div class="lg:col-span-1">
            <ui-card class="p-6 sticky top-4">
              <h2 class="text-xl font-semibold mb-6">
                {{ i18n.locale() === 'ar' ? 'ملخص الطلب' : 'Order Summary' }}
              </h2>

              <!-- Order Items -->
              <div class="space-y-4 mb-6 pb-6 border-b">
                @for (item of [1, 2]; track item) {
                  <div class="flex gap-3">
                    <div class="w-16 h-16 bg-muted/30 rounded animate-pulse"></div>
                    <div class="flex-1 space-y-2">
                      <div class="h-4 bg-muted/30 rounded animate-pulse"></div>
                      <div class="h-4 bg-muted/30 rounded w-2/3 animate-pulse"></div>
                    </div>
                  </div>
                }
              </div>

              <!-- Price Breakdown -->
              <div class="space-y-4 mb-6">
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

                <div class="border-t pt-4">
                  <div class="flex justify-between text-lg font-semibold">
                    <span>{{ i18n.locale() === 'ar' ? 'المجموع' : 'Total' }}</span>
                    <div class="h-6 bg-muted/30 rounded w-24 animate-pulse"></div>
                  </div>
                </div>
              </div>

              <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
            </ui-card>
          </div>
        </div>

        <!-- Coming Soon Message -->
        <div class="mt-12 text-center">
          <ui-card class="p-8 max-w-md mx-auto bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
            <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">
              {{ i18n.locale() === 'ar' ? 'عملية الدفع قريباً' : 'Checkout Process Coming Soon' }}
            </h3>
            <p class="text-muted-foreground">
              {{ i18n.locale() === 'ar'
                ? 'نحن نعمل على إضافة عملية دفع آمنة وسلسة'
                : 'We are working on adding a secure and seamless checkout process' }}
            </p>
          </ui-card>
        </div>
      </div>
    </div>
  `,
})
export class CheckoutPageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.seo.updateTags({
      title: 'Checkout - Araak Marketplace',
      description: 'Complete your order securely on Araak marketplace.',
      keywords: ['checkout', 'payment', 'order', 'purchase'],
      type: 'website',
    });
  }
}

import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService, I18nService } from '../../../../core/services';
import { ButtonComponent } from '../../../../shared/ui/button/button.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-profile-page',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent],
  template: `
    <div class="profile-page">
      <div class="container py-12">
        <!-- Page Header -->
        <div class="mb-8">
          <h1 class="text-4xl font-bold mb-2">
            {{ i18n.locale() === 'ar' ? 'الملف الشخصي' : 'Profile' }}
          </h1>
          <p class="text-muted-foreground">
            {{ i18n.locale() === 'ar'
              ? 'إدارة معلومات حسابك وإعداداتك'
              : 'Manage your account information and settings' }}
          </p>
        </div>

        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Sidebar Navigation -->
          <aside class="lg:col-span-1">
            <ui-card class="p-4">
              <nav class="space-y-2">
                @for (item of [1, 2, 3, 4, 5]; track item) {
                  <div class="h-10 bg-muted/30 rounded animate-pulse"></div>
                }
              </nav>
            </ui-card>
          </aside>

          <!-- Main Content -->
          <div class="lg:col-span-3 space-y-6">
            <!-- Profile Information -->
            <ui-card class="p-6">
              <div class="flex items-start justify-between mb-6">
                <h2 class="text-xl font-semibold">
                  {{ i18n.locale() === 'ar' ? 'المعلومات الشخصية' : 'Personal Information' }}
                </h2>
                <div class="h-10 bg-muted/30 rounded w-24 animate-pulse"></div>
              </div>

              <div class="flex items-center gap-6 mb-6">
                <div class="w-24 h-24 bg-muted/30 rounded-full animate-pulse"></div>
                <div class="flex-1 space-y-2">
                  <div class="h-6 bg-muted/30 rounded w-48 animate-pulse"></div>
                  <div class="h-4 bg-muted/30 rounded w-64 animate-pulse"></div>
                </div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                @for (field of [1, 2, 3, 4]; track field) {
                  <div>
                    <div class="h-4 bg-muted/30 rounded w-32 mb-2 animate-pulse"></div>
                    <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
                  </div>
                }
              </div>
            </ui-card>

            <!-- Addresses -->
            <ui-card class="p-6">
              <div class="flex items-start justify-between mb-6">
                <h2 class="text-xl font-semibold">
                  {{ i18n.locale() === 'ar' ? 'العناوين' : 'Addresses' }}
                </h2>
                <div class="h-10 bg-muted/30 rounded w-32 animate-pulse"></div>
              </div>

              <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                @for (address of [1, 2]; track address) {
                  <div class="border rounded-lg p-4 space-y-3">
                    <div class="h-5 bg-muted/30 rounded w-32 animate-pulse"></div>
                    <div class="space-y-2">
                      <div class="h-4 bg-muted/30 rounded animate-pulse"></div>
                      <div class="h-4 bg-muted/30 rounded w-3/4 animate-pulse"></div>
                      <div class="h-4 bg-muted/30 rounded w-2/3 animate-pulse"></div>
                    </div>
                    <div class="flex gap-2 pt-2">
                      <div class="h-8 bg-muted/30 rounded w-20 animate-pulse"></div>
                      <div class="h-8 bg-muted/30 rounded w-20 animate-pulse"></div>
                    </div>
                  </div>
                }
              </div>
            </ui-card>

            <!-- Payment Methods -->
            <ui-card class="p-6">
              <div class="flex items-start justify-between mb-6">
                <h2 class="text-xl font-semibold">
                  {{ i18n.locale() === 'ar' ? 'طرق الدفع' : 'Payment Methods' }}
                </h2>
                <div class="h-10 bg-muted/30 rounded w-32 animate-pulse"></div>
              </div>

              <div class="space-y-4">
                @for (method of [1, 2]; track method) {
                  <div class="border rounded-lg p-4 flex items-center justify-between">
                    <div class="flex items-center gap-4">
                      <div class="w-12 h-8 bg-muted/30 rounded animate-pulse"></div>
                      <div class="space-y-2">
                        <div class="h-4 bg-muted/30 rounded w-32 animate-pulse"></div>
                        <div class="h-3 bg-muted/30 rounded w-24 animate-pulse"></div>
                      </div>
                    </div>
                    <div class="flex gap-2">
                      <div class="h-8 bg-muted/30 rounded w-20 animate-pulse"></div>
                      <div class="h-8 bg-muted/30 rounded w-20 animate-pulse"></div>
                    </div>
                  </div>
                }
              </div>
            </ui-card>

            <!-- Account Settings -->
            <ui-card class="p-6">
              <h2 class="text-xl font-semibold mb-6">
                {{ i18n.locale() === 'ar' ? 'إعدادات الحساب' : 'Account Settings' }}
              </h2>

              <div class="space-y-6">
                <div class="flex items-center justify-between pb-4 border-b">
                  <div class="space-y-1">
                    <div class="h-4 bg-muted/30 rounded w-48 animate-pulse"></div>
                    <div class="h-3 bg-muted/30 rounded w-64 animate-pulse"></div>
                  </div>
                  <div class="h-8 bg-muted/30 rounded w-16 animate-pulse"></div>
                </div>

                <div class="flex items-center justify-between pb-4 border-b">
                  <div class="space-y-1">
                    <div class="h-4 bg-muted/30 rounded w-48 animate-pulse"></div>
                    <div class="h-3 bg-muted/30 rounded w-64 animate-pulse"></div>
                  </div>
                  <div class="h-8 bg-muted/30 rounded w-16 animate-pulse"></div>
                </div>

                <div class="flex items-center justify-between">
                  <div class="space-y-1">
                    <div class="h-4 bg-muted/30 rounded w-48 animate-pulse"></div>
                    <div class="h-3 bg-muted/30 rounded w-64 animate-pulse"></div>
                  </div>
                  <div class="h-10 bg-muted/30 rounded w-32 animate-pulse"></div>
                </div>
              </div>
            </ui-card>
          </div>
        </div>

        <!-- Coming Soon Message -->
        <div class="mt-12 text-center">
          <ui-card class="p-8 max-w-md mx-auto bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
            <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">
              {{ i18n.locale() === 'ar' ? 'إدارة الملف الشخصي قريباً' : 'Profile Management Coming Soon' }}
            </h3>
            <p class="text-muted-foreground">
              {{ i18n.locale() === 'ar'
                ? 'نحن نعمل على إضافة إدارة كاملة للملف الشخصي'
                : 'We are working on adding full profile management' }}
            </p>
          </ui-card>
        </div>
      </div>
    </div>
  `,
})
export class ProfilePageComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.seo.updateTags({
      title: 'My Profile - Araak Marketplace',
      description: 'Manage your account information and settings.',
      keywords: ['profile', 'account', 'settings', 'user'],
      type: 'website',
    });
  }
}

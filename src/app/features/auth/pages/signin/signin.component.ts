import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService, I18nService } from '../../../../core/services';
import { ButtonComponent } from '../../../../shared/ui/button/button.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent],
  template: `
    <div class="signin-page">
      <div class="container py-12">
        <div class="max-w-md mx-auto">
          <!-- Page Header -->
          <div class="text-center mb-8">
            <h1 class="text-4xl font-bold mb-2">
              {{ i18n.locale() === 'ar' ? 'تسجيل الدخول' : 'Sign In' }}
            </h1>
            <p class="text-muted-foreground">
              {{ i18n.locale() === 'ar'
                ? 'مرحباً بعودتك! الرجاء تسجيل الدخول إلى حسابك'
                : 'Welcome back! Please sign in to your account' }}
            </p>
          </div>

          <!-- Sign In Form Placeholder -->
          <ui-card class="p-8">
            <form class="space-y-6">
              <!-- Email Field -->
              <div>
                <label class="block text-sm font-medium mb-2">
                  {{ i18n.locale() === 'ar' ? 'البريد الإلكتروني' : 'Email' }}
                </label>
                <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
              </div>

              <!-- Password Field -->
              <div>
                <div class="flex items-center justify-between mb-2">
                  <label class="block text-sm font-medium">
                    {{ i18n.locale() === 'ar' ? 'كلمة المرور' : 'Password' }}
                  </label>
                  <a routerLink="/forgot-password" class="text-sm text-primary hover:underline">
                    {{ i18n.locale() === 'ar' ? 'نسيت كلمة المرور؟' : 'Forgot Password?' }}
                  </a>
                </div>
                <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
              </div>

              <!-- Remember Me -->
              <div class="flex items-center gap-2">
                <div class="w-5 h-5 bg-muted/30 rounded animate-pulse"></div>
                <span class="text-sm">
                  {{ i18n.locale() === 'ar' ? 'تذكرني' : 'Remember me' }}
                </span>
              </div>

              <!-- Sign In Button -->
              <div class="h-12 bg-muted/30 rounded animate-pulse"></div>

              <!-- Divider -->
              <div class="relative">
                <div class="absolute inset-0 flex items-center">
                  <div class="w-full border-t"></div>
                </div>
                <div class="relative flex justify-center text-sm">
                  <span class="px-2 bg-background text-muted-foreground">
                    {{ i18n.locale() === 'ar' ? 'أو' : 'Or' }}
                  </span>
                </div>
              </div>

              <!-- Social Sign In -->
              <div class="grid grid-cols-2 gap-4">
                <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
                <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
              </div>
            </form>

            <!-- Sign Up Link -->
            <div class="mt-6 text-center text-sm text-muted-foreground">
              {{ i18n.locale() === 'ar' ? 'ليس لديك حساب؟' : "Don't have an account?" }}
              <a routerLink="/signup" class="text-primary hover:underline font-medium">
                {{ i18n.locale() === 'ar' ? 'سجل الآن' : 'Sign Up' }}
              </a>
            </div>
          </ui-card>

          <!-- Coming Soon Message -->
          <div class="mt-8">
            <ui-card class="p-6 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold mb-1">
                    {{ i18n.locale() === 'ar' ? 'تسجيل الدخول قريباً' : 'Authentication Coming Soon' }}
                  </h3>
                  <p class="text-sm text-muted-foreground">
                    {{ i18n.locale() === 'ar'
                      ? 'نحن نعمل على إضافة نظام مصادقة آمن'
                      : 'We are working on adding a secure authentication system' }}
                  </p>
                </div>
              </div>
            </ui-card>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class SigninComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.seo.updateTags({
      title: 'Sign In - Araak Marketplace',
      description: 'Sign in to your Araak account to access your orders and profile.',
      keywords: ['signin', 'login', 'account', 'authentication'],
      type: 'website',
    });
  }
}

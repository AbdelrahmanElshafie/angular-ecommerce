import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { SeoService, I18nService } from '../../../../core/services';
import { ButtonComponent } from '../../../../shared/ui/button/button.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent],
  template: `
    <div class="signup-page">
      <div class="container py-12">
        <div class="max-w-md mx-auto">
          <!-- Page Header -->
          <div class="text-center mb-8">
            <h1 class="text-4xl font-bold mb-2">
              {{ i18n.locale() === 'ar' ? 'إنشاء حساب' : 'Create Account' }}
            </h1>
            <p class="text-muted-foreground">
              {{ i18n.locale() === 'ar'
                ? 'انضم إلينا اليوم وابدأ التسوق'
                : 'Join us today and start shopping' }}
            </p>
          </div>

          <!-- Sign Up Form Placeholder -->
          <ui-card class="p-8">
            <form class="space-y-6">
              <!-- Full Name Field -->
              <div>
                <label class="block text-sm font-medium mb-2">
                  {{ i18n.locale() === 'ar' ? 'الاسم الكامل' : 'Full Name' }}
                </label>
                <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
              </div>

              <!-- Email Field -->
              <div>
                <label class="block text-sm font-medium mb-2">
                  {{ i18n.locale() === 'ar' ? 'البريد الإلكتروني' : 'Email' }}
                </label>
                <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
              </div>

              <!-- Phone Field -->
              <div>
                <label class="block text-sm font-medium mb-2">
                  {{ i18n.locale() === 'ar' ? 'رقم الهاتف' : 'Phone Number' }}
                </label>
                <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
              </div>

              <!-- Password Field -->
              <div>
                <label class="block text-sm font-medium mb-2">
                  {{ i18n.locale() === 'ar' ? 'كلمة المرور' : 'Password' }}
                </label>
                <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
              </div>

              <!-- Confirm Password Field -->
              <div>
                <label class="block text-sm font-medium mb-2">
                  {{ i18n.locale() === 'ar' ? 'تأكيد كلمة المرور' : 'Confirm Password' }}
                </label>
                <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
              </div>

              <!-- Terms and Conditions -->
              <div class="flex items-start gap-2">
                <div class="w-5 h-5 bg-muted/30 rounded animate-pulse mt-0.5"></div>
                <span class="text-sm text-muted-foreground">
                  {{ i18n.locale() === 'ar'
                    ? 'أوافق على الشروط والأحكام وسياسة الخصوصية'
                    : 'I agree to the Terms and Conditions and Privacy Policy' }}
                </span>
              </div>

              <!-- Sign Up Button -->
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

              <!-- Social Sign Up -->
              <div class="grid grid-cols-2 gap-4">
                <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
                <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
              </div>
            </form>

            <!-- Sign In Link -->
            <div class="mt-6 text-center text-sm text-muted-foreground">
              {{ i18n.locale() === 'ar' ? 'لديك حساب بالفعل؟' : 'Already have an account?' }}
              <a routerLink="/signin" class="text-primary hover:underline font-medium">
                {{ i18n.locale() === 'ar' ? 'تسجيل الدخول' : 'Sign In' }}
              </a>
            </div>
          </ui-card>

          <!-- Coming Soon Message -->
          <div class="mt-8">
            <ui-card class="p-6 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
              <div class="flex items-center gap-4">
                <div class="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <svg class="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold mb-1">
                    {{ i18n.locale() === 'ar' ? 'التسجيل قريباً' : 'Registration Coming Soon' }}
                  </h3>
                  <p class="text-sm text-muted-foreground">
                    {{ i18n.locale() === 'ar'
                      ? 'نحن نعمل على إضافة نظام تسجيل آمن'
                      : 'We are working on adding a secure registration system' }}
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
export class SignupComponent implements OnInit {
  private readonly seo = inject(SeoService);
  readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.seo.updateTags({
      title: 'Sign Up - Araak Marketplace',
      description: 'Create your Araak account and start shopping today.',
      keywords: ['signup', 'register', 'create account', 'join'],
      type: 'website',
    });
  }
}

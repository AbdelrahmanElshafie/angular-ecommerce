import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { I18nService } from '../../services';
import { SeparatorComponent } from '../../../shared/ui/separator/separator.component';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink, SeparatorComponent],
  template: `
    <footer class="border-t bg-muted/30 mt-auto">
      <div class="container py-12">
        <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
          <!-- Brand -->
          <div class="space-y-4">
            <h3 class="text-lg font-bold">Araak</h3>
            <p class="text-sm text-muted-foreground">
              {{ i18n.locale() === 'ar'
                ? 'سوق متعدد الباعة الممتاز الخاص بك'
                : 'Your premium multivendor marketplace' }}
            </p>
          </div>

          <!-- Shop -->
          <div class="space-y-4">
            <h4 class="text-sm font-semibold">
              {{ i18n.locale() === 'ar' ? 'تسوق' : 'Shop' }}
            </h4>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/products" class="text-muted-foreground hover:text-foreground transition-colors">
                {{ i18n.locale() === 'ar' ? 'جميع المنتجات' : 'All Products' }}
              </a></li>
              <li><a routerLink="/vendors" class="text-muted-foreground hover:text-foreground transition-colors">
                {{ i18n.locale() === 'ar' ? 'الباعة' : 'Vendors' }}
              </a></li>
            </ul>
          </div>

          <!-- Account -->
          <div class="space-y-4">
            <h4 class="text-sm font-semibold">
              {{ i18n.locale() === 'ar' ? 'الحساب' : 'Account' }}
            </h4>
            <ul class="space-y-2 text-sm">
              <li><a routerLink="/profile" class="text-muted-foreground hover:text-foreground transition-colors">
                {{ i18n.locale() === 'ar' ? 'ملفي' : 'My Profile' }}
              </a></li>
              <li><a routerLink="/orders" class="text-muted-foreground hover:text-foreground transition-colors">
                {{ i18n.locale() === 'ar' ? 'طلباتي' : 'My Orders' }}
              </a></li>
              <li><a routerLink="/cart" class="text-muted-foreground hover:text-foreground transition-colors">
                {{ i18n.locale() === 'ar' ? 'عربة التسوق' : 'Shopping Cart' }}
              </a></li>
            </ul>
          </div>

          <!-- Help -->
          <div class="space-y-4">
            <h4 class="text-sm font-semibold">
              {{ i18n.locale() === 'ar' ? 'مساعدة' : 'Help' }}
            </h4>
            <ul class="space-y-2 text-sm">
              <li><a href="#" class="text-muted-foreground hover:text-foreground transition-colors">
                {{ i18n.locale() === 'ar' ? 'اتصل بنا' : 'Contact Us' }}
              </a></li>
              <li><a href="#" class="text-muted-foreground hover:text-foreground transition-colors">
                {{ i18n.locale() === 'ar' ? 'الشحن' : 'Shipping' }}
              </a></li>
              <li><a href="#" class="text-muted-foreground hover:text-foreground transition-colors">
                {{ i18n.locale() === 'ar' ? 'الإرجاع' : 'Returns' }}
              </a></li>
            </ul>
          </div>
        </div>

        <ui-separator class="my-8" />

        <div class="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© {{ currentYear }} Araak. {{ i18n.locale() === 'ar' ? 'كل الحقوق محفوظة.' : 'All rights reserved.' }}</p>
          <div class="flex gap-4">
            <a href="#" class="hover:text-foreground transition-colors">
              {{ i18n.locale() === 'ar' ? 'الخصوصية' : 'Privacy' }}
            </a>
            <a href="#" class="hover:text-foreground transition-colors">
              {{ i18n.locale() === 'ar' ? 'الشروط' : 'Terms' }}
            </a>
          </div>
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {
  readonly i18n = inject(I18nService);
  readonly currentYear = new Date().getFullYear();
}

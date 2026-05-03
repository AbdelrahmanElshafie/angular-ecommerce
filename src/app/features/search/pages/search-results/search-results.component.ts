import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute } from '@angular/router';
import { SeoService, I18nService } from '../../../../core/services';
import { ButtonComponent } from '../../../../shared/ui/button/button.component';
import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-search-results',
  standalone: true,
  imports: [CommonModule, RouterLink, ButtonComponent, CardComponent],
  template: `
    <div class="search-results-page">
      <div class="container py-12">
        <!-- Page Header -->
        <div class="mb-8">
          <div class="h-8 bg-muted/30 rounded w-64 mb-2 animate-pulse"></div>
          <div class="h-4 bg-muted/30 rounded w-96 animate-pulse"></div>
        </div>

        <!-- Search Bar -->
        <div class="mb-8">
          <ui-card class="p-6">
            <div class="flex gap-4">
              <div class="flex-1 h-12 bg-muted/30 rounded animate-pulse"></div>
              <div class="h-12 bg-muted/30 rounded w-32 animate-pulse"></div>
            </div>
          </ui-card>
        </div>

        <!-- Filters and Results -->
        <div class="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <!-- Filters Sidebar -->
          <aside class="lg:col-span-1">
            <ui-card class="p-6">
              <h3 class="text-lg font-semibold mb-6">
                {{ i18n.locale() === 'ar' ? 'تصفية النتائج' : 'Filter Results' }}
              </h3>

              <div class="space-y-6">
                <!-- Category Filter -->
                <div>
                  <div class="h-5 bg-muted/30 rounded w-32 mb-3 animate-pulse"></div>
                  <div class="space-y-2">
                    @for (item of [1, 2, 3, 4]; track item) {
                      <div class="flex items-center gap-2">
                        <div class="w-5 h-5 bg-muted/30 rounded animate-pulse"></div>
                        <div class="h-4 bg-muted/30 rounded flex-1 animate-pulse"></div>
                      </div>
                    }
                  </div>
                </div>

                <!-- Price Range Filter -->
                <div class="pt-6 border-t">
                  <div class="h-5 bg-muted/30 rounded w-32 mb-3 animate-pulse"></div>
                  <div class="space-y-3">
                    <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
                    <div class="h-12 bg-muted/30 rounded animate-pulse"></div>
                  </div>
                </div>

                <!-- Rating Filter -->
                <div class="pt-6 border-t">
                  <div class="h-5 bg-muted/30 rounded w-32 mb-3 animate-pulse"></div>
                  <div class="space-y-2">
                    @for (item of [1, 2, 3]; track item) {
                      <div class="flex items-center gap-2">
                        <div class="w-5 h-5 bg-muted/30 rounded animate-pulse"></div>
                        <div class="h-4 bg-muted/30 rounded flex-1 animate-pulse"></div>
                      </div>
                    }
                  </div>
                </div>
              </div>
            </ui-card>
          </aside>

          <!-- Search Results -->
          <div class="lg:col-span-3">
            <!-- Results Header -->
            <div class="flex items-center justify-between mb-6">
              <div class="h-5 bg-muted/30 rounded w-48 animate-pulse"></div>
              <div class="flex items-center gap-4">
                <span class="text-sm text-muted-foreground">
                  {{ i18n.locale() === 'ar' ? 'ترتيب حسب:' : 'Sort by:' }}
                </span>
                <div class="h-10 bg-muted/30 rounded w-48 animate-pulse"></div>
              </div>
            </div>

            <!-- Results Grid -->
            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 mb-8">
              @for (item of [1, 2, 3, 4, 5, 6, 7, 8, 9]; track item) {
                <ui-card class="overflow-hidden hover:shadow-lg transition-shadow">
                  <div class="aspect-square bg-muted/30 animate-pulse"></div>
                  <div class="p-4 space-y-3">
                    <div class="h-4 bg-muted/30 rounded animate-pulse"></div>
                    <div class="h-4 bg-muted/30 rounded w-2/3 animate-pulse"></div>
                    <div class="flex items-center justify-between">
                      <div class="h-6 bg-muted/30 rounded w-20 animate-pulse"></div>
                      <div class="h-4 bg-muted/30 rounded w-16 animate-pulse"></div>
                    </div>
                  </div>
                </ui-card>
              }
            </div>

            <!-- Pagination -->
            <div class="flex justify-center">
              <div class="flex gap-2">
                @for (page of [1, 2, 3, 4, 5]; track page) {
                  <div class="w-10 h-10 bg-muted/30 rounded animate-pulse"></div>
                }
              </div>
            </div>
          </div>
        </div>

        <!-- No Results Alternative View -->
        <div class="mt-12 text-center">
          <ui-card class="p-12 max-w-md mx-auto">
            <div class="w-20 h-20 bg-muted/30 rounded-full mx-auto mb-6 animate-pulse"></div>
            <h3 class="text-xl font-semibold mb-2">
              {{ i18n.locale() === 'ar' ? 'لا توجد نتائج' : 'No Results Found' }}
            </h3>
            <p class="text-muted-foreground mb-6">
              {{ i18n.locale() === 'ar'
                ? 'حاول تعديل البحث أو المرشحات'
                : 'Try adjusting your search or filters' }}
            </p>
            <div class="h-12 bg-muted/30 rounded w-48 mx-auto animate-pulse"></div>
          </ui-card>
        </div>

        <!-- Coming Soon Message -->
        <div class="mt-12 text-center">
          <ui-card class="p-8 max-w-md mx-auto bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20">
            <div class="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg class="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 class="text-xl font-semibold mb-2">
              {{ i18n.locale() === 'ar' ? 'البحث قريباً' : 'Search Coming Soon' }}
            </h3>
            <p class="text-muted-foreground">
              {{ i18n.locale() === 'ar'
                ? 'نحن نعمل على إضافة وظيفة البحث المتقدمة'
                : 'We are working on adding advanced search functionality' }}
            </p>
          </ui-card>
        </div>
      </div>
    </div>
  `,
})
export class SearchResultsComponent implements OnInit {
  private readonly seo = inject(SeoService);
  private readonly route = inject(ActivatedRoute);
  readonly i18n = inject(I18nService);

  ngOnInit(): void {
    this.seo.updateTags({
      title: 'Search Results - Araak Marketplace',
      description: 'Search results for products on Araak marketplace.',
      keywords: ['search', 'results', 'products', 'find'],
      type: 'website',
    });
  }
}

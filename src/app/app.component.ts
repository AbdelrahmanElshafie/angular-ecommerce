import { Component, OnInit, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

// Core services
import { ThemeService, I18nService, SeoService } from './core/services';

// Shared UI components
import { ToastContainerComponent } from './shared/ui/toast/toast-container.component';

// Core layout
import { HeaderComponent } from './core/layout/header/header.component';
import { FooterComponent } from './core/layout/footer/footer.component';

// Animations
import { routeTransition } from './shared/animations';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, ToastContainerComponent, HeaderComponent, FooterComponent],
  template: `
    <div class="app-root min-h-screen bg-background text-foreground">
      <!-- Navigation Header -->
      <app-header />

      <!-- Main Content with Route Animation -->
      <main class="main-content">
        <router-outlet />
      </main>

      <!-- Footer -->
      <app-footer />

      <!-- Toast Notifications -->
      <ui-toast-container />
    </div>
  `,
  styles: [
    `
      .app-root {
        display: flex;
        flex-direction: column;
      }

      .main-content {
        flex: 1;
        min-height: calc(100vh - 64px - 200px); /* viewport - header - footer */
      }
    `,
  ],
  animations: [routeTransition],
})
export class AppComponent implements OnInit {
  private readonly themeService = inject(ThemeService);
  private readonly i18nService = inject(I18nService);
  private readonly seoService = inject(SeoService);

  ngOnInit(): void {
    // Initialize services
    // Theme and i18n are already initialized in their constructors

    // Set default SEO tags
    this.seoService.updateTags({
      title: 'Araak - Premium Multivendor Marketplace',
      description: 'Discover unique products from trusted vendors on Araak.',
      keywords: ['ecommerce', 'marketplace', 'online shopping', 'vendors'],
      type: 'website',
    });

    // Add organization structured data
    this.seoService.addStructuredData(this.seoService.createOrganizationStructuredData());
  }
}

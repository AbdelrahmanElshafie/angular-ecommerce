import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

export interface SEOData {
  title?: string;
  description?: string;
  keywords?: string[];
  image?: string;
  type?: 'website' | 'article' | 'product';
  url?: string;
  author?: string;
}

@Injectable({
  providedIn: 'root',
})
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly router = inject(Router);

  private readonly defaultTitle = 'Araak - Premium Multivendor Marketplace';
  private readonly defaultDescription =
    'Discover unique products from trusted vendors on Araak, your premium multivendor marketplace.';
  private readonly defaultImage = '/assets/images/og-image.jpg';

  constructor() {
    // Update canonical URL on route changes
    this.router.events
      .pipe(filter((event): event is NavigationEnd => event instanceof NavigationEnd))
      .subscribe((event) => {
        this.updateCanonicalUrl(event.url);
      });
  }

  /**
   * Update all SEO meta tags
   */
  updateTags(data: SEOData): void {
    const title = data.title ? `${data.title} | Araak` : this.defaultTitle;
    const description = data.description || this.defaultDescription;
    const image = data.image || this.defaultImage;
    const type = data.type || 'website';
    const url = data.url || this.getCurrentUrl();

    // Update title
    this.title.setTitle(title);

    // Update standard meta tags
    this.meta.updateTag({ name: 'description', content: description });
    if (data.keywords) {
      this.meta.updateTag({ name: 'keywords', content: data.keywords.join(', ') });
    }
    if (data.author) {
      this.meta.updateTag({ name: 'author', content: data.author });
    }

    // Update Open Graph tags
    this.meta.updateTag({ property: 'og:title', content: title });
    this.meta.updateTag({ property: 'og:description', content: description });
    this.meta.updateTag({ property: 'og:image', content: image });
    this.meta.updateTag({ property: 'og:type', content: type });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:site_name', content: 'Araak' });

    // Update Twitter Card tags
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: title });
    this.meta.updateTag({ name: 'twitter:description', content: description });
    this.meta.updateTag({ name: 'twitter:image', content: image });
  }

  /**
   * Generate JSON-LD structured data script
   */
  addStructuredData(data: any): void {
    let script = document.querySelector('script[type="application/ld+json"]');

    if (!script) {
      script = document.createElement('script');
      script.setAttribute('type', 'application/ld+json');
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(data);
  }

  /**
   * Create Product structured data
   */
  createProductStructuredData(product: {
    name: string;
    description: string;
    image: string[];
    brand: string;
    price: number;
    currency: string;
    availability: 'InStock' | 'OutOfStock';
    rating?: { average: number; count: number };
  }): any {
    const structuredData: any = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      image: product.image,
      brand: {
        '@type': 'Brand',
        name: product.brand,
      },
      offers: {
        '@type': 'Offer',
        price: product.price,
        priceCurrency: product.currency,
        availability: `https://schema.org/${product.availability}`,
        url: this.getCurrentUrl(),
      },
    };

    if (product.rating) {
      structuredData.aggregateRating = {
        '@type': 'AggregateRating',
        ratingValue: product.rating.average,
        reviewCount: product.rating.count,
      };
    }

    return structuredData;
  }

  /**
   * Create BreadcrumbList structured data
   */
  createBreadcrumbStructuredData(items: { name: string; url: string }[]): any {
    return {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: items.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.url,
      })),
    };
  }

  /**
   * Create Organization structured data
   */
  createOrganizationStructuredData(): any {
    return {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Araak',
      url: 'https://araak.com',
      logo: 'https://araak.com/assets/images/logo.png',
      description: this.defaultDescription,
      sameAs: [
        'https://facebook.com/araak',
        'https://twitter.com/araak',
        'https://instagram.com/araak',
      ],
    };
  }

  /**
   * Update canonical URL
   */
  private updateCanonicalUrl(url: string): void {
    const canonicalUrl = this.getBaseUrl() + url;

    let link: HTMLLinkElement | null = document.querySelector('link[rel="canonical"]');

    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }

    link.setAttribute('href', canonicalUrl);
  }

  /**
   * Get current full URL
   */
  private getCurrentUrl(): string {
    return this.getBaseUrl() + this.router.url;
  }

  /**
   * Get base URL
   */
  private getBaseUrl(): string {
    if (typeof window !== 'undefined') {
      return `${window.location.protocol}//${window.location.host}`;
    }
    return 'https://araak.com'; // Fallback for SSR
  }
}

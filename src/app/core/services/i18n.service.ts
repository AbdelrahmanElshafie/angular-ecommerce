import { Injectable, signal, effect, PLATFORM_ID } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { inject } from '@angular/core';

export type Locale = 'en' | 'ar';
export type Direction = 'ltr' | 'rtl';

@Injectable({
  providedIn: 'root',
})
export class I18nService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly STORAGE_KEY = 'araak_locale';

  // Signals for reactive state
  readonly locale = signal<Locale>(this.getInitialLocale());
  readonly direction = signal<Direction>(this.getDirection(this.locale()));

  constructor() {
    // Only run effects in browser
    if (this.isBrowser) {
      // Update direction and document attributes when locale changes
      effect(() => {
        const currentLocale = this.locale();
        const currentDirection = this.getDirection(currentLocale);

        this.direction.set(currentDirection);
        this.updateDocumentAttributes(currentLocale, currentDirection);
        this.saveLocale(currentLocale);
      });
    }
  }

  /**
   * Set the current locale
   */
  setLocale(locale: Locale): void {
    this.locale.set(locale);
  }

  /**
   * Toggle between English and Arabic
   */
  toggleLocale(): void {
    const newLocale = this.locale() === 'en' ? 'ar' : 'en';
    this.setLocale(newLocale);
  }

  /**
   * Get localized string from an object
   */
  getLocalized<T extends { en: string; ar?: string }>(obj: T): string {
    return obj[this.locale()] || obj.en;
  }

  /**
   * Format number according to locale
   */
  formatNumber(value: number, options?: Intl.NumberFormatOptions): string {
    return new Intl.NumberFormat(this.getLocaleCode(), options).format(value);
  }

  /**
   * Format currency according to locale
   */
  formatCurrency(amount: number, currency: string = 'USD'): string {
    return new Intl.NumberFormat(this.getLocaleCode(), {
      style: 'currency',
      currency,
    }).format(amount);
  }

  /**
   * Format date according to locale
   */
  formatDate(date: Date | string, options?: Intl.DateTimeFormatOptions): string {
    const dateObj = typeof date === 'string' ? new Date(date) : date;
    return new Intl.DateTimeFormat(this.getLocaleCode(), options).format(dateObj);
  }

  /**
   * Get full locale code (e.g., 'en-US', 'ar-AE')
   */
  private getLocaleCode(): string {
    return this.locale() === 'ar' ? 'ar-AE' : 'en-US';
  }

  /**
   * Get text direction for locale
   */
  private getDirection(locale: Locale): Direction {
    return locale === 'ar' ? 'rtl' : 'ltr';
  }

  /**
   * Get initial locale from storage or browser
   */
  private getInitialLocale(): Locale {
    if (!this.isBrowser) {
      return 'en'; // Default for SSR
    }

    // Check localStorage
    const stored = localStorage.getItem(this.STORAGE_KEY) as Locale | null;
    if (stored && (stored === 'en' || stored === 'ar')) {
      return stored;
    }

    // Check browser language
    if (typeof navigator !== 'undefined') {
      const browserLang = navigator.language.split('-')[0];
      if (browserLang === 'ar') {
        return 'ar';
      }
    }

    return 'en';
  }

  /**
   * Save locale to localStorage
   */
  private saveLocale(locale: Locale): void {
    if (this.isBrowser) {
      localStorage.setItem(this.STORAGE_KEY, locale);
    }
  }

  /**
   * Update document attributes for RTL/LTR
   */
  private updateDocumentAttributes(locale: Locale, direction: Direction): void {
    if (this.isBrowser) {
      const html = this.document.documentElement;
      html.setAttribute('lang', locale);
      html.setAttribute('dir', direction);
    }
  }
}

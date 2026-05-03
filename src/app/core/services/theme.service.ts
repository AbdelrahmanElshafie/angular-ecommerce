import { Injectable, signal, effect, PLATFORM_ID, inject } from '@angular/core';
import { DOCUMENT, isPlatformBrowser } from '@angular/common';

export type Theme = 'light' | 'dark' | 'system';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly STORAGE_KEY = 'araak_theme';

  // Signals for reactive state
  readonly theme = signal<Theme>(this.getInitialTheme());
  readonly isDark = signal<boolean>(false);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      // Initialize theme
      this.applyTheme(this.theme());

      // Watch for theme changes
      effect(() => {
        const currentTheme = this.theme();
        this.applyTheme(currentTheme);
        this.saveTheme(currentTheme);
      });

      // Watch for system theme changes
      if (typeof window !== 'undefined' && window.matchMedia) {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        mediaQuery.addEventListener('change', (e) => {
          if (this.theme() === 'system') {
            this.updateIsDark(e.matches);
          }
        });
      }
    }
  }

  /**
   * Set theme
   */
  setTheme(theme: Theme): void {
    this.theme.set(theme);
  }

  /**
   * Toggle between light and dark
   */
  toggleTheme(): void {
    const newTheme = this.isDark() ? 'light' : 'dark';
    this.setTheme(newTheme);
  }

  /**
   * Apply theme to document
   */
  private applyTheme(theme: Theme): void {
    const html = this.document.documentElement;
    const shouldBeDark = this.shouldBeDark(theme);

    this.updateIsDark(shouldBeDark);

    if (shouldBeDark) {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }
  }

  /**
   * Determine if dark theme should be applied
   */
  private shouldBeDark(theme: Theme): boolean {
    if (theme === 'dark') return true;
    if (theme === 'light') return false;

    // System preference
    if (typeof window !== 'undefined' && window.matchMedia) {
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }

    return false;
  }

  /**
   * Update isDark signal
   */
  private updateIsDark(dark: boolean): void {
    this.isDark.set(dark);
  }

  /**
   * Get initial theme from storage or system
   */
  private getInitialTheme(): Theme {
    if (!isPlatformBrowser(this.platformId)) {
      return 'light';
    }

    const stored = localStorage.getItem(this.STORAGE_KEY) as Theme | null;
    if (stored && ['light', 'dark', 'system'].includes(stored)) {
      return stored;
    }

    return 'system';
  }

  /**
   * Save theme to localStorage
   */
  private saveTheme(theme: Theme): void {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.setItem(this.STORAGE_KEY, theme);
    }
  }
}

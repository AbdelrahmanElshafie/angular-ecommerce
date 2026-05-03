import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  type: ToastType;
  message: string;
  duration?: number;
}

@Injectable({
  providedIn: 'root',
})
export class ToastService {
  private readonly DEFAULT_DURATION = 5000;
  readonly toasts = signal<Toast[]>([]);

  /**
   * Show a toast message
   */
  show(type: ToastType, message: string, duration = this.DEFAULT_DURATION): void {
    const id = this.generateId();
    const toast: Toast = { id, type, message, duration };

    this.toasts.update((toasts) => [...toasts, toast]);

    if (duration > 0) {
      setTimeout(() => this.dismiss(id), duration);
    }
  }

  /**
   * Show success toast
   */
  success(message: string, duration?: number): void {
    this.show('success', message, duration);
  }

  /**
   * Show error toast
   */
  error(message: string, duration?: number): void {
    this.show('error', message, duration);
  }

  /**
   * Show warning toast
   */
  warning(message: string, duration?: number): void {
    this.show('warning', message, duration);
  }

  /**
   * Show info toast
   */
  info(message: string, duration?: number): void {
    this.show('info', message, duration);
  }

  /**
   * Dismiss a toast
   */
  dismiss(id: string): void {
    this.toasts.update((toasts) => toasts.filter((t) => t.id !== id));
  }

  /**
   * Dismiss all toasts
   */
  dismissAll(): void {
    this.toasts.set([]);
  }

  /**
   * Generate unique ID
   */
  private generateId(): string {
    return `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }
}

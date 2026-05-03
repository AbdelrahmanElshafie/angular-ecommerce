import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate } from '@angular/animations';
import { Subject, takeUntil } from 'rxjs';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration?: number;
}

@Component({
  selector: 'ui-toast-container',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './toast-container.component.html',
  styleUrls: ['./toast-container.component.css'],
  animations: [
    trigger('slideInRight', [
      transition(':enter', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('300ms ease-out', style({ transform: 'translateX(0)', opacity: 1 }))
      ]),
      transition(':leave', [
        animate('250ms ease-in', style({ transform: 'translateX(100%)', opacity: 0 }))
      ])
    ])
  ]
})
export class ToastContainerComponent implements OnInit, OnDestroy {
  toasts: Toast[] = [];
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    // Subscribe to toast service if you have one
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  removeToast(id: string): void {
    this.toasts = this.toasts.filter(toast => toast.id !== id);
  }

  addToast(toast: Toast): void {
    this.toasts.push(toast);

    if (toast.duration !== 0) {
      setTimeout(() => {
        this.removeToast(toast.id);
      }, toast.duration || 5000);
    }
  }

  getToastClasses(type: Toast['type']): string {
    const baseClasses = 'pointer-events-auto w-full max-w-sm overflow-hidden rounded-lg border shadow-lg';

    const typeClasses: Record<Toast['type'], string> = {
      success: 'bg-white border-green-200 dark:bg-gray-950 dark:border-green-800',
      error: 'bg-white border-red-200 dark:bg-gray-950 dark:border-red-800',
      warning: 'bg-white border-yellow-200 dark:bg-gray-950 dark:border-yellow-800',
      info: 'bg-white border-blue-200 dark:bg-gray-950 dark:border-blue-800'
    };

    return `${baseClasses} ${typeClasses[type]}`;
  }

  getIconClasses(type: Toast['type']): string {
    const typeClasses: Record<Toast['type'], string> = {
      success: 'text-green-600 dark:text-green-400',
      error: 'text-red-600 dark:text-red-400',
      warning: 'text-yellow-600 dark:text-yellow-400',
      info: 'text-blue-600 dark:text-blue-400'
    };

    return typeClasses[type];
  }

  getIcon(type: Toast['type']): string {
    const icons: Record<Toast['type'], string> = {
      success: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
      error: 'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z',
      warning: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
      info: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
    };

    return icons[type];
  }
}

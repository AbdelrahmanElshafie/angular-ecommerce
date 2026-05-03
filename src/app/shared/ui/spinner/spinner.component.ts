import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type SpinnerSize = 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'ui-spinner',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="containerClasses" role="status" [attr.aria-label]="label || 'Loading'">
      <svg
        [class]="spinnerClasses"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          class="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          stroke-width="4"
        ></circle>
        <path
          class="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        ></path>
      </svg>
      <span *ngIf="label" class="ml-2 text-sm text-gray-600 dark:text-gray-400">{{ label }}</span>
      <span class="sr-only">{{ label || 'Loading' }}</span>
    </div>
  `,
  styles: [`
    :host {
      display: inline-block;
    }
  `]
})
export class SpinnerComponent {
  @Input() size: SpinnerSize = 'md';
  @Input() label?: string;
  @Input() centered = false;

  get containerClasses(): string {
    return this.centered ? 'flex items-center justify-center' : 'inline-flex items-center';
  }

  get spinnerClasses(): string {
    const baseClasses = 'animate-spin text-gray-600 dark:text-gray-400';

    const sizeClasses: Record<SpinnerSize, string> = {
      sm: 'h-4 w-4',
      md: 'h-6 w-6',
      lg: 'h-8 w-8',
      xl: 'h-12 w-12'
    };

    return `${baseClasses} ${sizeClasses[this.size]}`;
  }
}

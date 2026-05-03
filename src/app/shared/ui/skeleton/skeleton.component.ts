import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type SkeletonVariant = 'text' | 'circle' | 'rectangle';

@Component({
  selector: 'ui-skeleton',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="skeletonClasses" [style.width]="width" [style.height]="height">
      <div class="shimmer"></div>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }

    .shimmer {
      width: 100%;
      height: 100%;
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(255, 255, 255, 0.4) 50%,
        transparent 100%
      );
      animation: shimmer 1.5s infinite;
    }

    .dark .shimmer {
      background: linear-gradient(
        90deg,
        transparent 0%,
        rgba(255, 255, 255, 0.1) 50%,
        transparent 100%
      );
    }

    @keyframes shimmer {
      0% {
        transform: translateX(-100%);
      }
      100% {
        transform: translateX(100%);
      }
    }
  `]
})
export class SkeletonComponent {
  @Input() variant: SkeletonVariant = 'rectangle';
  @Input() width?: string;
  @Input() height?: string;

  get skeletonClasses(): string {
    const baseClasses = 'animate-pulse bg-gray-200 dark:bg-gray-800 overflow-hidden relative';

    const variantClasses: Record<SkeletonVariant, string> = {
      text: 'h-4 rounded',
      circle: 'rounded-full',
      rectangle: 'rounded-md'
    };

    return `${baseClasses} ${variantClasses[this.variant]}`;
  }
}

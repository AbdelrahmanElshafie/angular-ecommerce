import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type AvatarSize = 'sm' | 'md' | 'lg' | 'xl';

@Component({
  selector: 'ui-avatar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './avatar.component.html',
  styleUrls: ['./avatar.component.css']
})
export class AvatarComponent {
  @Input() src?: string;
  @Input() alt = 'Avatar';
  @Input() fallback?: string;
  @Input() size: AvatarSize = 'md';

  imageError = false;

  get avatarClasses(): string {
    const baseClasses = 'relative flex shrink-0 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-800';

    const sizeClasses: Record<AvatarSize, string> = {
      sm: 'h-8 w-8',
      md: 'h-10 w-10',
      lg: 'h-12 w-12',
      xl: 'h-16 w-16'
    };

    return `${baseClasses} ${sizeClasses[this.size]}`;
  }

  get fallbackClasses(): string {
    const baseClasses = 'flex h-full w-full items-center justify-center bg-blue-100 text-blue-600 font-medium dark:bg-blue-900/20 dark:text-blue-400';

    const sizeClasses: Record<AvatarSize, string> = {
      sm: 'text-xs',
      md: 'text-sm',
      lg: 'text-base',
      xl: 'text-xl'
    };

    return `${baseClasses} ${sizeClasses[this.size]}`;
  }

  get fallbackText(): string {
    if (this.fallback) {
      return this.fallback.substring(0, 2).toUpperCase();
    }
    return this.alt.substring(0, 2).toUpperCase();
  }

  onImageError(): void {
    this.imageError = true;
  }
}

import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-separator',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      [class]="separatorClasses"
      role="separator"
      [attr.aria-orientation]="orientation"
    ></div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class SeparatorComponent {
  @Input() orientation: 'horizontal' | 'vertical' = 'horizontal';
  @Input() decorative = false;

  get separatorClasses(): string {
    const baseClasses = 'bg-gray-200 dark:bg-gray-800';

    const orientationClasses = this.orientation === 'horizontal'
      ? 'h-px w-full'
      : 'w-px h-full';

    return `${baseClasses} ${orientationClasses}`;
  }
}

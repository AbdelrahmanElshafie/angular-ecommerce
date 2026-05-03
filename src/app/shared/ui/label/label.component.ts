import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-label',
  standalone: true,
  imports: [CommonModule],
  template: `
    <label
      [for]="htmlFor"
      [class]="labelClasses"
    >
      <ng-content></ng-content>
      <span *ngIf="required" class="text-red-500 ml-1" aria-label="required">*</span>
    </label>
  `,
  styles: [`
    :host {
      display: inline-block;
    }
  `]
})
export class LabelComponent {
  @Input() htmlFor?: string;
  @Input() required = false;

  get labelClasses(): string {
    return 'text-sm font-medium text-gray-700 dark:text-gray-300 leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70';
  }
}

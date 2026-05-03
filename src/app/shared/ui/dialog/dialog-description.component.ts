import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-dialog-description',
  standalone: true,
  imports: [CommonModule],
  template: `
    <p class="text-sm text-gray-500 dark:text-gray-400">
      <ng-content></ng-content>
    </p>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class DialogDescriptionComponent {}

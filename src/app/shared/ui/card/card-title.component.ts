import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-card-title',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h3 class="text-2xl font-semibold leading-none tracking-tight text-gray-900 dark:text-gray-100">
      <ng-content></ng-content>
    </h3>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class CardTitleComponent {}

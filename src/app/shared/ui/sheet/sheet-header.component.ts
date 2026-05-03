import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-sheet-header',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex items-center justify-between border-b border-gray-200 p-6 dark:border-gray-800">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class SheetHeaderComponent {}

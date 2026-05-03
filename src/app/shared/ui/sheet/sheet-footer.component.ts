import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-sheet-footer',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex items-center gap-2 border-t border-gray-200 p-6 dark:border-gray-800">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class SheetFooterComponent {}

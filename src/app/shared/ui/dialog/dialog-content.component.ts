import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'ui-dialog-content',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="text-gray-600 dark:text-gray-400">
      <ng-content></ng-content>
    </div>
  `,
  styles: [`
    :host {
      display: block;
    }
  `]
})
export class DialogContentComponent {}

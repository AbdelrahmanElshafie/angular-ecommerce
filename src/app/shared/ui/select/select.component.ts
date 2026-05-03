import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, ReactiveFormsModule } from '@angular/forms';

export interface SelectOption {
  value: any;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'ui-select',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './select.component.html',
  styleUrls: ['./select.component.css'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true
    }
  ]
})
export class SelectComponent implements ControlValueAccessor {
  @Input() label?: string;
  @Input() placeholder = 'Select an option';
  @Input() options: SelectOption[] = [];
  @Input() error?: string;
  @Input() helperText?: string;
  @Input() disabled = false;
  @Input() required = false;
  @Input() id?: string;
  @Output() selectionChange = new EventEmitter<any>();

  value: any = null;
  isOpen = false;
  onChange: any = () => {};
  onTouched: any = () => {};

  get selectClasses(): string {
    const baseClasses = 'flex h-10 w-full items-center justify-between rounded-md border bg-white px-3 py-2 text-sm ring-offset-white focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-gray-950 dark:ring-offset-gray-950';

    const stateClasses = this.error
      ? 'border-red-500 focus:ring-red-500 dark:border-red-500'
      : 'border-gray-300 focus:ring-blue-600 dark:border-gray-700';

    return `${baseClasses} ${stateClasses}`;
  }

  get selectedOption(): SelectOption | undefined {
    return this.options.find(opt => opt.value === this.value);
  }

  get displayValue(): string {
    return this.selectedOption?.label || this.placeholder;
  }

  writeValue(value: any): void {
    this.value = value;
  }

  registerOnChange(fn: any): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: any): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }

  toggleDropdown(): void {
    if (!this.disabled) {
      this.isOpen = !this.isOpen;
      if (!this.isOpen) {
        this.onTouched();
      }
    }
  }

  selectOption(option: SelectOption): void {
    if (!option.disabled) {
      this.value = option.value;
      this.onChange(this.value);
      this.selectionChange.emit(this.value);
      this.isOpen = false;
      this.onTouched();
    }
  }

  onKeyDown(event: KeyboardEvent): void {
    if (event.key === 'Escape') {
      this.isOpen = false;
      this.onTouched();
    }
  }

  getOptionClasses(option: SelectOption): string {
    const baseClasses = 'relative flex cursor-pointer select-none items-center justify-between px-3 py-2 text-sm outline-none';

    if (option.disabled) {
      return `${baseClasses} cursor-not-allowed opacity-50`;
    }

    const selectedClasses = option.value === this.value
      ? 'bg-blue-50 text-blue-900 dark:bg-blue-900/20 dark:text-blue-100'
      : 'text-gray-900 hover:bg-gray-100 dark:text-gray-100 dark:hover:bg-gray-800';

    return `${baseClasses} ${selectedClasses}`;
  }
}

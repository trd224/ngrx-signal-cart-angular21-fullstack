import { Component, computed, input } from '@angular/core';
import { FieldState } from '@angular/forms/signals';

@Component({
  selector: 'app-form-errors',
  imports: [],
  templateUrl: './form-errors.html',
  styleUrl: './form-errors.scss',
})
export class FormErrors {
  readonly control = input.required<FieldState<unknown>>();
  readonly submitted = input.required<boolean>();

  protected readonly shouldShowError = computed(() => {
    const field = this.control();
    return (!field.valid() && field.touched()) || this.submitted();
  })
}

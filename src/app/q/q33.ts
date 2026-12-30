import { JsonPipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { AbstractControl, NonNullableFormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';

export function endAfterStart(group: AbstractControl): ValidationErrors | null {
  const { start, end } = group.value;
  return start && end && end < start ? { endBeforeStart: true } : null;
}

@Component({
  imports: [ReactiveFormsModule, JsonPipe],
  template: `
    <h1>Holiday of an agent</h1>
    <form class="cols" [formGroup]="holiday">
      <div class="card">
        <label>Start <input type="date" formControlName="start" /></label>
        <label>End <input type="date" formControlName="end" /></label>
        @if (holiday.hasError('endBeforeStart')) { <div class="note no">The end is before the start.</div> }
      </div>
      <div class="card"><h2>value</h2><p><code id="value">{{ holiday.value | json }}</code></p>
        <h2>getRawValue()</h2><p><code id="raw">{{ holiday.getRawValue() | json }}</code></p></div>
    </form>`,
})
export default class Q33 {
  protected readonly holiday = inject(NonNullableFormBuilder).group(
    {
      agent: [{ value: 'Ann', disabled: true }],
      start: ['', Validators.required],
      end: ['', Validators.required],
    },
    { validators: endAfterStart },      // on the group, because it needs both fields
  );
}

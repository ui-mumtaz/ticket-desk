import { HttpClient } from '@angular/common/http';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

interface Field { key: string; label: string; type: string; required?: boolean; options?: string[] }
const KNOWN = ['text', 'number', 'select'];

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <h1>The server decides the questions</h1>
    <div class="cols">
      <form class="card" [formGroup]="form()">
        @for (f of fields(); track f.key) {
          <label>{{ f.label }}
            @switch (f.type) {
              @case ('select') { <select [formControlName]="f.key">@for (o of f.options; track o) { <option>{{ o }}</option> }</select> }
              @case ('number') { <input type="number" [formControlName]="f.key" /> }
              @default { <input [formControlName]="f.key" /> }
            }
          </label>
        }
        <button class="main" [disabled]="form().invalid">Send</button>
      </form>
      <div class="card"><h2>From the server</h2><p>{{ all().length }} fields</p>
        <h2>Not allowed</h2>@for (f of refused(); track f.key) { <div class="note no">{{ f.key }}: type "{{ f.type }}"</div> }</div>
    </div>`,
})
export default class Q35 {
  protected readonly all = toSignal(inject(HttpClient).get<Field[]>('/api/form'), { initialValue: [] });
  protected readonly fields = computed(() => this.all().filter((f) => KNOWN.includes(f.type)));
  protected readonly refused = computed(() => this.all().filter((f) => !KNOWN.includes(f.type)));

  protected readonly form = computed(() => new FormGroup(Object.fromEntries(
    this.fields().map((f) => [f.key, new FormControl('', f.required ? Validators.required : null)]),
  )));
}

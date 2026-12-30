import { JsonPipe } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormField, email, form, required } from '@angular/forms/signals';

@Component({
  imports: [FormsModule, ReactiveFormsModule, FormField, JsonPipe],
  template: `
    <h1>One field, three kinds of forms</h1>
    <div class="cols three">
      <form class="card" #f="ngForm"><h2>Template-driven</h2>
        <label>Email <input name="email" [(ngModel)]="mail" required email /></label>
        <span class="chip" [class.ok]="f.valid">{{ f.valid ? 'valid' : 'invalid' }}</span></form>
      <form class="card" [formGroup]="reactive"><h2>Reactive</h2>
        <label>Email <input formControlName="email" /></label>
        <span class="chip" [class.ok]="reactive.valid">{{ reactive.valid ? 'valid' : 'invalid' }}</span></form>
      <form class="card"><h2>Signal Form</h2>
        <label>Email <input [formField]="ticket.email" /></label>
        <span class="chip" [class.ok]="ticket().valid()">{{ ticket().valid() ? 'valid' : 'invalid' }}</span>
        <p><code>{{ model() | json }}</code></p></form>
    </div>`,
})
export default class Q32 {
  // 1. Template-driven: the rules are in the template
  protected mail = '';

  // 2. Reactive: a tree of controls in the class
  protected readonly reactive = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
  });

  // 3. Signal Form: my own signal is the data, and the rules are next to it
  protected readonly model = signal({ email: '' });
  protected readonly ticket = form(this.model, (t) => {
    required(t.email);
    email(t.email);
  });
}

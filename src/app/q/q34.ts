import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { AsyncValidatorFn, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { catchError, map, of, switchMap, timer } from 'rxjs';
import { TicketApi } from '../features/tickets/ticket-api';

export function emailIsFree(api: TicketApi): AsyncValidatorFn {
  return (control) => timer(400).pipe(                       // wait, the user is still typing
    switchMap(() => api.emailExists(control.value)),
    map((exists) => (exists ? { taken: true } : null)),
    catchError(() => of({ checkFailed: true })),
  );
}

@Component({
  imports: [ReactiveFormsModule],
  template: `
    <h1>Is this email still free?</h1>
    <div class="card" style="max-width:620px">
      <label>Email <input [formControl]="email" /></label>
      <p>Status: <span class="chip" [class.ok]="status() === 'VALID'" [class.no]="status() === 'INVALID'">{{ status() }}</span></p>
      @if (email.hasError('taken')) { <div class="note no">This email is already in use.</div> }
      <button class="main" [disabled]="status() !== 'VALID'">Create the account</button>
    </div>`,
})
export default class Q34 {
  protected readonly email = new FormControl('', {
    nonNullable: true,
    validators: [Validators.required, Validators.email],     // first these
    asyncValidators: [emailIsFree(inject(TicketApi))],       // and only then the server
  });
  protected readonly status = toSignal(this.email.statusChanges, { initialValue: this.email.status });
}

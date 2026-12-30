import { Component, DestroyRef, inject, signal } from '@angular/core';
import { TicketApi } from '../features/tickets/ticket-api';

/** Our own inject function: a clock that stops with the component. */
export function injectClock() {
  const time = signal(new Date().toLocaleTimeString('en-GB'));
  const timer = setInterval(() => time.set(new Date().toLocaleTimeString('en-GB')), 1000);
  inject(DestroyRef).onDestroy(() => clearInterval(timer));
  return time.asReadonly();
}

@Component({
  template: `
    <h1>Where can I call inject?</h1>
    <div class="cols">
      <div class="card"><h2>In a field</h2><div class="big">{{ clock() }}</div></div>
      <div class="card"><h2>In a click</h2><button class="main" (click)="click()">Call inject</button>
        <p class="note no" style="margin-top:12px">{{ message() }}</p></div>
    </div>`,
})
export default class Q17 {
  protected readonly clock = injectClock();     // a field: works
  protected readonly message = signal('');

  protected click() {
    try { inject(TicketApi); }                  // a click: too late
    catch (error) { this.message.set(String(error).slice(0, 110)); }
  }
}

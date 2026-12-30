import { Component, inject, signal } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { catchError, debounceTime, distinctUntilChanged, of, scan, switchMap } from 'rxjs';
import { TicketApi } from '../features/tickets/ticket-api';

@Component({
  template: `
    <h1>Search: a signal in, a signal out</h1>
    <div class="cols">
      <div class="card"><label>Search <input #box (input)="query.set(box.value)" /></label>
        @for (r of results(); track r) { <p>{{ r }}</p> }</div>
      <div class="card"><h2>Set the signal three times at once</h2>
        <button class="main" (click)="three()">Set 1, 2, 3</button>
        <div class="big" id="seen">{{ seen().join(', ') }}</div>the observable saw this</div>
    </div>`,
})
export default class Q31 {
  private readonly api = inject(TicketApi);
  protected readonly query = signal('');

  protected readonly results = toSignal(
    toObservable(this.query).pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((q) => (q ? this.api.search(q).pipe(catchError(() => of([]))) : of([]))),
    ),
    { initialValue: [] },
  );

  private readonly number = signal(0);
  protected readonly seen = toSignal(toObservable(this.number).pipe(scan((all, n) => [...all, n], [] as number[])), { initialValue: [] });
  protected three() { this.number.set(1); this.number.set(2); this.number.set(3); }
}

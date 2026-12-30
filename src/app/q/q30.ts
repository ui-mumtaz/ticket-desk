import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { Subject, catchError, of, retry, shareReplay, switchMap, timer } from 'rxjs';
import { TicketApi } from '../features/tickets/ticket-api';

@Component({
  template: `
    <h1>Errors in a stream</h1>
    <div class="row bar">@for (q of ['mail', 'crash', 'phone']; track q) { <button class="main" (click)="search$.next(q)">Search {{ q }}</button> }
      <button (click)="busy()">Busy server</button><button (click)="three()">Three listeners</button></div>
    <div class="cols">
      <div class="card"><h2>catchError outside</h2><div class="big" id="out">{{ outside() }}</div></div>
      <div class="card"><h2>catchError inside</h2><div class="big" id="in">{{ inside() }}</div></div>
    </div><p class="big" id="state">{{ state() }}</p>`,
})
export default class Q30 {
  private readonly api = inject(TicketApi);
  private readonly http = inject(HttpClient);
  protected readonly search$ = new Subject<string>();
  protected readonly outside = signal('...');
  protected readonly inside = signal('...');
  protected readonly state = signal('');

  constructor() {
    this.search$.pipe(
      switchMap((q) => this.api.search(q)),
      catchError(() => of(['error, and the stream has ended'])),
    ).subscribe((r) => this.outside.set(r[0]));

    this.search$.pipe(
      switchMap((q) => this.api.search(q).pipe(catchError(() => of(['error, please try again'])))),
    ).subscribe((r) => this.inside.set(r[0]));
  }

  protected busy() {        // the server says "busy" two times
    this.http.get<string>('/api/busy').pipe(
      retry({ count: 2, delay: (_, n) => timer(n * 400) }),
    ).subscribe((text) => this.state.set(text));
  }

  protected three() {
    const names$ = this.http.get<string[]>('/api/agents').pipe(shareReplay({ bufferSize: 1, refCount: true }));
    for (let i = 1; i <= 3; i++) names$.subscribe(() => this.state.set(`${i} listeners have the names`));
  }
}

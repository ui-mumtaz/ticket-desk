import { Component, signal } from '@angular/core';
import { Subject, combineLatest, forkJoin, withLatestFrom } from 'rxjs';

@Component({
  template: `
    <h1>Three ways to combine two streams</h1>
    <div class="row bar">
      <button class="main" (click)="ticket$.next('T' + (t = t + 1))">New ticket</button>
      <button class="main" (click)="filter$.next('F' + (f = f + 1))">New filter</button>
      <button (click)="ticket$.complete()">Tickets end</button>
      <button (click)="filter$.complete()">Filter ends</button>
    </div>
    @for (x of [['combineLatest', combine()], ['withLatestFrom', latest()], ['forkJoin', fork()]]; track x[0]) {
      <div class="card row" style="margin-bottom:10px;min-height:72px"><b style="width:170px">{{ x[0] }}</b>
        @for (v of x[1]; track $index) { <span class="chip">{{ v }}</span> }</div>
    }`,
})
export default class Q29 {
  protected t = 0;
  protected f = 0;
  protected readonly ticket$ = new Subject<string>();
  protected readonly filter$ = new Subject<string>();
  protected readonly combine = signal<string[]>([]);
  protected readonly latest = signal<string[]>([]);
  protected readonly fork = signal<string[]>([]);

  constructor() {
    const show = (to: typeof this.fork) => (pair: string[]) => to.update((l) => [...l, pair.join(' ')]);
    combineLatest([this.ticket$, this.filter$]).subscribe(show(this.combine));
    this.ticket$.pipe(withLatestFrom(this.filter$)).subscribe(show(this.latest));
    forkJoin([this.ticket$, this.filter$]).subscribe(show(this.fork));
  }
}

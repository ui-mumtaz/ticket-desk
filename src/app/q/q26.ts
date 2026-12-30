import { Component, signal } from '@angular/core';
import { Observable, Subject, concatMap, exhaustMap, mergeMap, switchMap } from 'rxjs';

@Component({
  template: `
    <h1>Three quick clicks</h1>
    <div class="bar"><button class="main" (click)="click$.next(count = count + 1)">Save</button></div>
    @for (lane of lanes; track lane.name) {
      <div class="card row" style="margin-bottom:10px;padding:10px 20px"><b style="width:130px">{{ lane.name }}</b>
        @for (c of lane.log(); track $index) { <span class="chip" [class.no]="c.includes('stop')" [class.ok]="c.includes('done')">{{ c }}</span> }
      </div>
    }`,
})
export default class Q26 {
  protected count = 0;
  protected readonly click$ = new Subject<number>();
  protected readonly lanes = ['switchMap', 'mergeMap', 'concatMap', 'exhaustMap'].map((name) => ({ name, log: signal<string[]>([]) }));

  constructor() {
    const [a, b, c, d] = this.lanes.map((lane) => (n: number) => this.request(n, lane.log));
    this.click$.pipe(switchMap(a)).subscribe();    // stop the old one
    this.click$.pipe(mergeMap(b)).subscribe();     // all at the same time
    this.click$.pipe(concatMap(c)).subscribe();    // one after another
    this.click$.pipe(exhaustMap(d)).subscribe();   // ignore, while busy
  }

  /** A request that needs one second, and tells us what happens to it. */
  private request(n: number, log: (typeof this.lanes)[0]['log']) {
    const add = (text: string) => log.update((l) => [...l, `${n} ${text}`]);
    return new Observable<void>((out) => {
      let done = false;
      add('start');
      const timer = setTimeout(() => { done = true; add('done'); out.complete(); }, 1000);
      return () => { clearTimeout(timer); if (!done) add('stop'); };
    });
  }
}

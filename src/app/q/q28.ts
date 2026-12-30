import { Component, signal } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { Observable } from 'rxjs';

const alive = { plain: signal(0), until: signal(0), toSignal: signal(0) };
/** A stream that never ends. It counts who is still listening. */
const live = (n: keyof typeof alive) => new Observable<number>(() => {
  alive[n].update((x) => x + 1);
  return () => alive[n].update((x) => x - 1);
});

@Component({ selector: 'app-live', template: `<span class="chip ok">Live status is open</span>` })
export class Live {
  private readonly plain = live('plain').subscribe();                       // the leak
  private readonly until = live('until').pipe(takeUntilDestroyed()).subscribe();
  private readonly status = toSignal(live('toSignal'));
}

@Component({
  imports: [Live],
  template: `
    <h1>Open and close a small window</h1>
    <div class="row bar" style="min-height:50px"><button class="main" (click)="open.set(!open())">{{ open() ? 'Close' : 'Open' }}</button>
      @if (open()) { <app-live /> }</div>
    <div class="cols three">
      <div class="card"><h2>subscribe only</h2><div class="big">{{ alive.plain() }}</div>still listening</div>
      <div class="card"><h2>takeUntilDestroyed</h2><div class="big">{{ alive.until() }}</div>still listening</div>
      <div class="card"><h2>toSignal</h2><div class="big">{{ alive.toSignal() }}</div>still listening</div>
    </div>`,
})
export default class Q28 {
  protected readonly alive = alive;
  protected readonly open = signal(false);
}

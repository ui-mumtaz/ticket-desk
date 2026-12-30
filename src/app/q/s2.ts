import { Component, DestroyRef, inject, signal } from '@angular/core';

const handled = { bug: signal(0), good: signal(0) };

@Component({ selector: 'app-board', template: `<span class="chip ok">The board is open. Press a key.</span>` })
export class Board {
  constructor() {
    // Bug: nobody removes this listener
    window.addEventListener('keydown', () => handled.bug.update((n) => n + 1));

    // Solution: it goes away together with the component
    const onKey = () => handled.good.update((n) => n + 1);
    window.addEventListener('keydown', onKey);
    inject(DestroyRef).onDestroy(() => window.removeEventListener('keydown', onKey));
  }
}

@Component({
  imports: [Board],
  template: `
    <h1>The page gets slower with every visit</h1>
    <div class="row bar" style="min-height:50px"><button class="main" (click)="visits.set(visits() + 1); open.set(true)">Visit the board</button>
      <button (click)="open.set(false)">Leave</button><button (click)="reset()">Counters to zero</button> {{ visits() }} visits
      @if (open()) { <app-board /> }</div>
    <div class="cols">
      <div class="card"><h2>With the bug</h2><div class="big">{{ handled.bug() }}</div>times handled</div>
      <div class="card"><h2>Solved</h2><div class="big">{{ handled.good() }}</div>times handled</div>
    </div>`,
})
export default class S2 {
  protected readonly handled = handled;
  protected readonly open = signal(false);
  protected readonly visits = signal(0);
  protected reset() { handled.bug.set(0); handled.good.set(0); }
}

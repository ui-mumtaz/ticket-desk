import { Component, computed, linkedSignal, signal } from '@angular/core';
import { Truth } from '../shared/truth';

@Component({
  imports: [Truth],
  template: `
    <h1>Signals: hours on tickets</h1>
    <div class="row bar">
      <button class="main" (click)="add(3)">Add 3 hours</button>
      <button (click)="agent.set('Bob')">Change the agent</button>
      <button (click)="best.set(1)">Choose 1 hour</button>
      <span class="chip">{{ agent() }}</span>
    </div>
    <div class="cols three">
      <div class="card"><h2>signal</h2><div class="big">{{ hours().join(' + ') }}</div></div>
      <div class="card"><h2>computed</h2><div class="big" id="total">{{ total() }}</div>ran <app-truth id="runs" [read]="readRuns" /> times</div>
      <div class="card"><h2>linkedSignal</h2><div class="big" id="best">{{ best() }}</div>selected value</div>
    </div>`,
})
export default class Q05 {
  protected readonly agent = signal('Ann');
  protected readonly hours = signal([2, 1]);

  protected readonly total = computed(() => {
    this.runs++;
    return this.hours().reduce((sum, h) => sum + h, 0);
  });

  // Can be changed by the user, but starts again when the list changes
  protected readonly best = linkedSignal(() => Math.max(...this.hours()));

  private runs = 0;
  protected readonly readRuns = () => this.runs;

  protected add(h: number) {
    this.hours.update((list) => [...list, h]);   // a new array
  }
}

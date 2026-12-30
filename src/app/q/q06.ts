import { Component, DestroyRef, afterNextRender, inject, input, signal } from '@angular/core';
import { Lines } from '../shared/lines';

const log: string[] = [];

@Component({ selector: 'app-clock', template: `<span class="chip">Ticket {{ id() }}</span>` })
export class Clock {
  readonly id = input.required<number>();

  constructor() {
    log.push('constructor');
    afterNextRender(() => log.push('afterNextRender: the element is on the page'));
    inject(DestroyRef).onDestroy(() => log.push('DestroyRef: clean up'));
  }
  ngOnChanges() { log.push(`ngOnChanges: id is ${this.id()}`); }
  ngOnInit() { log.push('ngOnInit: inputs are ready'); }
  ngAfterContentInit() { log.push('ngAfterContentInit'); }
  ngAfterViewInit() { log.push('ngAfterViewInit: my own view is ready'); }
  ngOnDestroy() { log.push('ngOnDestroy'); }
}

@Component({
  imports: [Clock, Lines],
  template: `
    <h1>The life of a component</h1>
    <div class="row bar">
      <button class="main" (click)="show.set(true)">Create</button>
      <button (click)="id.set(2)">Change the input</button>
      <button (click)="show.set(false)">Remove</button>
      @if (show()) { <app-clock [id]="id()" /> }
    </div>
    <div class="card"><app-lines [of]="log" /></div>`,
})
export default class Q06 {
  protected readonly log = log;
  protected readonly show = signal(false);
  protected readonly id = signal(1);
  constructor() { log.length = 0; }
}

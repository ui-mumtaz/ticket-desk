import { Component, input, signal } from '@angular/core';
import { TICKETS, Ticket } from '../features/tickets/ticket';

@Component({
  selector: 'app-line',
  template: `<div class="row bar"><button (click)="open.set(!open())">{{ open() ? '-' : '+' }}</button><b>{{ ticket().title }}</b>
    @if (open()) { <span class="chip">details are open</span> }</div>`,
})
export class Line {
  readonly ticket = input.required<Ticket>();
  protected readonly open = signal(false);       // lives only in this row
}

@Component({
  imports: [Line],
  template: `
    <h1>Sort the list</h1>
    <div class="bar"><button class="main" (click)="turn()">Newest first</button></div>
    <div class="cols">
      <div class="card" id="index"><h2>track $index</h2>@for (t of list(); track $index) { <app-line [ticket]="t" /> }</div>
      <div class="card" id="byid"><h2>track t.id</h2>@for (t of list(); track t.id) { <app-line [ticket]="t" /> } @empty { No tickets }</div>
    </div>`,
})
export default class Q38 {
  protected readonly list = signal(TICKETS);
  protected turn() { this.list.update((l) => [...l].reverse()); }
}

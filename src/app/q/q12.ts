import { Component, input, signal } from '@angular/core';
import { TICKETS } from '../features/tickets/ticket';
import { TicketRow } from '../features/tickets/ticket-row';

@Component({ selector: 'app-early', template: `<div class="note no">{{ message }}</div>` })
export class Early {
  readonly id = input.required<number>();
  protected message = '';

  constructor() {
    try { this.read(); }                 // too early: the parent has not set it yet
    catch (error) { this.message = String(error).slice(0, 120); }
  }
  private read() { return this.id(); }
}

@Component({
  imports: [TicketRow, Early],
  template: `
    <h1>{{ open().length }} open tickets</h1>
    <div class="card bar">
      @for (t of open(); track t.id) { <app-ticket-row [ticket]="t" (done)="close($event)" /> }
    </div>
    <app-early [id]="1" />`,
})
export default class Q12 {
  protected readonly open = signal(TICKETS);
  protected close(id: number) { this.open.update((list) => list.filter((t) => t.id !== id)); }
}

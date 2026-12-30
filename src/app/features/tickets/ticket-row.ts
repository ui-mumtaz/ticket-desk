import { Component, booleanAttribute, computed, input, output } from '@angular/core';
import { Ticket } from './ticket';

@Component({
  selector: 'app-ticket-row',
  template: `
    <div class="row bar">
      <b style="min-width:250px">{{ label() }}</b>
      @if (!compact()) { <span class="muted">{{ ticket().hours }} hours</span> }
      <button (click)="done.emit(ticket().id)">Close</button>
    </div>`,
})
export class TicketRow {
  readonly ticket = input.required<Ticket>();
  readonly compact = input(false, { transform: booleanAttribute });
  readonly done = output<number>();
  protected readonly label = computed(() => `#${this.ticket().id} ${this.ticket().title}`);
}

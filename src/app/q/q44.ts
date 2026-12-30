import { httpResource } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { Ticket } from '../features/tickets/ticket';

@Component({
  template: `
    <h1>Ticket {{ id() }}</h1>
    <div class="row bar"><button class="main" (click)="id.set(id() + 1)">Next</button><button (click)="id.set(99)">Ticket 99</button></div>
    <div class="card" style="min-height:160px">
      @if (ticket.isLoading()) { <div class="skeleton"></div> }
      @else if (ticket.error()) { <div class="note no bar">Not found.</div><button (click)="ticket.reload()">Try again</button> }
      @else if (ticket.hasValue()) { <div class="big">{{ ticket.value().title }}</div> }
    </div>`,
})
export default class Q44 {
  protected readonly id = signal(1);
  protected readonly ticket = httpResource<Ticket>(() => `/api/tickets/${this.id()}`);
}

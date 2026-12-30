import { httpResource } from '@angular/common/http';
import { Component, inject, input } from '@angular/core';
import { RedirectCommand, ResolveFn, Router, RouterLink, Routes } from '@angular/router';
import { catchError, of } from 'rxjs';
import { Ticket } from '../features/tickets/ticket';
import { TicketApi } from '../features/tickets/ticket-api';

export const ticketResolver: ResolveFn<Ticket> = (route) => {
  const home = new RedirectCommand(inject(Router).parseUrl('/not-found'));
  return inject(TicketApi).get(Number(route.paramMap.get('id'))).pipe(catchError(() => of(home)));
};

@Component({ template: `<h1>With a resolver</h1><div class="card big">{{ ticket().title }}</div>` })
export class WithResolver {
  readonly ticket = input.required<Ticket>();
}

@Component({
  template: `<h1>Page first, data later</h1>
    @if (ticket.hasValue()) { <div class="card big">{{ ticket.value().title }}</div> }
    @else if (ticket.error()) { <div class="note no">This ticket does not exist.</div> }
    @else { <div class="skeleton"></div> }`,
})
export class PageFirst {
  readonly id = input.required<string>();
  protected readonly ticket = httpResource<Ticket>(() => `/api/tickets/${this.id()}`);
}

@Component({
  imports: [RouterLink],
  template: `<h1>The server needs 1.5 seconds</h1>
    <div class="row"><a class="link" routerLink="resolver/1">Open with a resolver</a>
      <a class="link" routerLink="page/1">Open the page first</a>
      <a class="link" routerLink="resolver/99">A ticket that does not exist</a></div>`,
})
export class Menu {}

export default [
  { path: '', component: Menu },
  { path: 'resolver/:id', component: WithResolver, resolve: { ticket: ticketResolver } },
  { path: 'page/:id', component: PageFirst },
] satisfies Routes;

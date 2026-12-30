import { Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Selection } from '../features/tickets/selection';
import { TICKETS } from '../features/tickets/ticket';

@Component({ selector: 'app-badge', template: `<span class="chip">{{ selection.count() }} selected</span>` })
export class Badge {
  protected readonly selection = inject(Selection);
}

@Component({
  selector: 'app-list',
  template: `
    @for (t of tickets; track t.id) {
      <label class="check"><input type="checkbox" [checked]="selection.has(t.id)" (change)="selection.toggle(t.id)" />{{ t.title }}</label>
    }`,
})
export class List {
  protected readonly selection = inject(Selection);
  protected readonly tickets = TICKETS;
}

@Component({
  imports: [Badge, List, RouterLink],
  template: `
    <h1>Two components that do not know each other</h1>
    <div class="cols bar">
      <div class="card"><h2>Toolbar</h2><app-badge /></div>
      <div class="card"><h2>List</h2><app-list /></div>
    </div>
    <div class="card row">Filter in the URL:
      <a class="link" [routerLink]="[]" [queryParams]="{ status: 'open' }">open</a>
      <a class="link" [routerLink]="[]" [queryParams]="{ status: 'closed' }">closed</a>
      <span class="chip" id="status">{{ status() ?? 'all' }}</span></div>`,
})
export default class Q14 {
  readonly status = input<string>();
}

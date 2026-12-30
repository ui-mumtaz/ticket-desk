import { Component, inject } from '@angular/core';
import { Auth } from '../core/auth';
import { TICKETS } from '../features/tickets/ticket';
import { HasRole } from '../shared/has-role';
import { Hot } from '../shared/hot';

@Component({
  imports: [HasRole, Hot],
  template: `
    <h1>Two directives of our own</h1>
    <div class="row bar">
      <button class="main" (click)="auth.roles.set(['admin'])">I am an admin</button>
      <button (click)="auth.roles.set(['agent'])">I am an agent</button>
      <span class="chip">{{ auth.roles()[0] }}</span>
    </div>
    @for (t of tickets; track t.id) {
      <div class="card row bar" [appHot]="t.hours">
        <b>{{ t.title }}</b> {{ t.hours }} hours
        <button *appHasRole="'admin'">Delete</button>
      </div>
    }`,
})
export default class Q07 {
  protected readonly auth = inject(Auth);
  protected readonly tickets = TICKETS;
}

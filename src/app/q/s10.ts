import { Component, Service, ViewContainerRef, inject, signal } from '@angular/core';

@Service({ autoProvided: false })
export class TicketStore { readonly name = 'the store'; }

@Component({ selector: 'app-details', template: `<span class="chip ok">Details found {{ store.name }}</span>` })
export class Details { protected readonly store = inject(TicketStore); }

@Component({ selector: 'app-overview', providers: [TicketStore], template: `<span class="chip">Overview provides the store</span>` })
export class Overview {}

@Component({
  selector: 'app-ticket-area',
  imports: [Overview, Details],
  providers: [TicketStore],            // Solution: a common parent
  template: `<app-overview /> <app-details />`,
})
export class TicketArea {}

@Component({
  imports: [Overview, TicketArea],
  template: `
    <h1>No provider for the store</h1>
    <div class="card bar"><app-overview /> <button (click)="add()">Add the details as a neighbor</button></div>
    <div class="note no bar" id="err">{{ error() }}</div>
    <div class="card"><h2>Solved, with a common parent</h2><app-ticket-area /></div>`,
})
export default class S10 {
  private readonly place = inject(ViewContainerRef);
  protected readonly error = signal('');
  protected add() {
    try { this.place.createComponent(Details); } catch (e) { this.error.set(String(e).slice(0, 160)); }
  }
}

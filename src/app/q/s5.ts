import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, inject, signal } from '@angular/core';
import { Ticket } from '../features/tickets/ticket';

@Component({
  template: `
    <h1>50,000 tickets</h1>
    <div class="row bar"><button (click)="load('all')">Load everything</button>
      <button class="main" (click)="load('page')">Load page {{ page() }}</button><button (click)="page.set(page() + 1); load('page')">Next page</button></div>
    <div class="row bar"><span class="chip" id="size">{{ size() }}</span><span class="chip" id="ms">{{ time() }}</span><span class="chip" id="nodes">{{ nodes() }}</span></div>
    <div class="card" style="height:300px;overflow:auto"><table>
      @for (t of rows(); track t.id) { <tr><td>{{ t.id }}</td><td>{{ t.title }}</td><td>{{ t.status }}</td></tr> }
    </table></div>`,
})
export default class S5 {
  private readonly http = inject(HttpClient);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  protected readonly page = signal(1);
  protected readonly rows = signal<Ticket[]>([]);
  protected readonly size = signal('size');
  protected readonly time = signal('time');
  protected readonly nodes = signal('elements');

  protected load(what: 'all' | 'page') {
    const start = performance.now();
    const url = what === 'all' ? '/api/rows' : `/api/rows?page=${this.page()}&size=50`;
    this.http.get(url, { responseType: 'text' }).subscribe((text) => {
      this.rows.set(JSON.parse(text));
      requestAnimationFrame(() => setTimeout(() => {        // after the browser has painted
        this.time.set(`${((performance.now() - start) / 1000).toFixed(2)} s`);
        this.size.set(`${Math.round(text.length / 1000).toLocaleString('en')} kB`);
        this.nodes.set(`${this.host.querySelectorAll('*').length.toLocaleString('en')} elements`);
      }));
    });
  }
}

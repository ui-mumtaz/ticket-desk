import { Component, Service, inject, signal } from '@angular/core';
import { RouterLink, Routes } from '@angular/router';

@Service()
export class RootCounter { readonly n = signal(0); }

@Service({ autoProvided: false })
export class RouteCounter { readonly n = signal(0); }

@Service({ autoProvided: false })
export class PageCounter { readonly n = signal(0); }

@Component({
  imports: [RouterLink],
  providers: [PageCounter],                                   // 3. in the component
  template: `
    <h1>One service, three places</h1>
    <div class="row bar"><button class="main" (click)="add()">Add 1 to all</button>
      <a class="link" routerLink="/">Leave the page</a></div>
    <div class="cols three">
      <div class="card"><h2>Root</h2><div class="big">{{ root.n() }}</div></div>
      <div class="card"><h2>Route</h2><div class="big">{{ route.n() }}</div></div>
      <div class="card"><h2>Component</h2><div class="big">{{ page.n() }}</div></div>
    </div>`,
})
export class Counters {
  protected readonly root = inject(RootCounter);
  protected readonly route = inject(RouteCounter);
  protected readonly page = inject(PageCounter);
  protected add() { for (const c of [this.root, this.route, this.page]) c.n.update((n) => n + 1); }
}

export default [
  { path: '', component: Counters, providers: [RouteCounter] },   // 2. in the route
] satisfies Routes;

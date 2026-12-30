import { Component } from '@angular/core';
import { RouterLink, Routes } from '@angular/router';

@Component({
  imports: [RouterLink],
  template: `<h1>Lazy loading</h1>
    <div class="row"><a class="link" routerLink="one-page">One lazy page</a>
      <a class="link" routerLink="area">A lazy area with its own routes</a></div>`,
})
export class Menu {}

export default [
  { path: '', component: Menu },
  { path: 'one-page', loadComponent: () => import('./q20-page') },
  { path: 'area', loadChildren: () => import('./q20-area') },
] satisfies Routes;

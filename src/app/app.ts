import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { startup } from './core/startup';
import { Toast } from './core/toast';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `
    <header><a routerLink="/">Ticket Desk</a> <small>Angular 22</small></header>
    <main><router-outlet /></main>
    @if (toast.message(); as m) { <div class="toast">{{ m.text }}<small>{{ m.detail }}</small></div> }
  `,
})
export class App {
  protected readonly toast = inject(Toast);

  constructor() {
    startup.push('root component is created');
  }
}

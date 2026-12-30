import { Component, Service, computed, inject, signal } from '@angular/core';
import { BasketStore } from './q45-store';

@Service()
export class Basket {
  private readonly hours = signal<number[]>([]);
  readonly total = computed(() => this.hours().reduce((a, b) => a + b, 0));
  add(h: number) { this.hours.update((l) => [...l, h]); }
}

@Component({
  selector: 'app-hours',
  template: `<div class="card"><h2><ng-content /></h2>
    <p><button (click)="local.set(local() + 1)">Component</button> <b class="n">{{ local() }}</b></p>
    <p><button (click)="service.add(1)">Service</button> <b class="n">{{ service.total() }}</b></p>
    <p><button (click)="store.add(1)">SignalStore</button> <b class="n">{{ store.total() }}</b></p></div>`,
})
export class Hours {
  protected readonly local = signal(0);              // 1. only this component
  protected readonly service = inject(Basket);       // 2. shared by a service
  protected readonly store = inject(BasketStore);    // 3. shared by a store
}

@Component({ imports: [Hours], template: `<h1>Three homes for state</h1>
  <div class="cols"><app-hours>Left side</app-hours><app-hours>Right side</app-hours></div>` })
export default class Q45 {}

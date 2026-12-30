import { ChangeDetectionStrategy, Component, input, signal } from '@angular/core';

@Component({ selector: 'app-names', template: `<div class="big">{{ names().join(', ') }}</div>` })
export class Names { readonly names = input.required<string[]>(); }        // OnPush: the default in Angular 22

@Component({
  selector: 'app-names-eager',
  changeDetection: ChangeDetectionStrategy.Eager,                          // the old behavior
  template: `<div class="big">{{ names().join(', ') }}</div>`,
})
export class NamesEager { readonly names = input.required<string[]>(); }

@Component({
  imports: [Names, NamesEager],
  template: `
    <h1>The same list, two strategies</h1>
    <div class="row bar">
      <button class="main" (click)="list().push('Cem')">Push Cem</button>
      <button (click)="list.set([...list(), 'Dana'])">New array with Dana</button>
    </div>
    <div class="cols">
      <div class="card"><h2>Eager</h2><app-names-eager [names]="list()" /></div>
      <div class="card"><h2>OnPush</h2><app-names [names]="list()" /></div>
    </div>`,
})
export default class Q36 {
  protected readonly list = signal(['Ann', 'Bob']);
}

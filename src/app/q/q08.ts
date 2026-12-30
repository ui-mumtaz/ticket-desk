import { Component, Pipe, PipeTransform, signal } from '@angular/core';
import { Truth } from '../shared/truth';

const runs = { pure: 0, impure: 0 };

@Pipe({ name: 'names' })
export class NamesPipe implements PipeTransform {
  transform(list: string[]) { runs.pure++; return list.join(', '); }
}

@Pipe({ name: 'namesImpure', pure: false })
export class NamesImpurePipe implements PipeTransform {
  transform(list: string[]) { runs.impure++; return list.join(', '); }
}

@Component({
  imports: [NamesPipe, NamesImpurePipe, Truth],
  template: `
    <h1>Pure and impure pipe</h1>
    <div class="row bar">
      <button class="main" (click)="list().push('Cem')">Push Cem</button>
      <button (click)="clicks.set(clicks() + 1)">Click something else</button>
      <button (click)="list.set([...list()])">New array</button>
      <span class="chip">{{ clicks() }}</span>
    </div>
    <div class="cols">
      <div class="card"><h2>Pure</h2><div class="big" id="pure">{{ list() | names }}</div>ran <app-truth id="pr" [read]="pure" /> times</div>
      <div class="card"><h2>Impure</h2><div class="big" id="impure">{{ list() | namesImpure }}</div>ran <app-truth id="ir" [read]="impure" /> times</div>
    </div>`,
})
export default class Q08 {
  protected readonly list = signal(['Ann', 'Bob']);
  protected readonly clicks = signal(0);
  protected readonly pure = () => runs.pure;
  protected readonly impure = () => runs.impure;
  constructor() { runs.pure = runs.impure = 0; }
}

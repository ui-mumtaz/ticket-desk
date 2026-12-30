import { Component, signal } from '@angular/core';
import { Truth } from '../shared/truth';

@Component({
  selector: 'app-with-field',
  imports: [Truth],
  template: `<div class="card"><h2>Normal field</h2><button class="main" (click)="start()">Start 1</button>
    <div class="big" id="field">{{ state }}</div>real value: <app-truth [read]="real" /></div>`,
})
export class WithField {
  protected state = 'waiting';
  protected readonly real = () => this.state;
  protected start() { setTimeout(() => (this.state = 'done'), 1000); }      // nobody tells Angular
}

@Component({
  selector: 'app-with-signal',
  template: `<div class="card"><h2>Signal</h2><button class="main" (click)="start()">Start 2</button>
    <div class="big" id="signal">{{ state() }}</div></div>`,
})
export class WithSignal {
  protected readonly state = signal('waiting');
  protected start() { setTimeout(() => this.state.set('done'), 1000); }     // the signal tells Angular
}

@Component({
  imports: [WithField, WithSignal],
  template: `<h1>A timer without Zone.js</h1><div class="cols"><app-with-field /><app-with-signal /></div>`,
})
export default class Q37 {}

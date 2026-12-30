import { Component, input } from '@angular/core';

@Component({ selector: 'app-root', template: `{{ id() }}` })
export class App {
  readonly id = input.required<number>();
  constructor() { console.log(this.id()); }
}

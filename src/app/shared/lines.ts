import { Component, DestroyRef, inject, input, signal } from '@angular/core';

/** Shows a normal array. It looks every 100 ms, so it does not depend on change detection. */
@Component({
  selector: 'app-lines',
  template: `<ol class="log">@for (l of lines(); track $index) { <li>{{ l }}</li> }</ol>`,
})
export class Lines {
  readonly of = input.required<readonly string[]>();
  protected readonly lines = signal<string[]>([]);

  constructor() {
    const timer = setInterval(() => this.lines.set([...this.of()]), 100);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}

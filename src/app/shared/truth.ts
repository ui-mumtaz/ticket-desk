import { Component, DestroyRef, inject, input, signal } from '@angular/core';

/** Shows the real value in the class. It looks every 100 ms, so it does not depend on change detection. */
@Component({
  selector: 'app-truth',
  template: `{{ value() }}`,
})
export class Truth {
  readonly read = input.required<() => unknown>();
  protected readonly value = signal<unknown>('');

  constructor() {
    const timer = setInterval(() => this.value.set(this.read()()), 100);
    inject(DestroyRef).onDestroy(() => clearInterval(timer));
  }
}

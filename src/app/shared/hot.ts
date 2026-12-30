import { Directive, input } from '@angular/core';

@Directive({ selector: '[appHot]', host: { '[class.hot]': 'appHot() > 24' } })
export class Hot {
  readonly appHot = input.required<number>();   // hours without an answer
}

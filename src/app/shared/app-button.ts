import { Component, input } from '@angular/core';

@Component({
  selector: 'button[appButton]',
  template: `<ng-content />`,
  host: {
    '[class]': "'btn-' + variant()",
    '[disabled]': 'busy()',
    '[attr.aria-busy]': 'busy()',
  },
})
export class AppButton {
  readonly variant = input<'primary' | 'secondary'>('primary');
  readonly busy = input(false);
}

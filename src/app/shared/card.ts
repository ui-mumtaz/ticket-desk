import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  template: `
    <div class="card">
      <h2><ng-content select="[card-title]" /></h2>
      @if (open()) { <ng-content>Nothing here yet.</ng-content> }
    </div>`,
})
export class Card {
  readonly open = input(true);
}

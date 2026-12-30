import { DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { OldModule } from './old.module';

@Component({
  selector: 'app-new-badge',
  imports: [DecimalPipe],            // the component says what it needs
  template: `<span class="chip ok">{{ 1234.5 | number }}</span>`,
})
export class NewBadge {}

@Component({
  imports: [NewBadge, OldModule],    // both worlds in one page
  template: `
    <h1>Old module and new component, side by side</h1>
    <div class="cols">
      <div class="card"><h2>Standalone component</h2><app-new-badge /></div>
      <div class="card"><h2>From an NgModule</h2><app-old-badge /></div>
    </div>`,
})
export default class Q01 {}

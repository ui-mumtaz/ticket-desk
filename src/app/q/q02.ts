import { Component, inject } from '@angular/core';
import { Config } from '../core/config';
import { startup } from '../core/startup';
import { Lines } from '../shared/lines';

@Component({
  imports: [Lines],
  template: `
    <h1>What happens at the start?</h1>
    <div class="cols">
      <div class="card"><h2>The real order</h2><app-lines [of]="startup" /></div>
      <div class="card"><h2>Company from the server</h2><div class="big">{{ config.settings.company }}</div></div>
    </div>`,
})
export default class Q02 {
  protected readonly startup = startup;
  protected readonly config = inject(Config);

  constructor() {
    startup.push('first page is created');
  }
}

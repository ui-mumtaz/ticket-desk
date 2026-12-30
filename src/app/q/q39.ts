import { Component } from '@angular/core';
import { Chart } from './chart';

@Component({
  imports: [Chart],
  template: `
    <h1>Scroll down to the chart</h1>
    <div class="card" style="height:640px">The tickets of today. The chart is below.</div>
    <div class="card" style="margin-top:20px">
      @defer (on viewport) {
        <app-chart />
      } @placeholder {
        <div class="skeleton" style="height:240px"></div>
      } @error {
        <p>The chart could not be loaded.</p>
      }
    </div>`,
})
export default class Q39 {}

import { Component } from '@angular/core';
import { CHART } from './chart-data';

@Component({
  selector: 'app-chart',
  template: `<div class="row" style="align-items:flex-end;height:240px">@for (h of bars; track $index) { <div [style.height.px]="h" style="width:60px;background:var(--brand);border-radius:8px 8px 0 0"></div> }</div>`,
})
export class Chart { protected readonly bars = [90, 150, 120, 210, 180, 60 + (CHART.length % 3), 230]; }

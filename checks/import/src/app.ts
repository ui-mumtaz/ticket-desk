import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],                        // DecimalPipe is missing
  template: `{{ 1234.5 | number }}`,
})
export class App {}

import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({
  imports: [RouterLink],
  template: `<h1>Which page is already there?</h1>
    <div class="row"><a class="link" routerLink="/q24-daily">Tickets of today (preload)</a>
      <a class="link" routerLink="/q24-yearly">Report of the year (no preload)</a></div>`,
})
export default class Q24 {}

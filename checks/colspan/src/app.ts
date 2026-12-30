import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: `<table><tr><td [colspan]="2">Total</td></tr></table>
    <button [aria-busy]="true">Save</button>`,
})
export class App {}

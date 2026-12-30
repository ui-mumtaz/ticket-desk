import { Component, model, signal } from '@angular/core';

@Component({
  selector: 'app-page-size',
  template: `
    <div class="row">@for (n of [10, 25, 50]; track n) {
      <button [class.main]="size() === n" (click)="size.set(n)">{{ n }}</button>
    }</div>`,
})
export class PageSize {
  readonly size = model(10);
}

@Component({
  imports: [PageSize],
  template: `
    <h1>A page size for the ticket list</h1>
    <div class="cols">
      <div class="card"><h2>The child</h2><app-page-size [(size)]="pageSize" /></div>
      <div class="card"><h2>The parent</h2><div class="big">{{ pageSize() }}</div>
        <button (click)="pageSize.set(10)">Reset in the parent</button></div>
    </div>`,
})
export default class Q13 {
  protected readonly pageSize = signal(10);
}

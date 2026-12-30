import { NgTemplateOutlet } from '@angular/common';
import { Component, TemplateRef, contentChild, input } from '@angular/core';
import { Card } from '../shared/card';
import { Lines } from '../shared/lines';

const log: string[] = [];

@Component({ selector: 'app-report', template: `<p>Big report</p>` })
export class Report {
  readonly from = input.required<string>();
  ngOnInit() { log.push(`report created, ${this.from()}`); }
}

@Component({
  selector: 'app-lazy-card',
  imports: [NgTemplateOutlet],
  template: `
    <div class="card"><h2>Card with a template</h2>
      @if (open()) { <ng-container *ngTemplateOutlet="body(); context: { $implicit: 'data from the card' }" /> }
    </div>`,
})
export class LazyCard {
  readonly open = input(true);
  protected readonly body = contentChild.required(TemplateRef);
}

@Component({
  imports: [Card, LazyCard, Report, Lines],
  template: `
    <h1>Both cards are closed</h1>
    <div class="cols bar">
      <app-card [open]="false"><span card-title>Card with ng-content</span><app-report from="ng-content" /></app-card>
      <app-lazy-card [open]="false"><ng-template let-text><app-report from="template" /> {{ text }}</ng-template></app-lazy-card>
    </div>
    <div class="cols bar">
      <app-card><span card-title>Ticket 1</span><p>Printer is offline</p></app-card>
      <app-card><span card-title>Ticket 2, without content</span></app-card>
    </div>
    <div class="card"><h2>What was created?</h2><app-lines [of]="log" /></div>`,
})
export default class Q09 {
  protected readonly log = log;
  constructor() { log.length = 0; }
}

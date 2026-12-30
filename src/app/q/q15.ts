import { Component, Service, inject, signal } from '@angular/core';

@Service({ autoProvided: false })
export class Draft {
  readonly text = signal('');
}

@Component({ selector: 'app-step-one', template: `<input placeholder="Your problem" #box (input)="draft.text.set(box.value)" />` })
export class StepOne {
  protected readonly draft = inject(Draft);
}

@Component({ selector: 'app-step-two', template: `<p>Summary: <b>{{ draft.text() || 'empty' }}</b></p><small class="muted">On my own element: {{ own }}</small>` })
export class StepTwo {
  protected readonly draft = inject(Draft);
  protected readonly own = inject(Draft, { self: true, optional: true }) ? 'found' : 'nothing';
}

@Component({
  selector: 'app-wizard',
  imports: [StepOne, StepTwo],
  providers: [Draft],                 // one draft for each wizard
  template: `<div class="card"><h2><ng-content /></h2><app-step-one /><app-step-two /></div>`,
})
export class Wizard {}

@Component({
  imports: [Wizard],
  template: `<h1>Two tickets at the same time</h1>
    <div class="cols"><app-wizard>Wizard A</app-wizard><app-wizard>Wizard B</app-wizard></div>`,
})
export default class Q15 {}

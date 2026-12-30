import { Component, signal } from '@angular/core';
import { AppButton } from '../shared/app-button';

@Component({
  imports: [AppButton],
  template: `
    <h1>A button for every team</h1>
    <div class="cols">
      <div class="card"><h2>Our directive on a real button</h2>
        <div class="row"><button appButton [busy]="busy()" (click)="save()">Save</button>
          <button appButton variant="secondary">Cancel</button></div></div>
      <div class="card"><h2>A div that looks like a button</h2>
        <div class="button btn-primary" style="width:max-content" (click)="save()">Save</div></div>
    </div><p class="big">{{ count() }} saved</p>`,
})
export default class Q48 {
  protected readonly busy = signal(false);
  protected readonly count = signal(0);
  protected save() {
    this.busy.set(true);
    setTimeout(() => { this.busy.set(false); this.count.update((c) => c + 1); }, 1200);
  }
}

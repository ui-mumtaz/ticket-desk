import { Component, ElementRef, afterNextRender, signal, viewChild, viewChildren } from '@angular/core';

@Component({
  template: `
    <h1>New ticket</h1>
    <div class="card" style="max-width:560px">
      <label>Title <input #field #first /></label>
      <label>Customer <input #field /></label>
      <label>Phone <input #field /></label>
      <button class="main" (click)="send()">Send</button> {{ message() }}
    </div>`,
})
export default class Q10 {
  private readonly first = viewChild.required<ElementRef<HTMLInputElement>>('first');
  private readonly fields = viewChildren<ElementRef<HTMLInputElement>>('field');
  protected readonly message = signal('');

  constructor() {
    afterNextRender(() => this.first().nativeElement.focus());
  }

  protected send() {
    const empty = this.fields().find((f) => !f.nativeElement.value);
    empty?.nativeElement.focus();
    this.message.set(empty ? 'Please fill in this field.' : 'Sent.');
  }
}

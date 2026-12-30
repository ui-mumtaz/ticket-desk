import { Component, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

const COMMENT = `My <b>printer</b> is broken <img src="x" onerror="document.querySelector('#alarm').textContent='A foreign script is running!'">`;

@Component({
  template: `
    <h1>A comment from a stranger</h1>
    <div class="row bar"><button class="main" (click)="safe.set(comment)">Show with Angular</button>
      <button (click)="danger.set(trust.bypassSecurityTrustHtml(comment))">Show with bypass</button></div>
    <div class="cols bar">
      <div class="card"><h2>Interpolation</h2><p>{{ safe() }}</p><h2>innerHTML</h2><p id="safe" [innerHTML]="safe()"></p></div>
      <div class="card"><h2>bypassSecurityTrustHtml</h2><p [innerHTML]="danger()"></p></div>
    </div><div class="note no" id="alarm">No foreign script so far.</div>`,
})
export default class Q46 {
  protected readonly trust = inject(DomSanitizer);
  protected readonly comment = COMMENT;
  protected readonly safe = signal('');
  protected readonly danger = signal<SafeHtml>('');
}

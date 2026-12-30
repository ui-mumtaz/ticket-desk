import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Auth } from '../core/auth';

@Component({
  imports: [RouterLink],
  template: `
    <h1>Three guards</h1>
    <div class="card row bar">I am: <span class="chip">{{ auth.roles()[0] }}</span>
      <button (click)="auth.roles.set(['admin'])">Become admin</button></div>
    <div class="card row bar">
      <a class="link" routerLink="/activate-area">Area with canActivate</a>
      <a class="link" routerLink="/match-area">Area with canMatch</a></div>
    <div class="card"><label>Note <input #box (input)="text.set(box.value)" /></label>
      <a class="link" routerLink="/">Leave the page</a></div>`,
})
export default class Q21 {
  protected readonly auth = inject(Auth);
  protected readonly text = signal('');
  dirty() { return this.text() !== ''; }     // the canDeactivate guard asks this
}

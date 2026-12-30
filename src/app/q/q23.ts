import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  template: `
    <h1>Ticket {{ id() }}, page {{ page() }}</h1>
    <div class="row bar">
      <button class="main" (click)="router.navigate(['/q23', next()], { queryParamsHandling: 'preserve' })">Next ticket</button>
      <button (click)="goTo(page() + 1)">Next page</button>
    </div>
    <div class="cols">
      <div class="card"><h2>input()</h2><div class="big" id="in">{{ id() }}</div></div>
      <div class="card"><h2>snapshot in a field</h2><div class="big" id="snap">{{ old }}</div></div>
    </div>`,
})
export default class Q23 {
  readonly id = input.required({ transform: numberAttribute });          // from /q23/:id
  readonly page = input(1, { transform: (v?: string) => Number(v ?? 1) }); // from ?page=
  protected readonly next = computed(() => this.id() + 1);
  protected readonly router = inject(Router);
  protected readonly old = inject(ActivatedRoute).snapshot.params['id'];

  protected goTo(page: number) {
    this.router.navigate([], { queryParams: { page }, queryParamsHandling: 'merge' });
  }
}

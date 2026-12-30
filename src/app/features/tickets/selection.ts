import { Service, computed, signal } from '@angular/core';

@Service()
export class Selection {
  private readonly ids = signal<ReadonlySet<number>>(new Set());   // private: only this class can write
  readonly count = computed(() => this.ids().size);

  has(id: number) { return this.ids().has(id); }

  toggle(id: number) {
    this.ids.update((old) => {
      const next = new Set(old);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  }
}

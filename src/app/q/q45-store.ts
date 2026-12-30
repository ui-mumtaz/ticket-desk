import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';

export const BasketStore = signalStore(
  { providedIn: 'root' },
  withState({ hours: [] as number[] }),
  withComputed(({ hours }) => ({ total: computed(() => hours().reduce((a, b) => a + b, 0)) })),
  withMethods((store) => ({
    add(h: number) { patchState(store, { hours: [...store.hours(), h] }); },
  })),
);

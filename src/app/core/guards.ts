import { inject } from '@angular/core';
import { CanActivateFn, CanDeactivateFn, CanMatchFn, Router } from '@angular/router';
import { Auth } from './auth';

function mayEnter(role: string) {
  return inject(Auth).roles().includes(role) || inject(Router).parseUrl('/forbidden');
}

export const matchRole = (role: string): CanMatchFn => () => mayEnter(role);
export const activateRole = (role: string): CanActivateFn => () => mayEnter(role);

export const unsaved: CanDeactivateFn<{ dirty(): boolean }> = (page) =>
  !page.dirty() || confirm('You have unsaved changes. Leave the page?');

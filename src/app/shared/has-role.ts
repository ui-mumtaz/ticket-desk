import { Directive, TemplateRef, ViewContainerRef, effect, inject, input } from '@angular/core';
import { Auth } from '../core/auth';

@Directive({ selector: '[appHasRole]' })
export class HasRole {
  readonly appHasRole = input.required<string>();
  private readonly auth = inject(Auth);
  private readonly template = inject(TemplateRef);
  private readonly place = inject(ViewContainerRef);

  constructor() {
    effect(() => {
      const allowed = this.auth.roles().includes(this.appHasRole());
      this.place.clear();
      if (allowed) this.place.createEmbeddedView(this.template);
    });
  }
}

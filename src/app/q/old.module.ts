import { CommonModule } from '@angular/common';
import { Component, NgModule } from '@angular/core';

@Component({
  selector: 'app-old-badge',
  standalone: false,                 // the old way: a module must declare it
  template: `<span class="chip no" *ngIf="true">old badge</span>`,
})
export class OldBadge {}

@NgModule({
  declarations: [OldBadge],
  imports: [CommonModule],
  exports: [OldBadge],
})
export class OldModule {}

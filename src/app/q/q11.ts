import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Truth } from '../shared/truth';

@Component({
  imports: [FormsModule, Truth],
  template: `
    <h1>Hello {{ name() }}</h1>
    <div class="cols">
      <div class="card">
        <label>Two-way <input [(ngModel)]="name" /></label>
        <button [disabled]="saving()" [attr.aria-busy]="saving()" [class.main]="!saving()" (click)="save()">
          {{ saving() ? 'Saving...' : 'Save' }}
        </button>
      </div>
      <div class="card">
        <label>Attribute and property <input #box value="Ann" /></label>
        <p>Attribute: <b id="attr"><app-truth [read]="attribute" /></b></p>
        <p>Property: <b id="prop"><app-truth [read]="property" /></b></p>
      </div>
    </div>`,
})
export default class Q11 {
  protected readonly name = signal('Ann');
  protected readonly saving = signal(false);
  private readonly box = viewChild.required<ElementRef<HTMLInputElement>>('box');
  protected readonly attribute = () => this.box().nativeElement.getAttribute('value');
  protected readonly property = () => this.box().nativeElement.value;

  protected save() {
    this.saving.set(true);
    setTimeout(() => this.saving.set(false), 2000);
  }
}

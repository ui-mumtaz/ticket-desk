import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [CommonModule],
  template: `
    <h2 *ngIf="title">{{ title }}</h2>
    <p *ngFor="let t of tickets">{{ t }}</p>
  `,
})
export class OldList {
  @Input() title = 'Tickets';
  tickets: string[] = [];

  constructor(private http: HttpClient) {}
}

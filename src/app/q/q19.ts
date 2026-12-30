import { Component, injectAsync, signal } from '@angular/core';
import { TICKETS } from '../features/tickets/ticket';

@Component({
  template: `
    <h1>Export the tickets</h1>
    <button class="main" (click)="download()">Export</button>
    <p class="big">{{ result() }}</p>`,
})
export default class Q19 {
  private readonly exporter = injectAsync(() => import('./exporter').then((m) => m.Exporter));
  protected readonly result = signal('');

  protected async download() {
    const exporter = await this.exporter();     // the file is loaded now, not before
    this.result.set(exporter.run(TICKETS));
  }
}

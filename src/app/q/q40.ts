import { CdkFixedSizeVirtualScroll, CdkVirtualForOf, CdkVirtualScrollViewport } from '@angular/cdk/scrolling';
import { Component, ElementRef, Injector, afterNextRender, inject, signal } from '@angular/core';

@Component({
  imports: [CdkVirtualScrollViewport, CdkFixedSizeVirtualScroll, CdkVirtualForOf],
  template: `
    <h1>5,000 tickets</h1>
    <div class="row bar"><button (click)="show('all')">All rows</button><button class="main" (click)="show('virtual')">Virtual scrolling</button>
      <span class="chip" id="time">{{ time() }} ms</span><span class="chip" id="nodes">{{ nodes() }} elements</span></div>
    <div class="card" style="height:380px;overflow:auto">
      @if (mode() === 'all') { @for (r of rows; track r) { <div style="height:44px"><b>Ticket {{ r }}</b> <span>open</span></div> } }
      @if (mode() === 'virtual') {
        <cdk-virtual-scroll-viewport itemSize="44" style="height:340px">
          <div *cdkVirtualFor="let r of rows" style="height:44px"><b>Ticket {{ r }}</b> <span>open</span></div>
        </cdk-virtual-scroll-viewport>
      }
    </div>`,
})
export default class Q40 {
  protected readonly rows = Array.from({ length: 5000 }, (_, i) => i + 1);
  protected readonly mode = signal('');
  protected readonly time = signal(0);
  protected readonly nodes = signal(0);
  private readonly page = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private readonly injector = inject(Injector);

  protected show(mode: string) {
    this.mode.set('');
    setTimeout(() => {
      const start = performance.now();
      this.mode.set(mode);
      afterNextRender(() => {
        this.page.getBoundingClientRect();                 // forces the layout, so it is in the time
        this.time.set(Math.round(performance.now() - start));
        setTimeout(() => this.nodes.set(this.page.querySelectorAll('*').length), 100);
      }, { injector: this.injector });
    }, 50);
  }
}

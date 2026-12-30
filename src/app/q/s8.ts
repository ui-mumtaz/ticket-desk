import { Location } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Release } from '../core/release';

@Component({
  imports: [RouterLink],
  template: `
    <h1>A release at noon</h1>
    <div class="row bar"><button (click)="http.post('/api/release', {}).subscribe()">Release a new version</button>
      <a class="link" routerLink="/s8-stats">Open the statistics</a></div>
    @if (release.waitingUrl(); as url) {
      <div class="note">There is a new version. <button (click)="reload(url)">Load it now</button></div>
    }`,
})
export default class S8 {
  protected readonly http = inject(HttpClient);
  protected readonly release = inject(Release);
  private readonly path = inject(Location);
  protected reload(url: string) { location.assign(this.path.prepareExternalUrl(url)); }   // also right with a base href
}

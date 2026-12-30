import { Component } from '@angular/core';
import { RouterLink, RouterOutlet, Routes } from '@angular/router';
import { REPORTS_TITLE } from './reports/title';

export const routes: Routes = [
  { path: 'reports', loadComponent: () => import('./reports/reports-page').then((m) => m.ReportsPage) },
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink],
  template: `<a routerLink="/reports">{{ title }}</a><router-outlet />`,
})
export class App { protected readonly title = REPORTS_TITLE; }

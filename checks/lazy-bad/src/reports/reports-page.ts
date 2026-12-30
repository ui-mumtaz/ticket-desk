import { Component } from '@angular/core';
import { DATA } from './data';

export const REPORTS_TITLE = 'Reports';

@Component({ template: `<h1>Reports</h1>{{ size }}` })
export class ReportsPage { protected readonly size = DATA.length; }

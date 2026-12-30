import { Component } from '@angular/core';
import { Routes } from '@angular/router';
@Component({ template: `<h1>Admin area (activate)</h1>` })
export class Admin {}
export default [{ path: '', component: Admin }] satisfies Routes;

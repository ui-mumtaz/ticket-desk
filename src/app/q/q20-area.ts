import { Component } from '@angular/core';
import { Routes } from '@angular/router';
@Component({ template: `<h1>A lazy area</h1>` })
export class Area {}
export default [{ path: '', component: Area }] satisfies Routes;

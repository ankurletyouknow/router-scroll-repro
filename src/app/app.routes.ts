import { Component } from '@angular/core';
import { RouterLink, Routes } from '@angular/router';

@Component({
  imports: [RouterLink],
  template: `
    <h1>Page A</h1>
    <p style="height: 3000px">Scroll to the bottom and click the link.</p>
    <a id="to-b" routerLink="/b">Go to page B (should open scrolled to the top)</a>
  `,
})
class PageA {}

@Component({
  imports: [RouterLink],
  template: `
    <h1>Page B</h1>
    <p style="height: 3000px">If you can read this heading without scrolling up, the router scrolled to top.</p>
    <a id="to-a" routerLink="/">Go to page A</a>
  `,
})
class PageB {}

export const routes: Routes = [
  { path: '', component: PageA },
  { path: 'b', component: PageB },
];

import { ApplicationRef, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  template: `
    <div style="position: fixed; top: 0; right: 0; padding: 8px; background: #ffd">
      App stable: <b id="stable">{{ stable() ? 'yes' : 'no' }}</b>
    </div>
    <router-outlet />
  `,
})
export class App {
  protected readonly stable = signal(false);

  constructor() {
    inject(ApplicationRef).whenStable().then(() => this.stable.set(true));
    // Stands in for any third-party script (analytics, tag managers, ...) that starts a timer in
    // the Angular zone. It delays the app's first stability by 10 s.
    if (typeof window !== 'undefined') {
      setTimeout(() => {}, 10_000);
    }
  }
}

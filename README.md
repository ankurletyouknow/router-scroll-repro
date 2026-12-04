# Router scroll skipped until first app stability (hydration + zone.js)

1. `npm install && npm start` (SSR dev server; hydration needs server-rendered HTML).
2. Open http://localhost:4200, scroll to the bottom of Page A, and click the link **while "App stable" (top right) says `no`** (first 10 s).
   Page B opens still scrolled to the bottom. Expected: scrolled to the top (`scrollPositionRestoration: 'top'`).
3. Reload, wait until "App stable" says `yes`, repeat: Page B opens at the top.

The 10 s `setTimeout` in `src/app/app.ts` stands in for any third-party script that starts a timer in the Angular zone.
Controls: removing `provideClientHydration()` or switching to `provideZonelessChangeDetection()` makes step 2 scroll correctly.

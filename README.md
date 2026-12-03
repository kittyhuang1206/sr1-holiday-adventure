# SR1 — 24 Days of Discovery · V4.2

A static, browser-local learning adventure with the approved wool-felt village and SR1 branding. All 24 activities are immediately available in both release editions. Explore in any order, complete several on one day, and replay freely. The December date suggests a house; it never restricts access.

**Current local preview:** http://127.0.0.1:4173/?v=4.2 — no Staff Preview required. The footer and optional Staff menu identify V4.2. The complete review screenshot gallery is retained in the local working project at `/docs/v4-2/index.html`. It is not part of the lightweight website upload.

## Run, test and build

Use Node.js 18+. No dependency installation is needed.

- `npm start`: working-source server on port 4173, with no-store headers.
- `npm test`: 21 automated tests.
- `npm run build`: Internal Staff Edition in `dist/`.
- `npm run build:public`: Public Community Edition in `dist-public/`.

Both builds include all 24 activities and unrestricted direct URLs such as `?day=24`. The Internal Staff Edition retains the personalized Day 6 birthday surprise and development/testing-only Staff Preview (`?preview=staff`) with separate practice progress. The Public Community Edition disables that preview and strips the personal birthday name/date from its distributed configuration. `vercel.json` uses the public build by default. Do not deploy until approved.

## Calendar and saved data

The friendly welcome is: “Explore 24 holiday discoveries at your own pace! Open one each day or enjoy several whenever you like.”

All houses show available or completed states; completed houses retain their stars. During December 1–24, the current date has a subtle golden suggestion marker. Calendar logic does not depend on the event year for access. The event/storage year remains 2026, preserving existing normal and preview progress keys. No progress reset or migration is required. Stars remain unique per activity.

The Explorer Certificate unlocks immediately when the last missing activity is completed, whichever day that is and regardless of the real date. It is shown on that reward screen and is available from the completed homepage. The finale itself is always available.

## Acceptance fixes

The tree supports selection, dragging, keyboard movement/deletion, undo/redo, clear confirmation and a dedicated topper area; its customized artwork is preserved on the reward. Hitboxes remain fixed during object discovery, including when inventory checkmarks appear. The cake has a bounded two-column decorating grid and optional advanced tools. Robot command tracks align. The greenhouse remains illustrated and its tools stay reachable. Protein includes chicken, fish, eggs and beans. Snowflakes support undo/redo and three branch patterns. SR1 CPSA has five meaningful learning discoveries. Recycling clearly selects the next material and accepts multiple sensible destinations. Gratitude controls include visible color swatches and local custom text.

## V4.2 changes and local review

Five existing village buildings now open SR1 information panels. About introduces all three official websites and the requested creator credit. All 24 rewards include concise contextual official resources. Day 7 and Day 17 introduce our programs and school. Day 6 has a smaller, warmer birthday message, actual cake artwork and viewport-aware visible essential controls. Tablet refinements preserve the existing illustrations and gameplay.

All module and stylesheet versions are 4.2. No service worker is registered. No player storage key or event year changed. Optional advanced content and extended reward resources can scroll with visible cues; core Day 6 actions fit all six requested tablet viewports.

V4.2 release update requested December 3, 2026. GitHub Pages: https://kittyhuang1206.github.io/sr1-holiday-adventure/. The V4.1 backup and detailed screenshot gallery are retained in the local working project.

## Data, QA and release

Completed days, tree drafts and optional card text stay in browser-local storage. Cake and recycled-tree designs can be exported but are not restored after reload. No account is required. Pointer and keyboard focus are handled separately, and reduced-motion rules are retained.

See `docs/v4-2/index.html`, `QA.md`, `LINKS.md`, `CONTENT-APPROVAL.md`, the 144 screenshots and automated test results. The complete normal-mode playthrough and final viewport evidence are included. Physical touch, native touch simulation, audible output, cross-browser and OS download-dialog certification remain explicit limits. Organizational sign-off is still required before publication. Existing Vercel instructions remain archived in `docs/v4-1/VERCEL.md`.

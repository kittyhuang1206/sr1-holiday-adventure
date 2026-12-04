# SR1 — 24 Days of Discovery

A single public holiday learning adventure with 24 wool-felt activities, SR1 branding, personalized Day 6 birthday celebration, and classroom-friendly access.

## Run and publish

Node.js 18+ is sufficient; no dependency installation is needed.

- `npm start`: local preview at http://127.0.0.1:4173/.
- `npm test`: 22 automated tests.
- `npm run build`: one public release in `dist/`.
- GitHub Pages serves the application from the repository root. Keep `index.html`, runtime JavaScript/CSS, and the complete nested `assets/` directory together. All URLs are relative and work under the repository's Pages path.

All 24 activities are immediately available, in any order, with unrestricted replay. `?day=1` through `?day=24` open activities directly. The current December date suggests a house without restricting access. There is no visible Staff Preview or separate public/internal edition.

## Saved progress and rewards

Saved discoveries remain under `sr1-discovery-2026`. Legacy preview discoveries merge into normal progress without deleting the legacy data. One unique discovery star is awarded per activity. Existing tree and cake drafts retain their normal storage keys. Day 6 retains Kitty's personalized December 6 birthday surprise. The Explorer Certificate unlocks after all 24 discoveries, independent of date. Its completion panel appears on Day 24 after all 24 are complete; the homepage also provides access once earned.

## Reviewed improvements

The latest release separates sharp gameplay from softened decorative scenes, improves tool/card structure, removes homepage artwork/text collisions, and preserves the felt environments. The mobile memory board uses two columns. The robot mascot has a clean transparent cutout. The unused connections/keepsakes shortcut was removed; contextual SR1 content remains accessible below rewards.

Official SR1 links, progress tracking, all activity mechanics, cake export, tree editing, and final passport remain available. Personal notes and creations stay in the player's browser; no server account or database is required.

## Validation

22 automated tests and the production build pass. Initial layouts for all 24 activities were checked at seven viewport sizes (1440×900, 1280×800, 1024×768, 1180×820, 768×1024, 820×1180, 390×844), including visible tool-label containment, direct image/label intersections, missing images, and horizontal overflow. The previous full playthrough covered all 24 activities; not every gameplay path was repeated after the last visual-only changes. Viewport checks do not substitute for physical iPad/touch testing.

Historic release notes remain under `docs/`; old edition instructions there describe archived releases, not the current build.

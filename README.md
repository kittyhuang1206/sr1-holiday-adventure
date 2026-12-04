# SR1 — 24 Days of Discovery

A single public holiday learning adventure with 24 wool-felt activities, SR1 branding, personalized Day 6 birthday celebration, and classroom-friendly access.

## Run and publish

Node.js 18+ is sufficient; no dependency installation is needed.

- `npm start`: local preview at http://127.0.0.1:4173/.
- `npm test`: 25 automated tests.
- `npm run build`: one public release in `dist/`.
- GitHub Pages serves the application from the repository root. Keep `index.html`, runtime JavaScript/CSS, and the complete nested `assets/` directory together. All URLs are relative and work under the repository's Pages path.

All 24 activities are immediately available, in any order, with unrestricted replay. `?day=1` through `?day=24` open activities directly. The current December date suggests a house without restricting access. There is no visible Staff Preview or separate public/internal edition.

## Saved progress and rewards

Saved discoveries remain under `sr1-discovery-2026`. Legacy preview discoveries merge into normal progress without deleting the legacy data. One unique discovery star is awarded per activity. Existing tree and cake drafts retain their normal storage keys. Day 6 retains Kitty's personalized December 6 birthday surprise. The Explorer Certificate unlocks after all 24 discoveries, independent of date. Its completion panel appears on Day 24 after all 24 are complete; the homepage also provides access once earned.

## Reviewed improvements

The latest release separates sharp gameplay from softened decorative scenes, improves tool/card structure, removes homepage artwork/text collisions, and preserves the felt environments. The mobile memory board uses two columns. The robot mascot has a clean transparent cutout. The unused connections/keepsakes shortcut was removed; contextual SR1 content remains accessible below rewards.

Official SR1 links, progress tracking, all activity mechanics, cake export, and tree editing remain available. The optional Discovery Passport was removed. Personal notes and creations stay in the player's browser; no server account or database is required.

The finale gives each landmark a separate space and lights the selected building or tree. Day 17 keeps the school crest above the learning tools. Day 20 explicitly accepts reuse for all four materials, with recycling alternatives for clean paper and cardboard. Robotics links point to https://www.sr1robotics.com/. The robot board is larger, with its heading displayed outside the character.

## Validation

25 automated tests and the production build pass. Initial layouts for all 24 activities were checked at seven viewport sizes (1440×900, 1280×800, 1024×768, 1180×820, 768×1024, 820×1180, 390×844), including visible tool-label containment, direct image/label intersections, missing images, and horizontal overflow. The current release was played through from zero to all 24 stars on a fresh test origin; replay preserved 24 unique stars, reload preserved progress, and certificate generation succeeded. Viewport checks do not substitute for physical iPad/touch testing.

Historic release notes remain under `docs/`; old edition instructions there describe archived releases, not the current build.

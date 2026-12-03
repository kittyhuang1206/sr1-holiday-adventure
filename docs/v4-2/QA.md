# V4.2 local acceptance review — December 3, 2026

V4.2 is implemented locally. It has not been pushed to GitHub or published. The previously published V4.1 site remains unchanged. Main preview: http://127.0.0.1:4173/?v=4.2. Backup: `../../../SR1-V4.1-before-V4.2.zip`.

## Implemented

The five existing illustrated village buildings open concise SR1 information panels. About links all three official websites and includes the requested small creator credit. All 24 rewards have relevant official resources, with a three-site “Keep Discovering with SR1” finale. Day 7 presents first-person program discovery; Day 17 introduces the school’s STEM, mathematics, literacy and college preparatory identity, with fixed discovery targets and two official school links. No photographs or frameworks were added. Background artwork and its treatment are retained.

Day 6 uses the December 6 introduction, visible icing/decorations/editing controls and visible Light/Wish actions. Optional drawing and saving controls are collapsible. The actual decorated cake appears above the tasteful birthday greeting on the “Made with Creativity & Kindness” reward. Personalization remains enabled in this local internal review and disabled by the public build configuration.

Tablet refinements keep the main controls of the tree, robot, garden, maker, meal, snowflake, school, recycling and gratitude activities reachable. Expanded program letters show one description at a time. Optional advanced sections and long reward resources can scroll; reward pages that exceed their initial measured height offer a visible “SR1 connections & keepsakes” shortcut. Back to Village and Next Discovery remain near the top.

## Executed verification

- All 24 activities completed in a fresh normal-mode browser origin, without Staff Preview or direct progress injection. Activity order and reward links are recorded in `activity-playthrough.json`. Day 24 was completed at only 3/24; no early certificate. Day 13 was completed last; the certificate unlocked at 24/24 and its real PNG was generated. A legacy birthday style that hid the certificate section was removed; the Day 6 certificate section and generated download were separately verified at 24/24. Replaying and reloading retained 24/24, with one unique star per activity.
- Existing main-port normal-mode progress remained 24/24. No storage key/year change, reset or migration was introduced.
- 144 final activity screenshots: 24 days × six requested viewports. `tablet-audit.json` reports no horizontal overflow, broken loaded images, visible main buttons/selects under 44px high, or visible main controls below the initial viewport. Closed optional details are excluded. These are initial gameplay checks; the complete-state playthrough additionally exercised completion controls at 1024×768.
- Six Day 6 coordinate-based completions: decoration placement, icing, Light and Wish, at 1024×768, 768×1024, 1180×820, 820×1180, 1194×834 and 834×1194. Primary activity controls were visible and completion required no scrolling. `birthday-coordinate-qa.json`, `cake-layouts.json` and final reward captures record this. The actual cake, thank-you and smaller greeting remain visible at all six sizes (`birthday-final-reward-qa.json`). Undo, redo, selection and delete were also exercised. A real cake PNG export is included.
- Day 17 target coordinates stayed stable after each of its five discoveries (`activity-playthrough.json`).
- Five homepage building panels inspected; all links use target blank with noopener/noreferrer. All 24 contextual reward link sets inspected during play. Clicking the About link opened the official SR1 website in a separate tab, while the app retained 24/24 (`external-tab-check.json`).
- The built Public Community Edition also opened all 24 direct activity URLs in normal mode, with no missing game or broken loaded image (`public-normal-access.json`). No JavaScript errors were reported during this check.
- Automated suite: 21 passing tests. Both internal and public production builds pass. See `automated-tests.txt` and `build-results.txt`.

## Limits and remaining review

These are browser viewport simulations and mouse coordinate interactions. The available browser tooling does not provide native touch emulation. No physical iPad, Safari, full screen-reader, audible sound or native OS download-dialog certification was performed. Real-device touch and browser chrome/safe-area behavior still need user review. Optional advanced tools, certificate/passport sections and extended reward resources may require clearly indicated scrolling; the core Day 6 activity does not.

Organizational wording needs SR1 editorial approval before publication. See `LINKS.md` and `CONTENT-APPROVAL.md`. No enrollment, service availability, university partnership or impact claims were invented. Previous revision screenshots are historical; this directory is the current review evidence. The earlier `landscape-correction-audit.json` records intermediate checks; `tablet-audit.json` is authoritative for final initial layouts.

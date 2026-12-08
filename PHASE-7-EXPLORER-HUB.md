# Edition 07.0 — Personal Explorer Hub

Apply on top of Edition 06.3. Stop the local server, extract the changed files into the project root, replace files, run Update Jurassify.bat and refresh. No new dependencies or migrations. The footer and update verification now identify Edition 07.0.

## Storage and behavior
- Existing collection key `jurassify:explorer:v1` and original saved IDs remain unchanged. Progress, recent unique views, preferences and timestamps live in `jurassify:progress:v1`. The theme remains in the existing `theme` key.
- Only opening an actual creature profile or specimen card records a discovery. Grouped markers count only the specimen currently shown. ID 33 is consolidated with 79 for discovery statistics; legacy favorites/notes are not deleted or merged automatically. History retains the latest view per unique creature (up to 200). No retroactive history or timestamps are invented for older entries.
- Explorer Hub has Overview, Favorites, Journal, Discoveries, History and Settings. Tracking can be disabled; history and discoveries can be reset independently. Existing favorites and notes remain independent.
- Version 2 JSON backups contain collection, progress, history, timestamps, view/tracking preferences and theme. Version 1 imports still work. Imports merge favorites and discovery history, keep existing nonempty notes, keep the earliest discovery date/latest view, and apply included preferences. Save a backup before clearing browser data. Browser storage is not a cross-device account or encrypted vault. Unreadable local data is not overwritten automatically; the UI warns that changes may be session-only.

## Local checks
1. Run the update launcher and confirm Edition 07.0.
2. Open an encyclopedia profile, a timeline featured creature and a map specimen card. Confirm the Hub shows correct source and unique counts. Open a cluster; only the active specimen should count, then switch to another.
3. Refresh and confirm persistence; verify previously saved favorites and notes remain. Test grid/list, search, filters, date sorting, note editing and independent favorite removal.
4. Export version 2, test importing a version 1 backup, then import version 2. Confirm existing nonempty notes survive. Test invalid JSON, tracking off, and independent history/discovery reset (export first).
5. Test desktop/mobile light/dark appearance, Back buttons and atlas popup interactions. Check the browser console.

## Verification
Node regression tests: `node --experimental-strip-types --test tests/*.test.mjs` (Node 22+). Full Vite/Laravel runtime and browser verification must be done on the local installation. No new scientific assertions are added; remaining Phase 6 source review is pending. The original data includes 80 IDs and 79 unique browse entries.

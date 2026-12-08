# Jurassify Edition 06.0 — Core Exploration

Apply to Edition 05.5. Stop the local server, extract this patch into the project root, replace files, and run `Update Jurassify.bat`. The footer and build verification should identify 2.0 / 06.0. No dependencies or database migrations are needed.

## Routes
- `/timeline`: selectable geological periods, climate, evolutionary events, featured creatures and links into the encyclopedia and atlas.
- `/atlas`: searchable/filterable modern map, zoom-dependent marker grouping, clickable group lists, zoom-to-record, reset, fullscreen view and theme-aware tiles. The homepage no longer loads Leaflet or map tiles.
- `/dinogallery`: creature encyclopedia with combined filters, sorting, favorite-only view, filtered spotlight and 24-card incremental rendering.
- `/creatures/{id}`: dedicated profile with overview, facts, discovery, references, notes, favorites and related records. All original IDs resolve to their record, including legacy 33.
- `/explorer`: existing local collection continues to work; saved names link to their original ID's profile.

The original data file and collection storage key are unchanged. The active pages consume `public/data/creatures-v6.json`. All 80 original IDs and images are retained; browsing consolidates duplicate Suchomimus ID 33 into primary ID 79. Existing notes/favorites on either ID remain separate and reachable through Collection. The unidentified Sinaspider record is explicitly unconfirmed. Crocodylus and Meiolania are represented as later-life records. 51 records have selected source-checked facts (including the duplicate); the other 29 require further research. These numbers do not indicate full scientific peer review. 49 records have reviewed approximate regional locations (48 distinct browsable records). These are manually selected geographic region markers, not precise fossil occurrence coordinates. Other legacy points are hidden by default; enable explicitly to view unverified data. An unresolved identity is never mapped. Unknown numeric measurements remain null. Original descriptions and diet/category/period fields not checked against a source are provisional, not confirmed. References attached to each reviewed record identify the sources used; raw Paleobiology Database query links are research starting points only. The geological timeline uses rounded ICS boundaries and contextual NHM/USGS references. Illustrations are not verified anatomical reconstructions.

## Design and performance
No 3D, Spline, autoplay, new dependencies or continuous animations. Existing images and uncropped banner styling retained. The atlas imports Leaflet only on the atlas page; its dark appearance styles the existing OSM tile layer, not a separate tile provider. Internet access is required for basemap tiles. No account required.

## Validation
- Run `node --experimental-strip-types --test tests/exploration.test.mjs tests/explorer-collection.test.mjs` with Node 22 (19 tests passed in the editing environment).
- PHP syntax checks passed for routes and updated route test. TypeScript transpilation/syntax and local import path checks passed for 16 changed frontend files. CSS parse passed. Full dependency-based build and browser testing remain pending: the editing environment has no installed project dependencies or Composer.
- On Windows, stop the running server and run `Update Jurassify.bat`. Verify Edition 06.0 in the footer. Hard refresh. Check all five nav links and Collection, direct-link profile and Back, filters together, clearing filters after an era link, sorting, 24-card pagination, note/favorite persistence, cluster click and zoom, atlas reset/fullscreen/Escape and both themes on desktop/mobile. Verify no atlas map requests on the homepage. Optionally run `php artisan test --filter=FoundationRoutesTest` after the production build.

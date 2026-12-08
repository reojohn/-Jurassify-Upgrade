# Edition 09.1 — Compact mobile layout and Atlas touch fix

Apply over the uploaded Edition 09.0 project. Stop the server, extract this ZIP into
the project root, run Update Jurassify.bat and hard refresh.

## Changes
- Compact permanent six-link navigation; icon Back on phones, labeled Back within pages.
- Reduced mobile section/card spacing, two-column creature grid, responsive filters and artwork.
- On mobile, Atlas starts at a wider world view; zoom out to level 0 if necessary.
- Marker clicks continue to work, with a delayed fallback for stationary single-finger taps.
- Sidebar specimen buttons directly contain the image and text; Zoom and Profile remain separate.
- Shared specimen modal uses the already-installed Radix Dialog dependency. On mobile it opens
  as a scrollable bottom sheet with a persistent Close button. It is portaled above the
  normal and full-screen map, and also used by the Explorer Hub.
- No changes to local collection/progress keys, creature data, database, dependencies, or media.

## Local smoke test
Test portrait widths 320, 375/390, 430 px and landscape, on a real Android or iPhone if available:
1. Confirm all six navigation links remain visible; no horizontal page scrolling.
2. Open Atlas. Tap an individual marker and a grouped marker. Confirm card appears and group
   picker works. Close, tap the same marker again, then try sidebar image/name/empty space.
3. Pinch zoom, pan and tap +/−; map gestures should not open the specimen card.
4. Expand map, tap a marker, close card, exit full screen.
5. Scroll the card to actions and notes; save favorite/note, refresh, verify in Explorer Hub.
6. Check all other pages and both themes. Verify desktop dialogs and keyboard Escape.

Validation in editing environment: all 48 existing data/regression tests passed; five modified
TSX files passed TypeScript transpilation syntax checks; CSS parsed; release script syntax passed.
Touch-enabled browser smoke test was attempted but Chromium navigation was blocked by environment
policy. Full Vite/Laravel build and real-device interaction remain unverified.

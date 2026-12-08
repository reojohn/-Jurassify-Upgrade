# Jurassify Edition 05.2 — static exhibition update

This package supersedes both earlier Phase 5 packages and includes their corrected creature images. It expects the Phase 4 account-free baseline already installed.

1. Stop the running Jurassify server and any Developer Mode terminal. Close its tabs.
2. Extract this package into the project root, replacing existing files (do not extract into another nested folder).
3. Double-click `Update Jurassify.bat`. Confirm the printed directory is correct, and that the launcher reports `Verified Jurassify Edition 05.2 in the production build.`
4. Open http://127.0.0.1:8000 and press Ctrl+Shift+R. The hero should say **Before our time.** The footer shows **FIELD GUIDE · 2.0 / 05.2**.

The launcher checks that port 8000 is free before building and refuses to start an old/incorrect edition. No processes are terminated, and no database or browser collection is reset. If the port is busy, stop its owner manually rather than killing other projects.

New design: full-width editorial cinematic hero, archive facts, period artwork, four linked exploration cards, illustrated story, atlas and journal invitation. Desktop and mobile have non-collapsible top navigation, visible Back controls, and independent Home links on all secondary public pages. Back uses same-origin public history when available, then known internal navigation/referrer or Home; on a direct Home visit it scrolls to the top.

Removed names/group from public active pages, retired the menu drawer and live 3D viewer including the direct scene HTML. The optimized optional intro is a prerecorded video, not a live 3D viewer. No new libraries; no automatic video; no WebGL or Spline requests on active pages. Original repository history and project attribution remain in source documentation. Unused legacy source files and original images remain for rollback. Preserve any applicable licensing/attribution terms when publishing.

Static checks are not a production build or a real Windows test. Confirm navigation, images, collection persistence, and theme on localhost.

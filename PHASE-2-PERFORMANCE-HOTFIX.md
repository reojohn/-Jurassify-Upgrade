# Phase 2 — Laptop-friendly performance hotfix

Apply after Phase 2 and its build fix. Close the browser tab and stop the local server before rebuilding. Extract into the project root, then run `php artisan view:clear` and `npm run build`. Start with Start Jurassify.bat. No dependency install, database reset or .env edits are required.

- Homepage uses a still from the original cinematic instead of auto-playing or looping 4K video. Play the 720p intro manually; it closes on completion, Escape, timeout, failure, or hidden tab.
- Spline backgrounds default to static images, are opt-in via an isolated iframe, and stop when offscreen or hidden or another scene is selected. Only enable if the laptop is stable. Original external scene URLs are unchanged.
- Leaflet waits until near the timeline or explicit request; it uses small marker thumbnails, stable icons and no zoom/fade animation. Scroll-wheel zoom is disabled; zoom buttons remain.
- Smaller story and portrait assets, less backdrop blur, no fixed-background parallax, disabled continuous custom animations. Original assets remain intact.
- Static syntax/media checks only in this environment; run a production build and browser smoke test on Windows. Verify login, notes, favorites, timeline filters, markers, contact and optional intro. Optional 3D relies on the external Spline service and is not tested here.

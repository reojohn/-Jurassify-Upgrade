# Phase 4 — Museum design system

Apply after Phase 2, its build and performance fixes, and Phase 3. This is an incremental overlay, not a complete repository. Stop the existing Laravel/Vite processes before replacing files. Export your collection if desired. Double-click `Update Jurassify.bat` after extracting; the script prepares runtime folders, clears generated Laravel caches, runs the frontend build (which generates Wayfinder routes), and launches the normal server only if successful. Open http://127.0.0.1:8000. Use `Start Jurassify.bat` for later ordinary launches. Use `Setup Jurassify.bat` only for initial setup or changed dependencies; `Developer Mode.bat` is optional and runs Laravel and Vite without a queue listener. No new dependencies, database migrations or environment changes in Phase 4. If a Vite hot marker remains, stop Vite before removing the marker.

## Design
- Shared CSS tokens: dark obsidian/forest, warm amber, fossil ivory; light theme with ivory and darker text. System fonts and Georgia display headings; no external font requests.
- Sticky responsive navigation, active routes, theme toggle and collection counter. Shared headings, buttons, panels, inputs, and focus states.
- New gallery card treatment and 80 compressed WebP gallery images, separate from the smaller map markers. Existing detail images and dataset retained.
- Consistent collection, creature detail, atlas, feature, credit, resource, feedback and footer styling. Story link now opens the public story page with all five original illustrated chapters, labeled fictional. Original artwork, team credits, and external feedback destination preserved (verify authorization before public deployment).
- All prior performance protections retained: optional 3D and cinematic intro, lazy map and gallery images, no new continuous animations. The map still uses the existing filter logic and modern geography; scientific data corrections and the full homepage redesign are later phases.

## Local smoke test
1. Update launcher completes; site opens normally.
2. Verify desktop and narrow mobile navigation, theme switching and persistence on all public pages, map filters, creature details, and collection count.
3. Save a favorite and note, reload, export/import, and confirm old saved entries survive.
4. Open the story from Home and the nav. Verify credits, optional video/3D, and feedback layout without submitting test data to the external service unless authorized.
5. Confirm no flicker, check browser console, and observe CPU/GPU on the target laptop. Avoid enabling optional 3D if it causes display instability.

Production build and browser/Windows launcher validation must be performed locally; no runtime results are implied by static checks.

# Phase 4 — Navigation and landing-page refinement

Apply on top of Phase 4, then run `Update Jurassify.bat` with the old server stopped.

- Removed developer profiles, technology stack section and external contact form from the rendered homepage. Original contributor credits remain in the footer and original source is accessible from the drawer. No personal emails are rendered in the footer.
- Added a three-era exhibit using existing compressed gallery artwork and real links to the gallery prefiltered by period. The gallery still supports ordinary search.
- Added a collection invitation after the map, using the existing favorites, notes and backup functionality. No new backend data or services.
- Added a left-side navigation drawer on every public page. Native dialog provides modal focus handling, Escape, close button and outside-click dismissal. Desktop keeps direct navigation links; compact displays use the drawer. Both themes supported.
- Start, Update and Developer Mode now check a Vite marker's loopback port before removing a stale marker. Active, remote, malformed and inconclusive markers stop the launcher instead of killing processes or deleting ambiguous files. Stop existing servers before updating. The marker check is not a substitute for stopping development processes.
- No new dependencies, full-size artwork, auto-playing videos or automatic 3D scenes. Original inactive component files are retained for rollback; they are no longer imported on the public homepage.
- Static checks and collection unit tests performed. Local Windows launcher, build and browser testing still required.

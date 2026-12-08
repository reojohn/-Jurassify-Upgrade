# Phase 9 — System Optimization (Edition 09.0)

Apply this patch over Edition 08.0 (including prior Phase 7 story artwork fix). Stop the local server, extract at the project root, run `Update Jurassify.bat`, then hard-refresh the browser. No database changes, dependency installation or storage reset are needed. The launcher verifies the release and reports production JavaScript/CSS sizes; the report is informational and never deletes anything.

## Changes

- One shared in-flight archive request with an in-memory result cache; aborted consumers stop waiting independently and failed requests remain retryable. Data URL is versioned to avoid a stale older response.
- Atlas markers use the original optimized 72 × 72 WebP marker assets instead of full gallery images. Icons are memoized across unrelated updates, with a safe DOM construction and a fallback on image error. Existing grouped count badges, zoom modes, sidebar card clicks, specimen dialogs, full-screen controls and source-review restrictions remain intact. ResizeObserver handles changing map dimensions.
- Smaller responsive variants of five existing editorial illustrations; desktop originals remain available through srcset. No artwork or creature information is replaced. The existing story artwork hotfix remains unchanged.
- Encyclopedia text search defers the expensive result update while the input stays responsive. The 24-item initial rendering batch remains unchanged. Existing filters and sort options remain available.
- No-op local discovery updates avoid redundant React state updates when the snapshot is unchanged; existing storage keys and data schemas remain intact.
- Six permanent navigation links and Explorer Hub remain accessible. Narrow screens wrap navigation and actions; measured header height offsets anchor navigation and story chapters. Reduced-motion preferences apply to story chapter jumps.
- Atlas/video/page splitting from earlier phases retained; no new dependencies. No obsolete source or original assets are deleted by this patch. Inactive legacy code remains outside the active page allowlist for rollback. Physical cleanup and final deployment packaging are deferred until Phase 10 to avoid breaking references.

## Measured asset sizes

- 80 gallery WebP files: 2,118,020 bytes combined.
- 80 marker WebP files: 71,748 bytes combined (96.61% smaller). These are full library totals, not bytes fetched on any single map view.
- 5 original editorial WebP files: 879,124 bytes combined.
- 5 new smaller variants: 311,022 bytes combined (64.62% smaller). Actual browser selection depends on viewport, pixel density and layout. The original files are retained, so repository size increases by the size of the variants.
- Hero: 127,720 → 47,850 bytes for the 960 px alternative (62.54% smaller).

## Local verification

1. Run the update launcher and confirm Edition 09.0 is verified. Copy the build-size audit if performance is still problematic.
2. Open Home with DevTools Network and cache disabled; confirm no atlas tiles, 3D code or intro video load until requested. Scroll to the story panel and confirm its artwork appears.
3. Check Atlas mouse wheel, plus/minus, pinch zoom, full-screen, clustered specimen cards, sidebar entry clicks, filters and profile links. Markers should request `/optimized/markers/` files. Review the map at different viewport widths.
4. Search Encyclopedia rapidly, combine filters and use Load more. Open a profile and confirm favorite and discovery state remain correct.
5. Confirm existing notes, history, achievements, quiz results and backups remain available. Check both appearances, 320/375/768px and desktop layouts, keyboard focus and reduced motion.
6. Compare actual before/after task-manager CPU/GPU, memory and DevTools timings with the same viewport, network, cache and page. Do not infer FPS improvement from image sizes alone.

Run regression checks with Node 22: `node --experimental-strip-types --test tests/*.test.mjs`. Run the read-only build audit after `npm run build` using `node scripts/report-build-size.mjs`.

## Verification and limits

48 automated data/asset checks passed; 12 changed frontend files parsed; standalone data modules passed TypeScript checking; CSS parsed and responsive artwork integrity verified. Full Vite compilation, Laravel runtime, visual mobile checks, Windows launchers and performance profiling require the user's installation (dependencies are not installed here). Optional AI remains disabled unless configured; scientific dataset verification is still pending for provisional records. No claims of measured FPS, CPU, GPU, or network load time are made.

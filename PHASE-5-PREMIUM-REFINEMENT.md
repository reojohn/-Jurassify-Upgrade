# Phase 5 — Premium design and creature artwork repair

Apply after Phase 4 Navigation Refinement. This supersedes the earlier Phase 5 premium design draft. Stop Jurassify, extract at the project root, replace files, then run Update Jurassify.bat.

- New static cinematic hero and four generated featured-species artworks, correctly assigned. AI artwork is illustrative, not scientific verification.
- Rebuild gallery and map thumbnails with correct alpha compositing. Existing illustrations are preserved for all other species; source quality limits remain.
- Shared Back button uses same-origin navigation history when available and otherwise returns Home (or scrolls to top on Home).
- Existing collection storage format preserved; recover earlier draft editorial image references for known dataset IDs. No database reset or dependency installation.
- No continuous new animations or backdrop filters. The original video and optional 3D are still on demand.
- Original credits and minimal footer retained.

Validation: 10 collection tests passed; 13 JS/TS files transpiled without syntax diagnostics; generated WebP assets decoded and checked. Production build, mobile and browser validation are required locally because installed dependencies are unavailable here. Check homepage artwork, era links, gallery species cards, notes, favorites after reload, theme switch, and Back from Gallery/Story/My Collection.

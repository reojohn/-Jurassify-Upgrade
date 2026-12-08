# Edition 08.0 — Discovery Lab

Apply this ZIP on top of Phase 7 and the story artwork hotfix. Stop the local server, replace files, run Update Jurassify.bat, and hard-refresh. No dependency or database changes. Navbar has six permanent navigation links plus Explorer Hub; the mobile links use two rows.

## Features
- Compare up to three source-reviewed creatures on a shared linear metre scale, with a 1.7 m human height reference. Artwork is not to scale. Unknown measurements are not estimated. The current archive supplies the underlying evidence; no new scientific validation is claimed.
- Five-question quizzes in Mixed, Periods, Diet, Size and Geography. Feedback and profile links appear after answers. Only completed rounds persist; restarting or leaving discards the unfinished round.
- Eight achievement milestones and four educational challenges derive from current favorites, notes, discoveries and quiz progress. They are not permanent trophies if underlying progress is reset.
- Research guide offers source-backed archive facts without an AI key. Optional AI is off by default. The guide uses reviewed records; no personal journal or history is sent to the server.
- Existing v1 and v2 collection backups remain importable. Version 2 adds optional learning statistics. Repeated backup imports merge quiz counts using maximum (not sum) to avoid duplicate counting; distinct attempts on different devices cannot be accurately added. Existing favorites and notes remain independent. Reset quiz results from Explorer Hub settings.

## Optional AI configuration (local only)
Default mode needs nothing. To enable generative responses locally, add these to your private `.env`, using a fresh project-specific Groq API key and an available chat-completion model ID from https://console.groq.com/docs/models:

```dotenv
JURASSIFY_AI_ENABLED=true
JURASSIFY_AI_KEY=YOUR_NEW_PRIVATE_KEY
JURASSIFY_AI_MODEL=YOUR_SUPPORTED_MODEL_ID
```

Run Update Jurassify.bat to clear config caches. Do not commit `.env`. Do not use APP_ENV=local in a public deployment. The endpoint is intentionally unavailable outside Laravel's local environment and limited to five requests/minute per client and 30/hour globally. The selected public record and typed question are sent to Groq only on explicit submission; answers may be incorrect and should be checked against sources. AI endpoint has not been live-tested. Provider limits or charges may apply. Endpoint reference: https://console.groq.com/docs/api-reference.

## Local verification
- Run `node --experimental-strip-types --test tests/*.test.mjs` on Node 22+.
- Run `php artisan test --filter=FoundationRoutesTest` to confirm the public Lab route resolves. Run `php artisan test --filter=DiscoveryLabTest` to test AI disabled outside local mode.
- Check comparisons, all five quiz topics, feedback and persisted scores, achievement and challenge progress, export/import, reset, dark/light mode, narrow viewport, and Back links.
- Verify 06.3 map popup interactions, story artwork, and existing favorites are unchanged.
- Production build, Laravel runtime and browser validation require local dependencies. Scientific verification of provisional records remains a separate task.

# Jurassify 2.0 — Phase 2 technical foundation

## Installation (Windows)

1. Back up your local working tree and existing `.env` and SQLite database, if present. Stop any running development servers. Apply these changes to the clone of the original project, not the groupmate's repository.
2. Extract the changed-files ZIP into the root of `jurassify-upgrade` and overwrite the matching files. The archive deliberately excludes `.git`, `.env`, database data, dependencies, and large unchanged media.
3. From Git Bash in the project root, remove two obsolete tracked files: `git rm -- info.php public/index.html`. Do not delete `public/index.php`.
4. Confirm PHP 8.2+, Composer 2, Node 22.12+ (or a Vite 7-compatible Node LTS release) and npm are installed. On Windows enable the PHP extensions required by Composer/Laravel, including PDO SQLite, mbstring, OpenSSL, fileinfo, curl, XML/DOM. Run `php --ini` to locate the active php.ini. Existing custom DB credentials should remain in your own .env.
5. Double-click `Setup Jurassify.bat` in the project root. It preserves an existing .env and APP_KEY, creates an empty local SQLite file only if absent, applies pending migrations, runs npm install and builds the frontend. An internet connection is required. The old package-lock.json is intentionally retained as a starting point: npm install must resolve and regenerate it on your machine; do not use npm ci until that succeeds. Do not use --force or --legacy-peer-deps to hide errors.
6. Double-click `Start Jurassify.bat`, then open http://127.0.0.1:8000. For development with hot reload, use `composer run dev` instead. Do not start both at once.

## What changed

- Keep Laravel 12, Inertia, React 18, Tailwind 3 and Vite 7; remove conflicting duplicate dependency declarations and unused package wrappers. The external Spline web viewer is unchanged. Add Vite-compatible Node types and Leaflet types; use tailwind-merge 2 with Tailwind 3. The package lock still needs online regeneration.
- Configure Wayfinder with form variants, correct Vite alias and case-sensitive imports, resolve both JSX and TSX pages, and separate production bundling from `npm run types`. Disable unconfigured SSR for the browser-dependent original application; no SSR build is attempted.
- Fix dashboard, story, gallery, settings and named home routes; retain legacy profile URLs with separate route names. Remove duplicate auth registration and let Laravel Fortify own login, registration, logout, reset and 2FA routes. Remove mock login and database diagnostic routes. Remove legacy static index.html and phpinfo file explicitly.
- Replace browser password login with Laravel's existing pages, use real Inertia session identity, and isolate interim browser favorites by user ID. Old browser credentials are discarded when the patched site is opened; old shared favorites are not imported automatically. Browser storage is NOT secure database-backed storage; Phase 3 will address that. Existing demo users need to register real accounts. Never use old shared browser passwords elsewhere; rotate any reused credentials.
- Remove duplicate middleware registration, refresh CSRF handling, fix logged-in menu access, prevent simultaneous intro/hero video playback and add an intro error/timeout fallback. Intro plays once per browser tab session. Original media files and developer credits are unchanged.

## Local verification before proceeding

Run these after setup from Git Bash, in the project root:

```bash
php artisan route:list
npm run build
php artisan test --filter=FoundationRoutesTest
php artisan test
npm run types
```

`npm run types` is separate because the original source contains unresolved type errors and mixed starter-kit code. Do not treat a successful Vite build alone as a full typecheck. Report any failures for the next patch. The new smoke tests are included but have not been executed here. Existing authentication tests may need adjustments for Fortify's behavior; email verification policy, email delivery, and DB-backed favorites are still Phase 3 work.

Browser checklist: home intro/skip, main CTA, story, gallery, timeline/map, register with a new email, log in with correct and incorrect passwords, dashboard, return home via the logo, menu, save a favorite, add a note, log out and sign in with a second account, profile/settings, mobile layout. Confirm /test-db returns 404 and POST /mock-login returns 404 (use a valid same-origin CSRF token for the HTTP request). Check the browser console for errors.

## Validation status

Static checks passed: 75 PHP files linted, 157 JavaScript/TypeScript files parsed, zero unresolved local relative/alias imports (excluding generated and vendor modules), and zero duplicate direct dependency names. These are not runtime or TypeScript semantic checks. The patch has not been run through Composer, npm installation, Vite build, PHPUnit or a browser here because this environment lacks Composer and PDO SQLite and cannot resolve the npm registry. Apply and test locally before committing. Do not deploy this intermediate upgrade publicly until Phase 3 security and full regression tests have passed.

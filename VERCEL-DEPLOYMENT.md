# Jurassify public Vercel build

The Laravel launcher and `npm run build` are unchanged. `npm run build:vercel`
uses the same eight public React pages with a narrow browser navigation adapter
instead of the Laravel/Inertia server. It copies only required public assets.
The optional server-side AI mode is disabled in this static deployment; the
archive research guide remains available. Map tiles require internet access.

Local preflight (Node 22 recommended):
Add `/dist-vercel/` to `.gitignore` before staging files.
1. `npm ci` if dependencies are missing or outdated.
2. `npm run build:vercel`
3. `npm run preview:vercel -- --host 127.0.0.1`
4. Open the displayed URL and test all pages, direct creature URLs, map markers,
   favorites, notes, backup and quizzes. Local storage is origin-specific;
   export from Laravel localhost and import into the deployed Explorer Hub if desired.
5. Stop the preview and commit the source changes (not dist-vercel).

Vercel: import repository, root directory `./`, framework Vite, build
`npm run build:vercel`, output `dist-vercel`, install `npm ci`.
No environment variables are required. Use Node.js 22.x.

This patch is based on the previously supplied project ZIP and Edition 09.1
mobile patch. Production build and actual browser/Vercel testing are required.

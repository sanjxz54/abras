# Deploying the ABRAS Site to GitHub Pages

The short homepage lives in `index.html` and `src/landing.ts`. The full reference is in `guide.html` and `src/main.ts`. Keep the section redirects in `src/landing.ts` in sync with the guide so older forum links keep working. Both entries share the interactive room renderer. The social card is `public/preview.png` (1200 × 630).

## Prerequisites

- A GitHub account or organization
- Git installed locally
- Node.js 20+ (Node 24 recommended in CI) and npm

## Step 1 — Create or configure the repository

- **User/Org root site:** name the repository `<owner>.github.io` (`https://<owner>.github.io/`).
- **Project site:** name the repository `<slug>` (for example `abras`, served at `https://<owner>.github.io/abras/`).

`vite.config.ts` inspects `GITHUB_REPOSITORY` automatically at build time:

| `GITHUB_REPOSITORY` | Emitted Vite `base` | Manifest `id` | `404.html` redirect |
| --- | --- | --- | --- |
| `<owner>/<owner>.github.io` | `/` | `/` | `/` |
| `<owner>/abras` | `/abras/` | `/abras/` | `/abras/` |
| unset (local build) | `./` | `/` | `./` |

## Step 2 — Enable GitHub Pages via GitHub Actions

1. Open repository **Settings → Pages**.
2. Set **Source** to **GitHub Actions**.
3. Push to `main` (or run **Actions → Deploy ABRAS Site to GitHub Pages → Run workflow**).

## Build pipeline & cache-busting guarantees

The workflow in `.github/workflows/deploy.yml` runs `typecheck`, `lint:html`, `lint`, and `build` before uploading `dist/` via `actions/upload-pages-artifact@v5` and deploying via `actions/deploy-pages@v5`.

- **Single `BUILD_ID` stamp:** Derived from `GITHUB_SHA` (first 12 hex chars) or a build timestamp locally, and stamped atomically into `<meta name="x-build">`, `dist/version.json`, and `dist/sw.js`.
- **Fastly 600 s freshness bypass:** GitHub Pages serves static HTML with `cache-control: max-age=600`. An esbuild-minified inline `<head>` script fetches `version.json?_=<ts>` with `cache: 'no-store'` and reloads once through `?v=<build>` if a newer deploy is live, then cleans the query string via `history.replaceState`.
- **Service Worker (`public/sw.js`):** Races a timestamped `?_b=<ts>` navigation fetch against the cached shell (`1.2 s` timeout), uses `redirect: 'manual'` for captive-portal resilience, caches hashed `/assets/` bundles cache-first, namespaces Cache Storage per scope (`abras-site:<slug>:<build>`), and falls back to `offline.html` offline.
- **Zero render-blocking CSS:** `inlineBuiltStylesheet()` inlines the built CSS into both HTML entries and deletes the separate `.css` file from `dist/assets/`.

## Local validation & preview

```bash
npm run typecheck
npm run lint:html
npm run lint
npm run build
npm run preview
```

Test project-page and root-page output paths locally:

```bash
GITHUB_REPOSITORY=sanjxz54/abras npm run build
GITHUB_REPOSITORY=sanjxz54/sanjxz54.github.io npm run build
```

## Custom domain (optional)

1. Configure your custom domain under **Settings → Pages → Custom domain**.
2. Add a `CNAME` file containing the domain at the repository root (or inside `public/CNAME` so Vite copies it to `dist/CNAME`).
3. Point your DNS CNAME/ALIAS record at `<owner>.github.io`.

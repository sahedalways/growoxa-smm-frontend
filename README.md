# Growoxa / Growoxa — Next.js

The existing site migrated to **Next.js 16 (App Router), React 19**, with its original responsive design, imagery, Tailwind theme, content and interactions preserved.

## Run locally

Requires Node.js 20.9+ (Node.js 22 recommended).

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Servers bind to `0.0.0.0` for container/live-preview access.

```sh
npm run build
npm start
```

`npm run serve` is a compatibility shortcut for the Next.js development server on port 4173; it no longer starts Python's static server.

## Project structure

- `app/` — React server components for every original public page, root layout, per-page SEO metadata, and the custom 404 page.
- `components/PageScripts.jsx` — hydration-safe, ordered loading of the existing interaction scripts. Scripts are loaded once per document, including in React Strict Mode.
- `components/PlatformServiceCard.jsx`, `components/ServiceCatalogExplorer.jsx`, `lib/platforms.js`, `lib/service-catalog.js` — server-rendered platform examples plus the searchable `/services/catalog/` example catalog. The catalog supports platform/type filters, search, sorting, expandable details, and platform-prefilled URLs such as `/services/catalog/?platform=instagram`. Its rates and limits are illustrative, not live provider data. `/services/platform/?platform=instagram` and the other platform query URLs retain their existing behavior, including the unavailable-platform state. Platform content and metadata now also work without JavaScript.
- `public/assets/` — original images and SVGs, available at the same `/assets/...` URLs.
- `public/scripts/` — preserved menu, tabs, search, reading, FAQ, animation and demo-form behavior. About/API inline data was extracted into `about-data.js` and `api-data.js`.
- `input.css`, `public/styles.css`, `tailwind.config.js` — original Tailwind 3 theme and custom styling. The compiled stylesheet is imported by the root layout and remains accessible at `/styles.css` for legacy/static previews.
- `tests/` — desktop/mobile browser smoke tests, interaction checks, and optional pixel comparisons.

Existing trailing-slash page URLs are preserved. Old `/index.html` and nested `/.../index.html` URLs redirect to their Next.js equivalents.

Navigation deliberately uses normal `<a>` links rather than client-side `next/link` transitions: the retained DOM-based interactions expect a fresh document, and a full navigation reliably clears their listeners, observers and timers. This is a preservation-first migration, not a redesign or a complete rewrite of the interaction layer.

## Editing styles

The production build regenerates CSS automatically. While developing, rebuild the stylesheet after changing markup classes or `input.css`:

```sh
npm run build:css
# or, while editing
npm run watch:css
```

Tailwind scans `app/`, `components/`, and the retained browser scripts. Keep Tailwind on version 3 unless explicitly migrating the theme and custom CSS as well.

The migration also repairs an existing malformed media query caused by an unfinished animation-pause selector, which Next.js's CSS parser rejected. A scoped hidden-state rule also prevents flex utilities from overriding the blog filter's visibility toggles.

## Tests

```sh
npx playwright install --with-deps chromium
npm test
```

Tests start a production build/server automatically unless one is already running on port 3000. Both desktop (1440 px) and mobile (390 px) layouts are covered. Reports, traces and screenshots remain ignored by Git.

For minimal Linux sandboxes without installed browser libraries, an optional npm-bundled Chromium is available:

```sh
SMM_BUNDLED_CHROMIUM=1 npm test
```

To compare full-page screenshots with a separately running original static site:

```sh
BASELINE_URL=http://127.0.0.1:4173 npm test
```

The comparison checks dimensions and pixel differences with reduced motion and all images loaded, without storing large image baselines in the repository.

## Customer dashboard

`/dashboard/` is a real, authenticated customer panel wired to the Laravel backend (`skyasmm-backend`) through a same-origin BFF — see `API_CONTRACT.md` in that repo for the endpoint contract.

- `app/api/**` — route handlers that call Laravel with a server-side bearer token. The token lives in an httpOnly `pg_auth` cookie set by the login/register handlers; it is never exposed to page JS, and the browser only ever talks to same-origin `/api/*`.
- `app/dashboard/**` — overview, new order (catalog → live server-side quote → place), orders (filter, cancel, refill), and funds (balance, top-up requests, transaction history).
- `middleware.js` — redirects signed-out visitors away from `/dashboard/**` and signed-in visitors away from `/login/` and `/register/`.
- `lib/bff.js`, `lib/server-api.js`, `lib/client-api.js` — cookie/origin helpers, the server-side Laravel client (with pagination URLs rewritten so the backend origin never reaches the browser), and the browser-side fetch/error helpers.

Point the BFF at a running backend with `API_URL` in `.env.local` and set `PUBLIC_API_URL` to the customer-facing site origin (for example `https://growoxa.com`). That keeps the browser docs on the public URL while the server still reaches the private admin backend. Keep `COOKIE_SECURE=true` outside local development. Marketing forms (newsletter, contact) and the forgot-password page remain demos — the backend exposes no newsletter, contact or password-reset API yet.

## Existing demo limitations

Marketing pages retain placeholder claims, API configuration and Netlify canonical/social URLs. Update those URLs and verified business details before deploying under a different domain.

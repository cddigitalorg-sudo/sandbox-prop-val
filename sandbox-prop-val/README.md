# Duval Property Value Review — Front End

A static React (Vite) front end implementing:

- **Public intake form** — the 7-section "Fast Triage" wizard (Sections A–G:
  contact, property, details, case theory, condition, uploads,
  acknowledgments) plus a landing page and confirmation page.
- **Admin panel** — sign-in, a submissions dashboard with search/filter, a
  case detail view (intake answers, uploads, triage output, recommendation
  override, internal notes), and a triage-rules settings page.

This is a **front-end only** app. It expects a backend API (see the Phase 1
MVP spec) to exist at the URL you configure in `VITE_API_BASE_URL`. No
backend is included here.

## Project structure

```
src/
  api/client.js          ← all backend calls (fetch wrapper)
  components/            ← shared UI: header/footer, stepper, file upload,
                            admin layout, stamp/status badges, form controls
  context/AuthContext.jsx← admin sign-in state
  pages/                 ← one file per route, intake wizard steps in
                            pages/intake/
  styles/app.css         ← the ONLY stylesheet — every component is styled
                            from here with "pv-" prefixed classes
  utils/                 ← constants, validation, intake form helpers
public/.htaccess         ← copied as-is into the build output
```

## Setup

```bash
npm install
cp .env.example .env.local
# edit .env.local — at minimum set VITE_API_BASE_URL
npm run dev
```

## Environment variables

See `.env.example` for the full list and important notes. Short version:

- `VITE_API_BASE_URL` — **required**. Your backend API's base URL.
- Everything else is optional (branding strings, an optional Google Places
  key for address autocomplete, an optional reCAPTCHA site key, upload size
  limits).
- **This is a static app — anything in `VITE_*` vars is publicly visible in
  the shipped JavaScript.** Never put real secrets (API secret keys, email
  service credentials, signing keys) in this front end; those belong in your
  backend only.

## Build for static hosting

```bash
npm run build
```

This produces `dist/`, a plain set of HTML/CSS/JS files (plus the copied
`.htaccess`) ready to upload to any static host — e.g. via FTP/SFTP/cPanel
to the document root for `app.domain.com`.

1. Run the build with your **production** env vars set (Vite bakes
   `VITE_*` values in at build time — see "Setting env vars for the build"
   below).
2. Upload everything inside `dist/` (including the hidden `.htaccess` file)
   to your web root.
3. Confirm HTTPS is enforced and that deep links like
   `/admin/submissions/42` load correctly on refresh (the `.htaccess`
   handles this by routing unknown paths to `index.html` for React Router).

### Setting env vars for the build

Depending on your host/CI:

- **Local build**: put real values in `.env.local` before running
  `npm run build` (this file is git-ignored).
- **CI/CD pipeline** (GitHub Actions, etc.): set `VITE_API_BASE_URL` and any
  other variables as pipeline/job environment variables before the build
  step.
- **Static hosting dashboards** that support build-time env vars
  (Netlify/Vercel/Cloudflare Pages/cPanel CI, etc.): set them in that
  dashboard's environment settings.

There is no way to change these values *after* the build without rebuilding
— a static bundle has no server-side runtime to read fresh env vars from.

## Notes on the admin panel

- Auth is a simple bearer-token flow: `POST /auth/login` returns a token,
  which is stored in `localStorage` and sent as `Authorization: Bearer …` on
  subsequent admin requests (see `src/api/client.js`).
- For a production deployment, consider having your backend issue an
  httpOnly session cookie instead of a token the JS can read — that's more
  resistant to XSS. The current approach is intentionally simple for a
  Phase 1 MVP and is easy to swap out in `src/api/client.js` /
  `src/context/AuthContext.jsx` without touching any page components.

## Backend endpoints this app expects

| Method & path                              | Purpose                                  |
|----------------------------------------------|-------------------------------------------|
| `POST /intake`                                | Submit the public form (multipart)        |
| `POST /auth/login`                            | Admin sign-in → `{ token, admin }`        |
| `GET /submissions?search=&recommendation=&page=` | List submissions for the dashboard     |
| `GET /submissions/:id`                        | Full case detail                          |
| `PATCH /submissions/:id`                      | Save recommendation override/notes        |
| `POST /submissions/:id/notes`                 | Add an internal note                      |
| `GET /submissions/:id/uploads/:fileId/url`    | Get a permissioned file URL               |
| `GET /settings`                               | Load triage threshold settings            |
| `PUT /settings`                               | Save triage threshold settings            |

Adjust `src/api/client.js` if your backend's contract differs.

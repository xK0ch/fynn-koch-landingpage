# fynn-koch-landingpage

Landing page for [fynn-koch.de](https://fynn-koch.de), `www.fynn-koch.de` redirects there. The
contact form posts to `/api/`, nginx in this container forwards it to the `mail-service` container over
`proxy-net`, so the form needs no CORS.

The container publishes no ports. The reverse proxy in the repo
[reverse-proxy](https://github.com/xK0ch/reverse-proxy) routes the domain here and handles the
certificates. New subdomains are added there, not in this repo.

## Local development

The landing page is a static site built with [Vite](https://vite.dev/) and TypeScript.

```bash
npm install
npm run dev        # Vite dev server with hot reload at http://localhost:5173
npm run build      # Production build to dist/ (runs tsc first)
npm run preview    # Serve the production build locally to verify it
```

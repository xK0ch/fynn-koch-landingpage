# fynn-koch-landingpage

Personal landing page of Fynn Koch with projects, resume links and a contact form. It is a static site built with Vite and TypeScript.
Live: [fynn-koch.de](https://fynn-koch.de)

## Requirements

| Tool    | Version |
| ------- | ------- |
| Node.js | 26      |
| npm     | 11      |

## Structure

```
index.html            German home page
en.html               English home page
impressum.html        Legal notice (German only)
datenschutz.html      Privacy policy (German only)
src/
├── main.ts           Photo lightbox and contact form
├── style.css         Page styles, imports the other CSS files
├── tokens.css        Design tokens: spacing, type, colors
└── base.css          Reset and global defaults
public/
└── icons.svg         SVG sprite with the Font Awesome icons
nginx.conf            Static file server and /api/contact proxy
```

## Run locally

| Command           | Effect                                                     |
| ----------------- | ---------------------------------------------------------- |
| `npm ci`          | Installs the dependencies                                  |
| `npm run dev`     | Starts the dev server at http://localhost:5173             |
| `npm run build`   | Type-checks and builds the site to `dist/`                 |
| `npm run preview` | Serves the production build                                |

The contact form only works locally if the [mail-service](https://github.com/xK0ch/mail-service) runs at http://localhost:8080. Without it, the form shows an error message.

## Deployment

The site runs as an nginx container behind the [reverse-proxy](https://github.com/xK0ch/reverse-proxy). The container publishes no ports. The Traefik labels in `docker-compose-fynn-koch-landingpage.yml` route `fynn-koch.de` to it and redirect `www.fynn-koch.de`. The reverse-proxy repo handles the certificates.

1. Create the Docker network `proxy-net` once on the server: `docker network create proxy-net`.
2. Run the Jenkins pipeline. It builds the image and starts the container with `docker compose -f docker-compose-fynn-koch-landingpage.yml up --build -d`.

## Decisions

**Two HTML files per language.** `index.html` and `en.html` repeat the same markup with different text. A template system would need a Vite plugin, and two pages are easy to keep in sync by hand.

**Status texts in the HTML.** The contact form reads its status messages from `data-*` attributes on the form. Each page keeps all its text in one file.

**SVG sprite instead of the Font Awesome library.** The library added about 95 KB of JavaScript for six icons. To add an icon, copy its path from Font Awesome Free into a new `<symbol>` in `public/icons.svg`. Keep the license comment in that file.

**Lightbox photo loads on first open.** The image uses `data-src`, and `main.ts` sets `src` when the dialog opens. Chromium loads `loading="lazy"` images in a closed dialog immediately, so the attribute does not help.

**Only `/api/contact` goes to the mail-service.** nginx forwards no other API path. The internal `/api/send` endpoint stays unreachable from the internet.

**Long cache only for `/assets/`.** Vite adds a content hash to the file names in `/assets/`, so nginx caches them for one year. Files from `public/` keep their names and use the default cache rules.

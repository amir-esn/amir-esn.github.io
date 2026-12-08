# amirhoseinesnaasharan.github.io

Bilingual (English / Persian, LTR / RTL) portfolio built with React and Vite, plus a front-end only
interactive demo of the Arya Trade Management System at `/demo/`. Hosted for free on GitHub Pages.

## Commands
```bash
npm install          # first time; commit the generated package-lock.json
npm run dev          # local development server
npm test             # unit tests (Node test runner)
npm run build        # production build in dist/ (Vite + scripts/postbuild.mjs)
npm run preview      # serve dist/ locally
npx playwright install chromium && npm run test:e2e   # browser tests against dist/
```
Node.js 18.20.5 or newer (see `.nvmrc`). Vite 6, React 19, Persian font: Vazirmatn (`@fontsource-variable/vazirmatn`, served from this site).

## Structure
```
src/
  app/App.jsx                 page selection and layout
  pages/                      Home, Project (case study), NotFound
  components/                 header, footer, theme toggle (shared by site and demo)
  features/portfolio/         home page sections, portfolio grid, hire form
  features/arya-demo/         interactive demo
    data.js                   fictional dataset generated from a fixed seed
    logic.js                  pure business rules (sales, profit, receivables, stock, validation)
    storage.js                validated localStorage persistence of visitor edits
    useDemoStore.js           React state + persistence
    components/, tabs/        UI
  content/                    texts, services and projects (edit these to update the site)
  lib/                        routing helpers and theme
  styles/                     design tokens and site styles
scripts/postbuild.mjs         per-page HTML with SEO tags, CSP, sitemap.xml, 404.html
tests/                        unit tests; tests/e2e/ browser tests
```
No router, state or i18n library: the site has three page types and two languages, so plain modules are enough.

## Deployment
Pushing to `main` runs `.github/workflows/deploy.yml`: `npm ci`, unit tests, build, browser tests, then deploy to Pages.
Set **Settings → Pages → Source** to **GitHub Actions** once (the publish script does this through the API).

## Content rules
- Only published projects (`published: true`) appear. `kind: 'private'` entries show a card with a demo-request link and no case-study page.
- Images are listed as `{ src, caption: { en, fa } }` and live in `public/images/`.
- The CRM entry stays unpublished until its content is written from the product catalog.
- Screenshots must come from the real project and contain no client data.
- All demo data is fictional.

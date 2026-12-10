# Engineering Automation Portfolio

Portfolio of Syed Shabeer Ahmed M, Design-to-Manufacturing Engineer. Four browser-only demos built with React, TypeScript and Vite.

All demo data is fictional. The applications these demos illustrate live in separate private repositories, and no source, data, credentials or documents from them are included here. The CAD Pilot demo is a recorded example with two prebuilt revisions; no AI model runs on the site. The email archive never requests mailbox access.

## Demos

| Demo | Route |
| --- | --- |
| RFQ Comparison Tool | `#/rfq-comparison` |
| CAD Pilot | `#/cad-pilot` |
| DTM App for Door Design Reviews | `#/dtm-door-review` |
| Outlook Email Archive | `#/email-archive` |

Hash routes are used so direct links work on GitHub Pages when opened or refreshed.

## Develop

Requires Node 20 or later.

```bash
npm install
npm run dev        # local dev server
npm test           # unit tests for the demo logic
npm run build      # type-check and production build into dist/
npm run preview    # serve the production build
```

## Deploy to GitHub Pages

The Vite `base` is `/engineering-automation-portfolio/`, so the repository must be named `engineering-automation-portfolio`.

1. Create the repository and push `main`.
2. In the repository, open Settings, then Pages, and set Source to GitHub Actions.
3. The workflow in `.github/workflows/deploy.yml` tests, builds and publishes on every push to `main`.

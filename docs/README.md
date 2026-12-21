# Chara AI Website Documentation

## Direct index

- [PHASE 01-16 plan 1.md](<PHASE 01-16 plan 1.md>) - consolidated website phase history and implementation notes.
- [DEPLOYMENT_CHECKLIST.md](DEPLOYMENT_CHECKLIST.md) - build, publication, and release checks.
- [DESIGN_INVENTORY.md](DESIGN_INVENTORY.md) - source design and published asset inventory.

## Phase documentation rule

When a new website phase is completed, summarize its decisions, changed areas, validation output, and remaining work in the active consolidated phase plan. Rename the file to cover the latest phase range; for example, update the current consolidated plan to cover the latest completed phase. Remove a superseded standalone phase note after its information has been merged, then update this README and all links to the consolidated plan. Preserve important historical details and distinguish recorded results from validation run in the current phase.

Write documentation as UTF-8 without a BOM. Keep new text ASCII-safe and avoid damaged or substituted punctuation.

## Build validation

Run from the website project root:

```powershell
npm run build
```

Verify the generated `dist/` output and the official download links before publication. Do not substitute guessed URLs for missing official links.


Latest PHASE 15 verification: `npm run build` completed successfully (Tailwind CSS and Vite built four HTML pages; exit code 0). The i18n audit found 263 matching ID/EN keys and 325 mapped HTML translation attributes with no missing keys. Browser visual checks at 360px, 768px, and 1440px were not run because Playwright/Puppeteer and a browser executable are unavailable. Google Play and GitHub Releases APK URLs remain empty until confirmed; APKPure remains configured.

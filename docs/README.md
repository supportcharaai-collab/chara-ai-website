# Chara AI Website Documentation

## Direct index

- [PHASE 01-18 plan 1.md](<PHASE 01-18 plan 1.md>) - consolidated website phase history and implementation notes.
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


Latest PHASE 18 verification: `npm run build` completed successfully (exit code 0); Vite built four pages. Indonesian and English contain 273 matching translation keys, with no missing keys among the translated attributes in the four HTML pages. The three screenshot WebP files, `dist/app-ads.txt`, and `dist/.well-known/assetlinks.json` are present. Protected source hashes match their pre-phase values. Browser viewport checks were unavailable because this environment has no browser automation package or browser executable. The active GitHub Releases v1.0.3 and APKPure links remain configured; Google Play remains unavailable.

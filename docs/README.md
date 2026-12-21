# Chara AI Website Documentation

## Direct index

- [PHASE 01-19 plan 1.md](<PHASE 01-19 plan 1.md>) - consolidated website phase history and implementation notes.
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


Latest PHASE 19 verification: `npm run build` passed (exit code 0; wall duration 3.85 seconds). The ID and EN dictionaries each have 271 unique matching keys, and all 368 translated attribute occurrences across four pages map successfully. Protected source hashes are unchanged and both protected files are present in `dist/`. Browser viewport and manual Android checks were not run.

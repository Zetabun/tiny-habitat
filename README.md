# Tiny Habitat 0.73.0

## Play online

https://zetabun.github.io/tiny-habitat/

## Play offline

Download the repository, then open `dist/index.html` in a modern browser. The file contains the full game, editable JavaScript, pixel art and audio code. It runs without a build step or an internet connection.

Your progress lives in the browser. To move an existing game, export your save from Settings in the original game, then import the JSON file in Settings in the new copy. Importing replaces progress in the destination. Keep the exported file as a backup.

## Continue development

- Read `AGENTS.md` for the current features, controls, save format and release checklist.
- Use `Tiny Habitat Game Design Document.pdf` for the original vision. Some ideas in the PDF are planned for later releases.
- Edit the files in `src`, then run `node tools/build.cjs` to join them into `dist/index.html`. Never edit that page itself. Keep the documentation and relevant tests up to date with any changes.
- To run every test, install Node.js and run `node tools/test.cjs` from this folder. Node.js 24 was used for this package. No additional packages are required.
- `AGENTS.md` is the short guide for anyone changing the game. It leads to the right code, notes and tests.

## Hosting

GitHub Pages serves the contents of `dist` only. Every push to `main` runs all the tests, then deploys if they pass. See `.github/workflows/pages.yml`. The hidden `.openai/hosting.json` file identifies the original Site. It is unnecessary for offline play or an independent web host.

Imported from the source snapshot of 27 December 2026, original commit `a4fffd07380a4b578aee473354e683ca34562532`.

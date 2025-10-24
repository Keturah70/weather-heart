# Contributing

Thanks for your interest in contributing! This project is a small static demo — please keep changes minimal and focused.

Quick checklist
- Fork the repo and create a branch for your change.
- Run the smoke test locally: `npm ci` then `npm test`.
- If you add or change browser-visible behavior, run the E2E tests: `npm run test:e2e` (requires Playwright browsers; first run `npx playwright install`).
- Include a short description in your PR explaining why the change is needed.

When adding a new weather type
1. Add a new entry to `weatherConfig` in `script.js` (keys: `cursor`, `heartColor`, `elements`, `infoText`, `countries`).
2. Add a `.weather-btn` in `index.html` with `data-weather="<key>"`.
3. Add corresponding styles in `style.css` for `body.<key>` if desired.
4. Add tests if your change affects DOM ids or bootstrapping behavior.

Contact
- For questions, open an issue or a draft PR with your proposed changes.

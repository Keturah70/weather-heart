# Agent / Contributor Guide

Purpose
- Provide richer guidance to humans and AI agents working on this repo. Use this file for non-trivial edits, PR checklists, and example prompts for assistants.

Project overview (short)
- Single-page, client-side only static site. No build system. Core runtime is `script.js` which manages state, cursor/heart animation, and a small mock geolocation mapping.
- Visuals are in `style.css`; emoji/element lists partly live in `elements.js` and the `weatherConfig` object inside `script.js`.

When to modify which file
- `script.js`: business logic, physics (spring/damping), `weatherConfig` shape and `setWeather()` contract. If changing behavior, keep `setWeather(weatherKey)` semantics unchanged (updates body class, cursor, color, and active button).
- `elements.js`: canonical place for emoji lists if you want to separate content from logic. If you add new weather types, mirror the shape used in `weatherConfig`.
- `style.css`: theme and per-weather visuals. Modify CSS variables and `body.<weather>` selectors to change visuals.

Key runtime contracts (keep stable)
- setWeather(weatherKey)
  - Inputs: weatherKey (string matching `weatherConfig` keys)
  - Side effects: sets document.body.className, updates `weatherCursor` text, sets `--heart-color` CSS variable, updates `.info` text and toggles `.weather-btn.active`.
- weatherConfig entries
  - Required keys per entry: `cursor`, `heartColor`, `elements` (array), `infoText`, `countries` (array)

DOM IDs / selectors used by logic (explicit)
- `#heartContainer` — main floating container for the heart
- `#heart` — the heart element
- `#weatherCursor` — floating cursor element (emoji)
- `.weather-btn[data-weather="<key>"]` — buttons to switch weather; `dataset.weather` is read to set weather
- `#speed` — numeric speed indicator
- `#locationInfo` — text displaying detected location and weather

Developer workflows (practical)
- Run locally: open `index.html` in a browser. For cross-origin/feature parity, use a static server (e.g., `python -m http.server` or `Start-Process index.html` in PowerShell).
- Tests: this repo uses a tiny jsdom smoke test (see `test/smoke.test.js`). The test verifies `index.html` loads and required DOM elements exist.
- To run tests locally (Windows PowerShell):
```powershell
npm ci
npm test
```

PR checklist (minimal)
- The change preserves `setWeather` contract or updates callers accordingly.
- When adding a new weather key, add: `weatherConfig` entry in `script.js`, a `.weather-btn` in `index.html` with `data-weather` matching the key, and styles in `style.css` (optional: add emojis to `elements.js`).
- UI: test in browser (open `index.html`) and verify the heart follows the cursor and the selected theme shows correct color/cursor.
- Add/update unit/smoke tests if you changed DOM ids or bootstrapping behavior.

AI / assistant-specific guidance
- Make minimal, atomic edits. This is a demo-level project — avoid adding heavy infra without permission.
- If you add build tooling or CI beyond the smoke test, create `package.json` and document reasoning in PR description.
- Use exact DOM ids and `dataset.weather` in suggestions. Example: "Update `weatherConfig.hot.elements` to add '🌶️' and update `elements.js` accordingly." Use code references like `script.js:weatherConfig.hot.elements` when proposing edits.

Examples (prompts for assistants)
- "Add a new weather type `breezy` with cursor '🍃', heartColor '#7ee7a6', and elements ['🍃','🌿','💨']. Add a `.weather-btn` in `index.html` and styles `.breezy` background in `style.css`. Keep `setWeather` behavior." 
- "Make the heart pulse slower on `cold` weather: change `--heart-color` via `setWeather('cold')` and add `.cold .heart-shape { animation-duration: 2.5s; }` in `style.css`."

Where to ask questions
- Open an issue or a draft PR. For agent-assisted edits, leave a clear PR description explaining the change and why.

Notes
- Geolocation detection is mocked in `script.js` (function `getCountryFromCoordinates`). If you integrate a real geo API, isolate the integration and keep `setWeather` contract stable.
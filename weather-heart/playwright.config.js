/** Playwright config for the weather-heart project. */
const config = {
  testDir: 'tests',
  timeout: 30000,
  use: {
    headless: true,
    // Base URL used in tests; the CI job will start a static server on port 8080.
    baseURL: 'http://localhost:8080'
  },
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } }
  ]
};

module.exports = config;

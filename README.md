# Playwright Page Object Model

A practice project for learning Playwright and the Page Object Model (POM).
Tests and page classes use TypeScript. Chromium is the enabled browser.

## Structure

```text
pages/
  BasePage.ts          Shared navigation and action helpers
.env.example          Environment variable template
playwright.config.ts  Browser, base URL, retries, and report settings
tsconfig.json         TypeScript settings
package.json          Project dependencies
package-lock.json     Locked dependency versions
```

## Setup

Requires Node.js 20.12 or later and internet access.

1. Install dependencies:

   ```sh
   npm ci
   ```

2. Install Chromium:

   ```sh
   npx playwright install chromium
   ```

3. Create the local environment file:

   ```sh
   cp .env.example .env
   ```

The configuration loads `.env` locally. Existing environment variables take precedence.
CI does not load `.env`. Set required variables in the CI secret settings.
Keep `.env` private. `.env.example` contains no credentials and can be committed.

## Test configuration

The base URL is `https://the-internet.herokuapp.com`.
Test files belong in `tests/`. Feature branches add the test suites.
Tests run without a visible browser window by default.

Run available tests with `npx playwright test`.
Open the HTML report with `npx playwright show-report`.
Reports are saved in `playwright-report/`. Test artifacts are saved in `test-results/`.
Keep reports, traces, and saved authentication state private.

## Page objects

Page classes extend `BasePage`. It provides shared navigation, click, fill,
and visibility helpers. It accepts locator objects and string selectors.

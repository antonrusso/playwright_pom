# Playwright Page Object Model

A practice project for learning Playwright and the Page Object Model (POM). Tests are written in TypeScript. Page classes keep page actions and locators separate from tests.

Tests cover login and checkboxes on [The Internet](https://the-internet.herokuapp.com).

## Tools

- **Playwright Test** — runs tests, controls browsers, and checks results.
- **TypeScript** — used for tests and page classes.
- **Node.js and npm** — run the tools and install dependencies.
- **Chromium** — the enabled test browser.

## Structure

```text
pages/
  BasePage.ts          Shared navigation and action helpers
  LoginPage.ts         Login actions and failure checks
  SecurePage.ts        Login success check and logout action
  CheckboxesPage.ts    Checkbox actions and state checks
  ManagePage.ts        Creates page objects when first used
tests/
  login.spec.ts        Valid and invalid login tests
  checkboxes.spec.ts   Checkbox tests
.env.example          Environment variable template
playwright.config.ts  Browser, base URL, retries, and report settings
tsconfig.json         TypeScript settings
package.json          Project dependencies
package-lock.json     Locked dependency versions
```

Page classes extend `BasePage`. Tests access them through `ManagePage`.

## Setup and run

Requires Node.js 20.12 or later and internet access.

Tests run in Chromium without a visible browser window by default.

1. Install dependencies:

   ```sh
   npm ci
   ```

   `npm ci` removes the existing `node_modules` folder and installs the exact dependency versions from `package-lock.json`.

2. Install Chromium:

   ```sh
   npx playwright install chromium
   ```

3. Create the local environment file:

   ```sh
   cp .env.example .env
   ```

4. Set `E2E_USERNAME` and `E2E_PASSWORD` in `.env`.

   Use the public demo credentials shown on [the login page](https://the-internet.herokuapp.com/login).
   Keep `BASE_URL=https://the-internet.herokuapp.com`, or set it to the site you want to test.
   The configuration loads `.env` when the file exists. Existing environment variables take precedence.
   Keep `.env` private. It is excluded from Git. `.env.example` contains no credentials and can be committed.

5. Run tests:

   ```sh
   npx playwright test
   ```

6. Open the HTML report:

   ```sh
   npx playwright show-report
   ```

Reports are saved in `playwright-report/`. Test artifacts are saved in `test-results/`.
Login tests disable traces, screenshots, and videos to reduce credential exposure.
Keep reports, traces, and saved authentication state private. Existing artifacts can still contain cookies and local file paths.

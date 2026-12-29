// Create a page object manager (PomManager) for each test that requests pm.
// Use the manager to access page objects such as LoginPage and SecurePage.
// Provide a valid user object for authentication tests.

import { test as base } from "@playwright/test";
import PomManager from "../pages/ManagePage";

// Read the variables loaded by playwright.config.ts or supplied by CI.
const username = process.env.E2E_USERNAME;
const password = process.env.E2E_PASSWORD;

// Validate credentials when this file is imported.
if (!username || !password) {
    throw new Error(
        "Set E2E_USERNAME and E2E_PASSWORD in .env or CI settings.",
    );
}

const user = { username, password };

type MyFixtures = {
    pm: PomManager;
    validUser: { username: string; password: string };
};

export const test = base.extend<MyFixtures>({
    // Reuse Playwright's page object.
    // Create the PomManager with the page object and pass it to the test.
    pm: async ({ page }, use) => {
        await use(new PomManager(page));
    },
    // Plain value fixture (available to all tests that import this test).
    validUser: user,
});

export { expect } from "@playwright/test";

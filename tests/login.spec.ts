import { test } from "@playwright/test";
import ManagePage from "../pages/ManagePage";

// Login traces can contain credentials and session cookies.
test.use({ trace: "off", screenshot: "off", video: "off" });

test.describe("Login flow", () => {
    let mp: ManagePage;

    // Before each test, create a new ManagePage (and thus new objects)
    test.beforeEach(({ page }) => {
        mp = new ManagePage(page);
    });

    test("Login with valid credentials", async () => {
        const username = process.env.E2E_USERNAME;
        const password = process.env.E2E_PASSWORD;
        if (!username || !password) {
            throw new Error(
                "Set E2E_USERNAME and E2E_PASSWORD in .env or your CI secret settings.",
            );
        }

        await mp.loginPage.openLoginPage();
        // Enter valid credentials and submit
        await mp.loginPage.userLogin(username, password);
        // Assert successful login on secure page
        await mp.securePage.assertSuccess();
    });

    test("Login with invalid credentials", async () => {
        await mp.loginPage.openLoginPage();
        await mp.loginPage.userLogin("invld", "invld");
        await mp.loginPage.assertFailedLogin();
    });
});

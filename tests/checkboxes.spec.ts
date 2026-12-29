import { test, expect } from "../fixtures/pom.fixture";

// We drop beforeEach: `pm` (PomManager) is injected
// pm is provided by our custom fixture, alongside Playwright’s core `page` fixture.
test.describe("Checkboxes Page", () => {
    // Destructured page here is coming from Playwright’s BUILT-IN fixture
    // same page with use without POM
    test("Check the first box and uncheck the second", async ({ pm, page }) => {
        // Use POM to open checkboxes page and check the first checkbox
        await pm.checkboxesPage.openCheckboxesPage();
        await pm.checkboxesPage.checkFirstBox();

        // ── About `page` below ───────────────────────────────────────────
        // • `page` comes from Playwright’s BUILT-IN fixture;
        // our pom.fixture merely extends the default set, so `page`, `context`, etc. are still available.
        // • It is the exact SAME tab that PomManager is working on.
        // • Safe to use for one-off utilities (screenshot, tracing, network intercepts).  It does *not* open a new tab or context.
        // • Keep business interactions (click, fill, asserts) inside POM.
        await expect(page).toHaveScreenshot("checkboxes-after-check.png");

        // Quick ad-hoc assertion using the BasePage `locator()` helper
        await expect(
            pm.checkboxesPage.locator("form#checkboxes"),
        ).toBeVisible();
    });

    test("Uncheck all checkboxes", async ({ pm }) => {
        await pm.checkboxesPage.openCheckboxesPage();
        await pm.checkboxesPage.uncheckFirstBox();
        await pm.checkboxesPage.uncheckSecondBox();
        await pm.checkboxesPage.assertCheckboxesState(false, false);
    });
});

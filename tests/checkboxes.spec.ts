import { test, expect } from "@playwright/test";
import ManagePage from "../pages/ManagePage";

test.describe("Checkboxes Page", () => {
    let mp: ManagePage;

    test.beforeEach(({ page }) => {
        mp = new ManagePage(page);
    });

    test("Check the first box and uncheck the second", async () => {
        await mp.checkboxesPage.openCheckboxesPage();
        await mp.checkboxesPage.checkFirstBox();
        await mp.checkboxesPage.uncheckSecondBox();
        await mp.checkboxesPage.assertCheckboxesState(true, false);
    });

    test("Uncheck all checkboxes", async () => {
        await mp.checkboxesPage.openCheckboxesPage();
        await mp.checkboxesPage.uncheckFirstBox();
        await mp.checkboxesPage.uncheckSecondBox();
        await mp.checkboxesPage.assertCheckboxesState(false, false);
    });
});

import { BasePage } from "./BasePage";
import { expect } from "@playwright/test";
import type { Locator, Page } from "@playwright/test";

// This page is using reusable locators and requires a constructor
export class CheckboxesPage extends BasePage {
    // Declare reusable locators
    protected readonly firstBox: Locator;
    protected readonly secondBox: Locator;
    protected readonly form: Locator;

    constructor(page: Page) {
        // Call the constructor of the BasePage class to make this.page available
        super(page);
        // Initialize reusable locators
        this.firstBox = page.locator("form#checkboxes input").nth(0);
        this.secondBox = page.locator("form#checkboxes input").nth(1);
        this.form = page.locator("#checkboxes");
    }

    /** Navigate to page and verify form is visible. */
    async openCheckboxesPage() {
        await this.goToUrl("/checkboxes");
        await this.basePageExpectVisible(this.form);
    }

    async checkFirstBox() {
        // playwright method `check` is used to check the checkbox
        await this.firstBox.check();
    }

    async uncheckFirstBox() {
        // playwright method `uncheck` is used to uncheck the checkbox
        await this.firstBox.uncheck();
    }

    async checkSecondBox() {
        // playwright method `check` is used to check the checkbox
        await this.secondBox.check();
    }

    async uncheckSecondBox() {
        // playwright method `uncheck` is used to uncheck the checkbox
        await this.secondBox.uncheck();
    }

    /** Validate expected checked / unchecked state. */
    async assertCheckboxesState(
        firstBoxChecked: boolean,
        secondBoxChecked: boolean,
    ) {
        await expect(this.firstBox).toBeChecked({ checked: firstBoxChecked });
        await expect(this.secondBox).toBeChecked({ checked: secondBoxChecked });
    }
}

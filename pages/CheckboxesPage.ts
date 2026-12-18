import { BasePage } from "./BasePage";
import { expect } from "@playwright/test";
import type { Locator, Page } from "@playwright/test";

export class CheckboxesPage extends BasePage {
    // Declare reusable locators
    protected readonly firstBox: Locator;
    protected readonly secondBox: Locator;
    protected readonly form: Locator;

    constructor(page: Page) {
        super(page);
        this.firstBox = page.locator("form#checkboxes input").nth(0);
        this.secondBox = page.locator("form#checkboxes input").nth(1);
        this.form = page.locator("#checkboxes");
    }

    async openCheckboxesPage() {
        await this.goToUrl("/checkboxes");
        await this.basePageExpectVisible(this.form);
    }

    async checkFirstBox() {
        await this.firstBox.check();
    }

    async uncheckFirstBox() {
        await this.firstBox.uncheck();
    }

    async checkSecondBox() {
        await this.secondBox.check();
    }

    async uncheckSecondBox() {
        await this.secondBox.uncheck();
    }

    async assertCheckboxesState(
        firstBoxChecked: boolean,
        secondBoxChecked: boolean,
    ) {
        await expect(this.firstBox).toBeChecked({ checked: firstBoxChecked });
        await expect(this.secondBox).toBeChecked({ checked: secondBoxChecked });
    }
}

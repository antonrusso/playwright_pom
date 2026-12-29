import { BasePage } from "./BasePage";
import { expect } from "@playwright/test";

// this page is using inline locators, inline locators are defined directly in the methods, not as class properties.
export class LoginPage extends BasePage {
    /* Public business actions */
    async openLoginPage() {
        await this.goToUrl("/login");
    }

    async userLogin(username: string, password: string) {
        // Fill username and password fields using helper from BasePage:
        await this.basePageFill(this.page.getByLabel("Username"), username); // playwright selecotor
        await this.basePageFill("#password", password); // CSS selector
        await this.basePageClick("xpath=//button[contains(., 'Login')]"); // XPath selector
    }

    // Assert failed login message
    async assertFailedLogin() {
        await this.basePageExpectVisible(this.page.locator("#flash")); // playwright selector
        await expect(this.page.locator("#flash")).toContainText(
            "Your username is invalid!",
        );
    }
}

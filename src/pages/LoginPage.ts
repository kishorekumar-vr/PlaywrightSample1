import { Page } from "@playwright/test";
import HomePage from "./HomePage";

export default class LoginPage {
    private readonly usernameInputLocator = "#username";
    private readonly passwordInputLocator = "#password";
    private readonly loginButtonLocator = "#login";
    constructor(private page: Page) {}

    async navigateToLoginPage() {
        await this.page.goto("/");
    }  

    async fillUsername(username: string) {
        await this.page.locator(this.usernameInputLocator).fill(username);
    }

    async fillPassword(password: string) {
        await this.page.locator(this.passwordInputLocator).fill(password);
    }

    async clickLoginButton() {
        await this.page.locator(this.loginButtonLocator).click()
        .catch((error) => {
            console.error("Error clicking login button:", error);
        }); 
        const homePage = new HomePage(this.page);
        return homePage;
    }
}
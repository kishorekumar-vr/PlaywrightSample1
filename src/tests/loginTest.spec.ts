import { test } from "@playwright/test";    
import LoginPage from "../pages/LoginPage";

test("Login Test", async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigateToLoginPage();
    await loginPage.fillUsername("vrkishore2006@gmail.com");
    await loginPage.fillPassword("Geethalaya@0308");

    const homePage = await loginPage.clickLoginButton();
    await homePage.expectServiceTitleToBeVisible();
});

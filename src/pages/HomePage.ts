import { Page,expect } from "@playwright/test";

export default class HomePage {
    private readonly servicetitleLocator = "Service";
    constructor(private page: Page) {}

    async expectServiceTitleToBeVisible() {
        await expect(this.page.getByTitle(this.servicetitleLocator)).toBeVisible({ timeout: 15000 });
    }
}
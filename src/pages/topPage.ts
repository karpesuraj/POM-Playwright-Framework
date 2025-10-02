
import { Page } from "playwright/test";

class topPage {
    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async launchApp() {
        await this.page.setViewportSize({ width: 1280, height: 720 });
        await this.page.waitForTimeout(2000);
        await this.page.goto('https://www.saucedemo.com/v1/');
        await this.page.waitForLoadState('load');
    }
}
export {topPage};
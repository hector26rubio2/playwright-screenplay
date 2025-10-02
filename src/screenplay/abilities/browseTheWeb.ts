import { Page } from '@playwright/test';

export class BrowseTheWeb {
    constructor(private page: Page) { }

    static using(page: Page) {
        return new BrowseTheWeb(page);
    }

    async visit(url: string) {
        await this.page.goto(url);
    }

    async click(selector: string) {
        await this.page.click(selector);
    }
}

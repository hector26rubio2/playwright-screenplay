import type { LoginStrategy } from '../loginStrategy';
import { Page } from '@playwright/test';

export class LoginByUI implements LoginStrategy {
    async login(page: Page, username: string, password: string): Promise<void> {
        await page.goto('/login');
        await page.fill('#username', username);
        await page.fill('#password', password);
        await page.click('#submit');
    }
}

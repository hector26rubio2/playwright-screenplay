import type { LoginStrategy } from '../loginStrategy.js';
import { Page, request } from '@playwright/test';

export class LoginByAPI implements LoginStrategy {
    async login(page: Page, username: string, password: string): Promise<void> {
        const context = await request.newContext();
        const response = await context.post('/api/login', {
            data: { username, password },
        });
        const token = (await response.json()).token;
        await page.addInitScript(token => {
            window.localStorage.setItem('auth_token', token);
        }, token);
    }
}

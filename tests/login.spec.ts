import { test } from '@playwright/test';
import { UserFactory } from '../src/factories/userFactory.js';
import { LoginByUI } from '../src/strategies/strategies/byUI.js';

test('Login con Strategy', async ({ page }) => {
  const user = UserFactory.create('user');
  const strategy = new LoginByUI();

  await strategy.login(page, user.username, user.password);
  await page.waitForSelector('#dashboard');
});

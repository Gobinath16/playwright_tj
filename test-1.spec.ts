import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://v3-lts-eetestsystem.tooljet.com/login/qa-automation?redirectTo=/');
  await page.getByRole('textbox', { name: 'Email *' }).fill('test1@tooljet.com');

  await page.getByRole('textbox', { name: 'Password *' }).fill('password');
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();
  await page.getByRole('button', { name: 'Create an app' }).click();

  await page.getByRole('textbox', { name: 'Enter app name' }).fill('TESTING_APP');
  await page.getByRole('button', { name: '+ Create app' }).click();
  await page.getByRole('button', { name: 'Skip (1/6)' }).click();
  
  await expect(page).toHaveTitle(/TESTING_APP/);
});
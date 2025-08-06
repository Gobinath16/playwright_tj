import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://v3-lts-eetestsystem.tooljet.com/login');

  await page.getByRole('textbox', { name: 'Email *' }).fill('test1@tooljet.com');

  await page.getByRole('textbox', { name: 'Password *' }).fill('password');
 
  await page.getByRole('button', { name: 'Sign in', exact: true }).click();

    await page.getByTestId('import-dropdown-menu').click();

  await page.getByRole('button', { name: 'Choose from template' }).click();
  await page.getByRole('button', { name: 'Admin portal' }).click();
 
  await page.getByRole('button',{name:'Create Application from Template'}).click();
});
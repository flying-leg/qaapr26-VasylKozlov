import { test, expect } from '@playwright/test';

test('Successful `Sign in` flow test', async ({ page }) => {
 
  await page.goto('https://conduit.mate.academy/user/login');
  await page.getByPlaceholder('Email').fill('vasyl_test@test.com');
  await page.getByPlaceholder('Password').fill('12345678');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.waitForURL('https://conduit.mate.academy/');
  await page.getByText('Your Feed').click();
});

import { test, expect } from '@playwright/test';

test('Successful `Sign in` flow test', async ({ page }) => {

  const uniqueId = Date.now();
  const username = `User_${uniqueId}`;
  const email = `user_${uniqueId}@gmail.com`;
  const password = 'SecurePass123!';

  await page.goto('https://conduit.mate.academy/user/register');
  await page.getByPlaceholder('Username').fill(username);
  await page.getByPlaceholder('Email').fill(email);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Sign up' }).click();

  await expect(page.getByText('Your Feed')).toBeVisible();
  await page.getByRole('link', { name: 'Settings' }).click();
  await page.getByRole('button', { name: 'Or click here to logout.' }).click();

  await page.goto('https://conduit.mate.academy/user/login');
  await page.getByPlaceholder('Email').fill(email);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();

  await expect(page.getByText('Your Feed')).toBeVisible();
});

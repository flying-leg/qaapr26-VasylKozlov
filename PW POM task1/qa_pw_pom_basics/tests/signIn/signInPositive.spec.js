import { test, expect } from '@playwright/test';

test('Successful `Sign in` flow test', async ({ page }) => {
  const email = 'user_1783350310566@gmail.com'; 
  const password = 'SecurePass123!'; 

  await page.goto('https://conduit.mate.academy/user/login');
  await page.getByPlaceholder('Email').fill(email);
  await page.getByPlaceholder('Password').fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();
  
  await expect(page.getByText('Your Feed')).toBeVisible();
});

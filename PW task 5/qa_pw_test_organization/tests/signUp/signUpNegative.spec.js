import { test, expect } from '@playwright/test';

test.describe('Sign up negative tests', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto('https://conduit.mate.academy/user/register');
  });

  test('Assert error message for empty username in Sign up form', async ({ page }) => {
    await page.getByPlaceholder('Email').fill('test_negative@gmail.com');
    await page.getByPlaceholder('Password').fill('SecurePass123!');
    await page.getByRole('button', { name: 'Sign up' }).click();
    await expect(page.getByRole('list').nth(1)).toContainText('username');
    await expect(page.getByRole('list').nth(1)).toContainText('Username must start with a letter');
  });

  test('Assert error message for empty email in Sign up form', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('TestUser');
    await page.getByPlaceholder('Password').fill('SecurePass123!');
    await page.getByRole('button', { name: 'Sign up' }).click();
    await expect(page.getByRole('list').nth(1)).toContainText('email');
    await expect(page.getByRole('list').nth(1)).toContainText('This email does not seem valid');
  });

  test('Assert error message for empty password in Sign up form', async ({ page }) => {
    await page.getByPlaceholder('Username').fill('TestUser');
    await page.getByPlaceholder('Email').fill('test_negative@gmail.com');
    await page.getByRole('button', { name: 'Sign up' }).click();
    await expect(page.getByRole('list').nth(1)).toContainText("password:can't be blank");
  });

});
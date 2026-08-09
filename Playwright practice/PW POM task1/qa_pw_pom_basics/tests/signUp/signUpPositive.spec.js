import { test, expect } from '@playwright/test';
import { SignUpPage } from '../../src/pages/SignUpPage';

test('Successful `Sign up` flow test', async ({ page }) => {
  const signUpPage = new SignUpPage(page);
  await signUpPage.navigate();

  const uniqueId = Date.now();
  
  await signUpPage.signUp(`User_${uniqueId}`, `user_${uniqueId}@gmail.com`, 'SecurePass123!');

  await expect(page.getByText('Your Feed')).toBeVisible();
});

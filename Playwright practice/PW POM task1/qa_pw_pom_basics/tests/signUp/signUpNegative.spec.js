import { test } from '@playwright/test';
import { SignUpPage } from '../../src/pages/SignUpPage';

test.describe('Sign up negative tests', () => {
  let signUpPage;

  test.beforeEach(async ({ page }) => {
    signUpPage = new SignUpPage(page);
    await signUpPage.navigate();
  });

  test('Assert error message for empty username in Sign up form', async () => {
    await signUpPage.signUp('', 'test_negative@gmail.com', 'SecurePass123!');
    await signUpPage.assertErrorMessage('username');
    await signUpPage.assertErrorMessage('Username must start with a letter');
  });

  test('Assert error message for empty email in Sign up form', async () => {
    await signUpPage.signUp('TestUser', '', 'SecurePass123!');
    await signUpPage.assertErrorMessage('email');
    await signUpPage.assertErrorMessage('This email does not seem valid');
  });

  test('Assert error message for empty password in Sign up form', async () => {
    await signUpPage.signUp('TestUser', 'test_negative@gmail.com', '');
    await signUpPage.assertErrorMessage("password:can't be blank");
  });
});

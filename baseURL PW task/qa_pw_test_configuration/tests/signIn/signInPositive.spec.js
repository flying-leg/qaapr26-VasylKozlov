import { test } from '@playwright/test';
import { SignInPage } from '../../src/pages/SignInPage';
import { HomePage } from '../../src/pages/HomePage';

test('Successful `Sign in` flow test', async ({ page }) => {
  test.setTimeout(20000);
  
  const signInPage = new SignInPage(page);
  const homePage = new HomePage(page);
  
  const email = 'jon@gmail.com'; 
  const password = '1'; 

  await signInPage.open();
  await signInPage.fillEmailField(email);
  await signInPage.fillPasswordField(password);
  await signInPage.clickSignInButton();
  
  await homePage.assertYourFeedTabIsVisible();
});

import { test, expect } from '@playwright/test';

test('Assert customer has correct bank data', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/customer');
  
  await page.locator('#userSelect').selectOption({ label: 'Hermoine Granger' });
  await page.getByRole('button', { name: 'Login' }).click();
  
  const accountInfo = page.locator('.borderM > div:nth-child(3)');
  await expect(accountInfo).toContainText('Account Number : 1001');
  await expect(accountInfo).toContainText('Balance : 5096');
  await expect(accountInfo).toContainText('Currency : Dollar');
});
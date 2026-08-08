import { test, expect } from '@playwright/test';

test('Assert the empty transactions list has correct values', async ({ page }) => {
  await page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/customer');
  
  await page.locator('#userSelect').selectOption({ label: 'Albus Dumbledore' });
  await page.getByRole('button', { name: 'Login' }).click();
  
  await page.getByRole('button', { name: 'Transactions' }).click();
  
  const tableHeader = page.locator('table thead');
  await expect(tableHeader).toContainText('Date-Time');
  await expect(tableHeader).toContainText('Amount');
  await expect(tableHeader).toContainText('Transaction Type');
  
  await expect(page.locator('table tbody tr').first()).toBeHidden();
});

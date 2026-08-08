import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';

test('Assert the deposit can be opened', async ({ page }) => {
  const amount = faker.number.int({ max: 100 }).toString();

  await page.goto('https://www.globalsqa.com/angularJs-protractor/BankingProject/#/customer');
  
  await page.locator('#userSelect').selectOption({ label: 'Harry Potter' });
  await page.getByRole('button', { name: 'Login' }).click();
  
  await page.getByRole('button', { name: 'Deposit' }).click();
  await page.getByPlaceholder('amount').fill(amount);
  await page.getByRole('form').getByRole('button', { name: 'Deposit' }).click();
  
  await expect(page.getByText('Deposit Successful')).toBeVisible();
  await expect(page.getByText(`Balance : ${amount}`)).toBeVisible();
  
  await page.getByRole('button', { name: 'Transactions' }).click();
  await expect(page.getByRole('table')).toBeVisible();
  
  await page.reload();
  
  const firstRow = page.locator('table tbody tr').first();
  await expect(firstRow.locator('td').nth(1)).toHaveText(amount);
  await expect(firstRow.locator('td').nth(2)).toHaveText('Credit');
});
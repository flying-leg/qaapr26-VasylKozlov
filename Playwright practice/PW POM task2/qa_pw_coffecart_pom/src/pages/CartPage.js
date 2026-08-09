import { expect } from '@playwright/test';

export class CartPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.cartList = page.getByRole('list').nth(1);
    this.emptyCartMessage = page.getByText('No coffee, go add some.');
    this.checkoutTotalText = page.getByTestId('checkout');
  }

  // Відкрити кошик за прямим посиланням
  async open() {
    await this.page.goto('https://coffee-cart.app/cart');
  }

  // Перезавантажити сторінку
  async refresh() {
    await this.page.reload();
  }

  // Допоміжний метод для отримання елемента товару (listitem) у кошику
  getCartItem(coffeeName) {
    return this.cartList.getByRole('listitem').filter({ hasText: coffeeName });
  }

  // Перевірка параметрів товару в кошику (назва, ціна за одиницю, загальний кост рядка)
  async assertCartItemDetails(coffeeName, expectedUnitText, expectedTotalCost) {
    const item = this.getCartItem(coffeeName);
    await expect(item.locator('div').nth(0)).toContainText(coffeeName);
    if (expectedUnitText) {
      await expect(item.locator('div').nth(1)).toContainText(expectedUnitText);
    }
    if (expectedTotalCost) {
      await expect(item.locator('div').nth(3)).toContainText(expectedTotalCost);
    }
  }

  // Перевірка видимості товару в кошику
  async assertCartItemVisibility(coffeeName, shouldBeVisible = true) {
    const item = this.getCartItem(coffeeName);
    if (shouldBeVisible) {
      await expect(item).toBeVisible();
    } else {
      await expect(item).toBeHidden();
    }
  }

  // Перевірка повідомлення порожнього кошика
  async assertEmptyCartMessageVisibility(shouldBeVisible = true) {
    if (shouldBeVisible) {
      await expect(this.emptyCartMessage).toBeVisible();
    } else {
      await expect(this.emptyCartMessage).toBeHidden();
    }
  }

  // Натиснути "Видалити все" (хрестик) для конкретної кави
  async removeAllOfCoffee(coffeeName) {
    await this.page.getByLabel(`Remove all ${coffeeName}`).click();
  }

  // Зменшити кількість на 1 (кнопка мінус)
  async removeOneOfCoffee(coffeeName) {
    await this.page.getByRole('button', { name: `Remove one ${coffeeName}` }).click();
  }

  // Збільшити кількість на 1 (кнопка плюс)
  async addOneOfCoffee(coffeeName) {
    await this.page.getByRole('button', { name: `Add one ${coffeeName}` }).click();
  }

  // Перевірка Total в самому кошику
  async assertCartTotal(expectedTotal) {
    await expect(this.checkoutTotalText).toContainText(expectedTotal);
  }
}

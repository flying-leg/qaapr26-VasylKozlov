import { expect } from '@playwright/test';

export class MenuPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.cartPageLink = page.getByLabel('Cart page');
    this.checkoutTotalButton = page.getByTestId('checkout');
    this.promoMessage = page.getByText("It's your lucky day! Get an extra cup of Mocha for $4.");
    this.acceptPromoButton = page.getByRole('button', { name: 'Yes, of course!' });
    this.declinePromoButton = page.getByRole('button', { name: "Nah, I'll skip." });
  }

  // Метод відкриття сторінки
  async open() {
    await this.page.goto('https://coffee-cart.app/');
  }

  // Клік по чашці кави
  async clickCoffeeCup(coffeeName) {
    await this.page.getByTestId(coffeeName).click();
  }

  // Перехід у кошик
  async goToCart() {
    await this.cartPageLink.click();
    await this.page.waitForURL('https://coffee-cart.app/cart');
  }

  // Перевірка загальної суми (Total) на кнопці меню
  async assertMenuTotal(expectedTotal) {
    await expect(this.checkoutTotalButton).toContainText(expectedTotal);
  }

  // Перевірка вартості окремої чашки у списку меню
  async assertCoffeeCupCost(coffeeName, expectedCost) {
    const coffeeCup = this.page.getByTestId(coffeeName);
    const parentListItem = this.page.getByRole('listitem').filter({ has: coffeeCup });
    await expect(parentListItem).toContainText(expectedCost);
  }

  // Перевірка видимості промо-вікна
  async assertPromoIsVisible() {
    await expect(this.promoMessage).toBeVisible();
  }

  // Прийняти акцію
  async acceptPromo() {
    await this.acceptPromoButton.click();
  }

  // Відхилити акцію
  async declinePromo() {
    await this.declinePromoButton.click();
  }
}
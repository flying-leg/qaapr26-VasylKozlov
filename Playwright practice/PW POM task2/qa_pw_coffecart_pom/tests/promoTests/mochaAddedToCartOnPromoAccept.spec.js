import { test } from '@playwright/test';
import { MenuPage } from '../../src/pages/MenuPage';
import { CartPage } from '../../src/pages/CartPage';

test('Discounted Mocha added to the Cart after promo accepting', async ({ page }) => {
  const menuPage = new MenuPage(page);
  const cartPage = new CartPage(page);

  await menuPage.open();
  await menuPage.clickCoffeeCup('Cappuccino');
  await menuPage.clickCoffeeCup('Espresso');
  await menuPage.clickCoffeeCup('Americano');

  await menuPage.assertPromoIsVisible();
  await menuPage.acceptPromo();
  await menuPage.goToCart();

  await cartPage.assertCartItemDetails('Espresso', null, '$10.00');
  await cartPage.assertCartItemDetails('(Discounted) Mocha', null, '$4.00');
  await cartPage.assertCartItemDetails('Cappuccino', null, '$19.00');
  await cartPage.assertCartItemDetails('Americano', null, '$7.00');
});

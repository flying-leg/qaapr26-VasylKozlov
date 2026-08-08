import { test } from '@playwright/test';
import { MenuPage } from '../../src/pages/MenuPage';
import { CartPage } from '../../src/pages/CartPage';

test('Cart updated correctly after clicking plus for drinks', async ({ page }) => {
  const menuPage = new MenuPage(page);
  const cartPage = new CartPage(page);

  await menuPage.open();
  await menuPage.clickCoffeeCup('Cappuccino');
  await menuPage.clickCoffeeCup('Espresso');
  await menuPage.goToCart();

  await cartPage.assertCartItemDetails('Espresso', null, '$10.00');
  await cartPage.addOneOfCoffee('Espresso');
  
  await cartPage.assertCartItemDetails('Espresso', null, '$20.00');
  await cartPage.assertCartItemDetails('Cappuccino', null, '$19.00');
  
  await cartPage.addOneOfCoffee('Cappuccino');
  await cartPage.assertCartItemDetails('Cappuccino', null, '$38.00');
  await cartPage.assertCartItemDetails('Espresso', null, '$20.00');
  await cartPage.assertCartTotal('$58.00');
});

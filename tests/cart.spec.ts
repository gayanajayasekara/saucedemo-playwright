import { test, expect } from '../fixtures/fixtures';
import { CartPage } from '../pages/CartPage';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('Shopping Cart', () => {

  test('should show correct items after adding multiple products', async ({ cartReadyPage }) => {
    // cartReadyPage fixture is already on the cart page
    const cartPage = new CartPage(cartReadyPage);
    await cartPage.expectItemCount(2);
    await cartPage.expectItemInCart('Sauce Labs Backpack');
    await cartPage.expectItemInCart('Sauce Labs Bike Light');
  });

  test('should remove an item from the cart', async ({ cartReadyPage }) => {
    const cartPage = new CartPage(cartReadyPage);
    await cartPage.removeItemByName('Sauce Labs Backpack');
    await cartPage.expectItemCount(1);
    await cartPage.expectItemInCart('Sauce Labs Bike Light');
  });

  test('should show empty cart after removing all items', async ({ cartReadyPage }) => {
    const cartPage = new CartPage(cartReadyPage);
    await cartPage.removeItemByName('Sauce Labs Backpack');
    await cartPage.removeItemByName('Sauce Labs Bike Light');
    await cartPage.expectCartToBeEmpty();
  });

  test('should go back to products when Continue Shopping is clicked', async ({ cartReadyPage }) => {
    const cartPage = new CartPage(cartReadyPage);
    await cartPage.continueShopping();
    const productsPage = new ProductsPage(cartReadyPage);
    await productsPage.expectToBeOnProductsPage();
  });

  test('should navigate to checkout when Checkout is clicked', async ({ cartReadyPage }) => {
    const cartPage = new CartPage(cartReadyPage);
    await cartPage.proceedToCheckout();
    await expect(cartReadyPage).toHaveURL(/checkout-step-one/);
  });

  test('cart badge should disappear after removing item from products page', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    await productsPage.addToCartByName('Sauce Labs Backpack');
    expect(await productsPage.getCartBadgeCount()).toBe(1);
    await productsPage.removeFromCartByName('Sauce Labs Backpack');
    expect(await productsPage.getCartBadgeCount()).toBe(0);
  });

});
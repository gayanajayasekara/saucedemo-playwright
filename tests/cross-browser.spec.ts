import { test, expect } from '../fixtures/fixtures';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

/**
 * Cross-Browser / Device Test Suite
 *
 * These tests run on ALL configured browser projects automatically
 * (Chromium, Firefox, WebKit, Pixel 5, iPhone 12) because they're
 * in the default test directory with no project filter.
 *
 * We focus on critical user flows that must work everywhere.
 */
test.describe('Cross-Browser: Critical User Flows', () => {

  test('login and view products', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.expectSuccessfulLogin();

    // Products page should load correctly
    const productsPage = new ProductsPage(page);
    await productsPage.expectToBeOnProductsPage();
    const names = await productsPage.getProductNames();
    expect(names.length).toBeGreaterThan(0);
  });

  test('add item to cart and verify badge', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    const productsPage = new ProductsPage(page);
    await productsPage.addToCartByName('Sauce Labs Backpack');
    expect(await productsPage.getCartBadgeCount()).toBe(1);
  });

  test('complete full checkout flow', async ({ page }) => {
    // Login
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    // Add items
    const productsPage = new ProductsPage(page);
    await productsPage.addToCartByName('Sauce Labs Backpack');
    await productsPage.goToCart();

    // Cart → Checkout
    const cartPage = new CartPage(page);
    await cartPage.proceedToCheckout();

    // Fill form
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.fillShippingInfo('Jane', 'Smith', '54321');
    await checkoutPage.expectToBeOnOverviewPage();
    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderConfirmation();
  });

  test('product sort works correctly', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    const productsPage = new ProductsPage(page);
    await productsPage.sortBy('lohi');
    const prices = await productsPage.getProductPrices();

    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
  });

  // Mobile-specific: verify hamburger menu is tappable
  test('mobile: burger menu and logout work on small screens', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    const productsPage = new ProductsPage(page);
    await productsPage.logout();
    await expect(page).toHaveURL('/');
  });
});
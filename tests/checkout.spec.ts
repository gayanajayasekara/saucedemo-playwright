import { test, expect } from '../fixtures/fixtures';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import users from '../test-data/users.json';

/**
 * Checkout Flow Test Suite
 * Covers: full E2E checkout, form validation, order confirmation, cancellation
 */
test.describe('Checkout Flow', () => {

  test('should complete a full end-to-end checkout', async ({ cartReadyPage }) => {
    // Step 1 — Go to cart and proceed
    const cartPage = new CartPage(cartReadyPage);
    await cartPage.goto();
    await cartPage.proceedToCheckout();

    // Step 2 — Fill in shipping info
    const checkoutPage = new CheckoutPage(cartReadyPage);
    const { firstName, lastName, postalCode } = users.checkoutInfo;
    await checkoutPage.fillShippingInfo(firstName, lastName, postalCode);

    // Step 3 — Verify overview page
    await checkoutPage.expectToBeOnOverviewPage();
    const total = await checkoutPage.getTotalText();
    expect(total).toContain('Total');

    // Step 4 — Finish and confirm
    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderConfirmation();
  });

  test('should show error when First Name is missing', async ({ cartReadyPage }) => {
    const cartPage = new CartPage(cartReadyPage);
    await cartPage.goto();
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(cartReadyPage);
    await checkoutPage.fillShippingInfo('', 'Doe', '12345');
    await checkoutPage.expectError('First Name is required');
  });

  test('should show error when Last Name is missing', async ({ cartReadyPage }) => {
    const cartPage = new CartPage(cartReadyPage);
    await cartPage.goto();
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(cartReadyPage);
    await checkoutPage.fillShippingInfo('John', '', '12345');
    await checkoutPage.expectError('Last Name is required');
  });

  test('should show error when Postal Code is missing', async ({ cartReadyPage }) => {
    const cartPage = new CartPage(cartReadyPage);
    await cartPage.goto();
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(cartReadyPage);
    await checkoutPage.fillShippingInfo('John', 'Doe', '');
    await checkoutPage.expectError('Postal Code is required');
  });

  test('should verify checkout overview shows correct items', async ({ cartReadyPage }) => {
    const cartPage = new CartPage(cartReadyPage);
    await cartPage.goto();
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(cartReadyPage);
    await checkoutPage.fillShippingInfo('John', 'Doe', '12345');
    await checkoutPage.expectToBeOnOverviewPage();

    // Both items added by cartReadyPage fixture should appear in summary
    await expect(cartReadyPage.locator('[data-test="inventory-item-name"]', { hasText: 'Sauce Labs Backpack' }))
      .toBeVisible();
    await expect(cartReadyPage.locator('[data-test="inventory-item-name"]', { hasText: 'Sauce Labs Bike Light' }))
      .toBeVisible();
  });

  test('should cancel checkout and return to cart', async ({ cartReadyPage }) => {
    const cartPage = new CartPage(cartReadyPage);
    await cartPage.goto();
    await cartPage.proceedToCheckout();

    const checkoutPage = new CheckoutPage(cartReadyPage);
    await checkoutPage.cancelCheckout();

    // Cancelling on step 1 returns to cart
    await expect(cartReadyPage).toHaveURL(/cart/);
  });
});
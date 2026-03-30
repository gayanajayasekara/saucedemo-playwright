import { test, expect } from '../fixtures/fixtures';
import { ProductsPage } from '../pages/ProductsPage';
import products from '../test-data/products.json';

test.describe('Product Catalog', () => {

  test('should display all 6 products', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    const names = await productsPage.getProductNames();
    expect(names).toHaveLength(6);
  });

  test('should sort products by Name A-Z', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    await productsPage.sortBy('az');
    const names = await productsPage.getProductNames();
    // Check the list matches its own sorted copy
    expect(names).toEqual([...names].sort());
  });

  test('should sort products by Name Z-A', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    await productsPage.sortBy('za');
    const names = await productsPage.getProductNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('should sort products by Price Low to High', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    await productsPage.sortBy('lohi');
    const prices = await productsPage.getProductPrices();
    // Every price should be less than or equal to the next one
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeLessThanOrEqual(prices[i + 1]);
    }
  });

  test('should sort products by Price High to Low', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    await productsPage.sortBy('hilo');
    const prices = await productsPage.getProductPrices();
    // Every price should be greater than or equal to the next one
    for (let i = 0; i < prices.length - 1; i++) {
      expect(prices[i]).toBeGreaterThanOrEqual(prices[i + 1]);
    }
  });

  test('should navigate to product detail page', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    await productsPage.openProductByName('Sauce Labs Backpack');
    await expect(authenticatedPage).toHaveURL(/inventory-item/);
    await expect(
      authenticatedPage.locator('[data-test="inventory-item-name"]')
    ).toContainText('Sauce Labs Backpack');
    await expect(
      authenticatedPage.locator('[data-test="inventory-item-price"]')
    ).toContainText('$29.99');
  });

  test('should update cart badge when adding products', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);

    // Badge should not be visible when cart is empty
    expect(await productsPage.getCartBadgeCount()).toBe(0);

    await productsPage.addToCartByName('Sauce Labs Backpack');
    expect(await productsPage.getCartBadgeCount()).toBe(1);

    await productsPage.addToCartByName('Sauce Labs Bike Light');
    expect(await productsPage.getCartBadgeCount()).toBe(2);
  });

  test('should add multiple products from test data', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    const combo = products.cartCombinations[0];

    for (const name of combo) {
      await productsPage.addToCartByName(name);
    }

    expect(await productsPage.getCartBadgeCount()).toBe(combo.length);
  });

});
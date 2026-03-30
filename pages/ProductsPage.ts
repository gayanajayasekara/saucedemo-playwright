import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly sortDropdown: Locator;
  readonly productItems: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
    this.productItems = page.locator('.inventory_item');
    this.cartBadge    = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink     = page.locator('[data-test="shopping-cart-link"]');
  }

  /** Navigate directly to the products page */
  async goto() {
    await this.page.goto('/inventory.html');
  }

  /** Get the names of all visible products as a string array */
  async getProductNames(): Promise<string[]> {
    return this.page
      .locator('[data-test="inventory-item-name"]')
      .allTextContents();
  }

  /** Get the prices of all visible products as numbers */
  async getProductPrices(): Promise<number[]> {
    const priceTexts = await this.page
      .locator('[data-test="inventory-item-price"]')
      .allTextContents();
    // Strip the "$" sign and convert to a number: "$9.99" → 9.99
    return priceTexts.map(p => parseFloat(p.replace('$', '')));
  }

  /** Sort the product list using the dropdown */
  async sortBy(option: 'az' | 'za' | 'lohi' | 'hilo') {
    await this.sortDropdown.selectOption(option);
  }

  /** Add a product to the cart by its visible name */
  async addToCartByName(productName: string) {
    const item = this.page.locator('.inventory_item').filter({
      has: this.page.locator('[data-test="inventory-item-name"]', {
        hasText: productName,
      }),
    });
    await item.locator('button').click();
  }

  /** Remove a product from the cart by its name */
  async removeFromCartByName(productName: string) {
    const item = this.page.locator('.inventory_item').filter({
      has: this.page.locator('[data-test="inventory-item-name"]', {
        hasText: productName,
      }),
    });
    await item.locator('button').click();
  }

  /** Read the number on the cart badge. Returns 0 if badge is hidden. */
  async getCartBadgeCount(): Promise<number> {
    const visible = await this.cartBadge.isVisible();
    if (!visible) return 0;
    const text = await this.cartBadge.textContent();
    return parseInt(text ?? '0', 10);
  }

  /** Click on a product name to open its detail page */
  async openProductByName(productName: string) {
    await this.page
      .locator('[data-test="inventory-item-name"]', { hasText: productName })
      .click();
  }

  /** Click the cart icon to go to the cart page */
  async goToCart() {
    await this.cartLink.click();
  }

  /** Assert we are on the products page */
  async expectToBeOnProductsPage() {
    await expect(this.page).toHaveURL(/inventory/);
    await expect(
      this.page.locator('[data-test="inventory-container"]')
    ).toBeVisible();
  }

  /** Logout via the burger menu */
  async logout() {
    await this.page.locator('#react-burger-menu-btn').click();
    await this.page
      .locator('[data-test="logout-sidebar-link"]')
      .click();
  }
}
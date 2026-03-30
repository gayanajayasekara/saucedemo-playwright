import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;

  // Step 1 — Customer information form
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;

  // Step 2 — Order summary
  readonly summaryItems: Locator;
  readonly summaryTotal: Locator;
  readonly finishButton: Locator;

  // Step 3 — Confirmation
  readonly confirmationHeader: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstNameInput     = page.locator('[data-test="firstName"]');
    this.lastNameInput      = page.locator('[data-test="lastName"]');
    this.postalCodeInput    = page.locator('[data-test="postalCode"]');
    this.continueButton     = page.locator('[data-test="continue"]');
    this.cancelButton       = page.locator('[data-test="cancel"]');
    this.errorMessage       = page.locator('[data-test="error"]');

    this.summaryItems       = page.locator('[data-test="inventory-item"]');
    this.summaryTotal       = page.locator('[data-test="total-label"]');
    this.finishButton       = page.locator('[data-test="finish"]');

    this.confirmationHeader = page.locator('[data-test="complete-header"]');
  }

  /** Fill in the customer information form and click Continue */
  async fillShippingInfo(
    firstName: string,
    lastName: string,
    postalCode: string
  ) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.continueButton.click();
  }

  /** Click Finish on the order summary page */
  async finishOrder() {
    await this.finishButton.click();
  }

  /** Click Cancel to go back */
  async cancelCheckout() {
    await this.cancelButton.click();
  }

  /** Assert a validation error is visible */
  async expectError(expectedText: string) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedText);
  }

  /** Assert the order confirmation screen is showing */
  async expectOrderConfirmation() {
    await expect(this.confirmationHeader).toBeVisible();
    await expect(this.confirmationHeader).toContainText(
      'Thank you for your order'
    );
  }

  /** Assert we are on the checkout overview page */
  async expectToBeOnOverviewPage() {
    await expect(this.page).toHaveURL(/checkout-step-two/);
  }

  /** Get the total price text shown on the summary page */
  async getTotalText(): Promise<string> {
    return (await this.summaryTotal.textContent()) ?? '';
  }
}

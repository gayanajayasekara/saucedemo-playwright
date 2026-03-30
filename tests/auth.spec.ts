import { test, expect } from '../fixtures/fixtures';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import users from '../test-data/users.json';

test.describe('Authentication', () => {

  test('should login successfully with standard_user', async ({ loginPage }) => {
    await loginPage.login('standard_user', 'secret_sauce');
    await loginPage.expectSuccessfulLogin();
  });

  // This loop runs one test per invalid user defined in users.json
  for (const user of users.invalidUsers) {
    test(`should show error for: ${user.description}`, async ({ loginPage }) => {
      await loginPage.login(user.username, user.password);
      await loginPage.expectError('Epic sadface');
    });
  }

  test('should show specific error for locked_out_user', async ({ loginPage }) => {
    const { username, password } = users.lockedUser;
    await loginPage.login(username, password);
    await loginPage.expectError('locked out');
  });

  test('should show error when username is empty', async ({ loginPage }) => {
    await loginPage.login('', 'secret_sauce');
    await loginPage.expectError('Username is required');
  });

  test('should show error when password is empty', async ({ loginPage }) => {
    await loginPage.login('standard_user', '');
    await loginPage.expectError('Password is required');
  });

  test('should logout successfully', async ({ authenticatedPage }) => {
    const productsPage = new ProductsPage(authenticatedPage);
    await productsPage.logout();
    await expect(authenticatedPage).toHaveURL('/');
    const loginPage = new LoginPage(authenticatedPage);
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('should not access inventory when not logged in', async ({ page }) => {
    await page.goto('/inventory.html');
    await expect(page).toHaveURL('/');
  });

});
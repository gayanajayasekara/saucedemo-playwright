# SauceDemo Playwright Automation Framework

A clean, maintainable end-to-end test automation framework built with **Playwright** and **TypeScript** for [saucedemo.com](https://www.saucedemo.com).

---

## Overview

This framework was built as part of a QA Automation take-home assignment. It uses the **Page Object Model (POM)** pattern to keep tests readable, maintainable, and decoupled from implementation details.

**Testing approach:**
- Each page of the application has a dedicated Page Object class
- Tests import page objects and fixtures — they never contain raw selectors
- Test data is externalized in JSON files under `test-data/`
- Custom fixtures handle login and cart setup to eliminate repetition

---

## Prerequisites

- **Node.js** v18 or higher
- **npm** (comes with Node.js)
- Git

---

## Installation
```bash
# 1. Clone the repository
git clone https://github.com/gayanajayasekara/saucedemo-playwright.git
cd saucedemo-playwright

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install
```

---

## Running Tests

### Run the full test suite (all browsers)
```bash
npm test
```

### Run on a specific browser
```bash
npm run test:chromium
npm run test:firefox
npm run test:webkit
```

### Run on mobile viewports
```bash
npm run test:mobile
```

### Run a specific test suite
```bash
npm run test:auth
npm run test:products
npm run test:cart
npm run test:checkout
npm run test:cross-browser
```

### Run in headed mode (watch the browser)
```bash
npm run test:headed
```

### Debug a specific test
```bash
npm run test:debug
```

---

## Test Reports

After running tests, open the HTML report:
```bash
npm run report
```

**Report location:** `playwright-report/index.html`
**Screenshots / videos / traces:** `test-results/`

---

## Project Structure
```
saucedemo-playwright/
├── pages/                  # Page Object Model classes
│   ├── LoginPage.ts
│   ├── ProductsPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/                  # Test suites
│   ├── auth.spec.ts
│   ├── products.spec.ts
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   └── cross-browser.spec.ts
├── fixtures/
│   └── fixtures.ts         # Custom test fixtures
├── test-data/
│   ├── users.json
│   └── products.json
├── utils/
├── playwright.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

---

## Test Coverage

| Suite | Scenarios Covered |
|---|---|
| `auth.spec.ts` | Valid login, invalid credentials, locked user, empty fields, logout, direct URL guard |
| `products.spec.ts` | Product count, all 4 sort options, product detail navigation, cart badge, data-driven add |
| `cart.spec.ts` | Multi-item validation, item removal, empty cart, continue shopping, checkout navigation |
| `checkout.spec.ts` | Full E2E checkout, all 3 field validations, overview verification, confirmation, cancellation |
| `cross-browser.spec.ts` | Login, add-to-cart, full checkout, sorting — on Chromium, Firefox, WebKit, Pixel 5, iPhone 12 |

---

## Bugs Observed on SauceDemo

| # | Bug | User | Notes |
|---|---|---|---|
| 1 | Product images are broken | `problem_user` | All images show the same wrong image |
| 2 | Sort does not work | `problem_user` | Dropdown fires but list does not reorder |
| 3 | Add to Cart button missing | `problem_user` | Some products have no button |
| 4 | Checkout form fills incorrectly | `problem_user` | Last name field auto-fills with wrong value |
| 5 | Significant page load delays | `performance_glitch_user` | Login and inventory take 3-8 seconds |

---

## Assumptions

- All tests run against `standard_user` — `problem_user` bugs are documented but not asserted
- SauceDemo does not persist cart state between sessions — fixtures handle fresh setup each test
- The overview page Continue button is labeled "Finish" — tests use the correct label

---

## Future Improvements

- GitHub Actions CI workflow
- Visual regression testing with screenshot comparison
- Accessibility checks using axe-core
- API mocking to simulate network failures
- Docker support for reproducible runs
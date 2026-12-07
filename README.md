# Toolshop QA Portfolio

In Sprint 1, I tested Toolshop's product catalog, product detail pages, category filters, and contact form.

## Sprint 1 Coverage

- **Product catalog (TQA-1)** - verified that product cards display an image, name, and price.
- **Product details (TQA-3)** — checked the product information and the placement of the Related Products section.
- **Category filters (TQA-4)** — checked category navigation and the products shown after applying a filter.
- **Contact form (TQA-5)** — tested the Subject dropdown, message validation, and successful submission.

## Sprint 2.1 — Overview & Pagination

### Product Overview (TQA-7)

- Reused existing test coverage from Sprint 1.
- Verified that the product grid is displayed.
- Verified product card information.
- Improved product detail navigation by adding URL validation.
- Regression tests passed in Chromium, Firefox, and WebKit.
- GitHub Actions CI checks passed.

**Automated tests:** [product-grid.spec.js](tests/product-grid.spec.js)

### Pagination (TQA-8)

- Verified pagination controls are displayed below the product grid (TC-15).
- Verified the product grid updates when navigating to another page (TC-16).
- Verified the current page number is highlighted.
- Compared product names before and after pagination.
- Cross-browser tests passed in Chromium, Firefox, and WebKit.
- Full local regression testing: 51 tests passed.

**Automated tests:** [product-grid.spec.js](tests/product-grid.spec.js)

## How to Run the Tests

With Node.js installed, run these commands from the project folder:

```bash
npm ci
npx playwright intstall
npx playwright test
npx playwright show-report
```

## Bug Report — TQA-6

The Subject dropdown displays “Status of my order” instead of “Status of order”.

1. Open the Contact page.
2. Open the Subject dropdown.
3. Check the label for the order status option.

**Expected result** — “Status of order”  
**Actual result** — “Status of my order”

The same defect reproduced in Chromium, Firefox, and WebKit.

## Manual Test Case — Contact Form (TQA-5)

| Field | Details |
| --- | --- |
| Requirement | The Subject dropdown includes `Status of order`. |
| Steps | Open the Contact page. Open the Subject dropdown and check the order status option. |
| Expected result | The dropdown shows `Status of order`. |
| Actual result | The dropdown shows `Status of my order`. |
| Result | Fail. See bug report TQA-6. |

**Automated test:** [contact-form.spec.js](tests/contact-form.spec.js)

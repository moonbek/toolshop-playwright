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

## Sprint 2.2 — Search

### Product Search (TQA-9)

- Verified that the search input field is displayed (TC-17).
- Tested minimum search length validation (TC-18).
- Tested maximum search length validation (TC-19).
- Verified that search results display only matching products (TC-20).
- Tested that active filters reset after submitting a search query (TC-21).

**Automated tests:** [product-grid.spec.js](tests/product-grid.spec.js)

### Known Defects

- **TQA-16** — Validation error message is not displayed when the search query contains fewer than 3 characters.
- **TQA-17** — Search input accepts more than 40 characters.
- **TQA-18** — Sorting dropdown does not reset to its default state after submitting a search query.

### Automation Notes

- TC-18 is partially automated due to TQA-16.
- TC-19 is marked as an expected failure using `test.fail()`.
- TC-21 is marked as an expected failure using `test.fail()`.

## Sprint 2.3 – Category Filter

### Category Filter (TQA-10)

- Verified that the category filter is displayed (TC-22).
- Verified the hierarchical structure of parent and child categories (TC-23).
- Verified automatic selection of child categories when a parent category is selected (TC-24).
- Verified that displayed product names match the selected child categories (TC-24).
- Verified automatic deselection of the parent category when all its child categories are unchecked (TC-25).
- Implemented reusable locators and methods using Page Object Model (POM).
- Cross-browser tests passed in Chromium, Firefox, and WebKit.
- Full local regression testing: 78 tests passed.
- GitHub Actions CI passed after re-run.

**Automated tests:** [product-grid.spec.js](tests/product-grid.spec.js)

### Automation Notes

- TC-24 and TC-25 use the Power Tools category.
- Product filtering is verified by matching product names with child category names.
- TC-20 showed intermittent failures in Firefox CI; the root cause is not confirmed.

## How to Run the Tests

With Node.js installed, run these commands from the project folder:

```bash
npm ci
npx playwright install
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

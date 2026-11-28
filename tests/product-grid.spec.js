// @ts-check
import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
//import { ProductDetailPage } from '../pages/ProductDetailPage.js';


test('verify the product grid displayed on the home page', async ( { page } ) => {
  const homePage = new HomePage(page);
  await homePage.open();
  await homePage.expectProductGridVisibel();

});

test('verify each product card has an image element, name, and price', async({page}) => {
   const homePage = new HomePage(page);
   await homePage.open();
   await homePage.expectEachProductCardDetails();

});

test('verify clicking a selected product card navigates to details page', async({page}) =>{
  const homePage = new HomePage(page);
  await homePage.open();

  await homePage.clickOnSelectedCard();
  
})




// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

  // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });

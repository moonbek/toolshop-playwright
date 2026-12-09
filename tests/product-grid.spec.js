// @ts-check
import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';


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

// verify Pagination
test('[TQA-8][AC3][TC-15] Verify pagination controls are displayed below the product grid', async({page}) => {
  const homePage = new HomePage(page);
  await homePage.open();

  await homePage.expectPaginationVisible();
})

// verify Pagination functionality
test('[TQA-8][AC4][TC-16] Verify product grid updates and current page number is highlighted', async({page}) => {
  const homePage = new HomePage(page);
  await homePage.open();

  await homePage.verifyPaginationFunctionality();

})

// verify Search Input field
test('[TQA-9][AC5][TC-17] Verify Search input field displayed', async({page}) =>{
  const homePage = new HomePage(page);
  await homePage.open();

  // search field displayed
  await homePage.verifySearchField();
  
})




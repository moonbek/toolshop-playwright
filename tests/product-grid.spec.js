// @ts-check
import { expect, test } from '@playwright/test';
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

// verify Search not executed and error displayed after entering fewer then 3 characters
test('[TQA-9][AC6][TC-18] Verify Search not executed and error displayed afger entering less then 3 characters', async({page}) =>{
  const homePage = new HomePage(page);
  await homePage.open();

  // entering fewer then 3 characters and click search button
  await homePage.verifyProductGridUnchanged();
  // verify invalid input
  await homePage.verifySearchInvalidInput();
  //TODO: TQA-16 bug report/Validation error message is not displayed/add assertion after the defect is fixed.
  
})

// verify max length
test('[TQA-9][AC7][TC-19] Verify maximum search length', async({page}) =>{
  const homePage = new HomePage(page);
  await homePage.open();

  // expected failure due to known defect TQA-17`
  test.fail(true, 'TQA-17: Search input accepts more than 40 characters');

  await homePage.verifyMaxSearchLength();

})

// verify matching products
test('[TQA-9][AC8][TC-20], Verify matching products', async({page}) => {
  const homePage = new HomePage(page);
  await homePage.open();

  await homePage.verifyMatchingPorducts('plier');

})
  
// verify search resets filters
test('[TQA-9][AC9][TC-21] Verify search resets all active filters', async({page}) =>{
  const homePage = new HomePage(page);
  await homePage.open()

  // expected failure due to known defect TQA-18
  test.fail(true, 'TQA-18: Sorting dropdown does not reset to its default state after submitting a search query');

  
    await homePage.verifySearchResetsFilters();
})

// verify that category filter is displayed
test('[TQA-10][AC10][TC-22] Verify category filter displaye', async({page}) =>{
  const homePage = new HomePage(page);
  await homePage.open()

  await homePage.verifyCategoryFilter();
})
  
// verify that categories displayed in a tree structure with parent and child categories
test('[TQA-10][AC11][TC-23] Verify categories in a tree structure with parents and child categories', async({page}) =>{
  const homePage = new HomePage(page);
  await homePage.open();

  await homePage.verifyHandToolsHierarchy();
  await homePage.verifyPowerToolsHierarchy();
  await homePage.verifyOtherHierarchy();

})

// verify that after the parent category is checked then all child categories are checked and product grid displays products from selected categories.
test('[TQA-10][AC12][TC-24] Verify parent box checked and child categories all checked and products visible', async ({page}) => {
  const homePage = new HomePage(page);
  await homePage.open();

  await homePage.verifyCategoryFilter();

  await homePage.checkParentCategory('Power Tools');
  await homePage.verifyAllChildrenChecked('Power Tools');
  await homePage.verifyFilterdProducts('Power Tools');

})


   
// verify that after uncheck all child category checkboxes, the parent category checkbox is also unchecked.
test('[TQA-10][AC13][TC-25] Verify uncheck all child categories and parent category unchecked', async ({page}) => {
  const homePage = new HomePage(page);
  await homePage.open();

  await homePage.verifyCategoryFilter();

  await homePage.checkParentCategory('Power Tools');
  await homePage.verifyAllChildrenChecked('Power Tools');
  await homePage.uncheckAllChildCategories('Power Tools');
  await homePage.verifyParentUnchecked('Power Tools');  

})

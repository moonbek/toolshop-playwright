import { expect, test } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { ProductDetailPage } from '../pages/ProductDetailPage'
import { CategoryPage } from '../pages/CategoryPage'

test('verify that clicking Categories opens the dropdown menu', async({page}) =>{

  // open home page
  const homePage = new HomePage(page);
  await homePage.open();

  // click on Categories dropdonw menu
  const categoryPage = new CategoryPage(page);
  await categoryPage.expectCategoryDropdown();
  await categoryPage.selecCategory('Power Tools');

  // verify that a page displayng products from the selected category is visible.
  await categoryPage.expectCategoryPageVisible('/category/power-tools');

});

test('verify page title', async({page}) => {

  const categoryPage = new CategoryPage(page);
  await categoryPage.open('/category/power-tools');
  
  // verify title
  // await categoryPage.open('/category/power-tools');
  await categoryPage.expectCategoryPageTitle('Category: Power Tools');
  //await categoryPage.expectCategoryPageTitle('Power Tools');

})

test('verify that only products from the selected category are displayed', async({page}) => {
  const categoryPage = new CategoryPage(page);
  await categoryPage.open('/category/power-tools');

  const originalProducts = await categoryPage.getProductNames();
  console.log(originalProducts)

  const responsePromise = page.waitForResponse(response => 
    response.url() === 'https://api.practicesoftwaretesting.com/products' && 
    response.request().method() === 'QUERY' && 
    response.status() === 200
  );

  // select check box
  await categoryPage.selectCategoryCheckbox('Power Tools');

  await responsePromise; 

  const filteredProducts = await categoryPage.getProductNames();
  console.log(filteredProducts);

  expect(filteredProducts).toEqual(originalProducts);

})
  
  
  

  



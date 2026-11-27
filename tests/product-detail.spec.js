import { test } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { ProductDetailPage } from '../pages/ProductDetailPage.js';

test('Verify that clicking navigates to the product detail page', async({page}) =>{

  // open home page
  const homePage = new HomePage(page);
  await homePage.open();
  
  // click on selected card
  const productDetailPage = new ProductDetailPage(page); 
  const productName = await homePage.clickOnSelectedCard();

  // verify the product detail page
  await productDetailPage.expectProductInformationVisible(productName);

})
  
test('verify all six product information visible', async({page}) =>{

  // open home page
  const homePage = new HomePage(page);
  await homePage.open();

  // click on selected card
  const productDetailPage = new ProductDetailPage(page); 
  await homePage.clickOnSelectedCard();
 
  // verify all product details
  await productDetailPage.expectAllProductDetailsVisible();

})

test('verify related section location below', async({page}) =>{

  // open home page
  const homePage = new HomePage(page);
  await homePage.open();

  // click on selected card
  const productDetailPage = new ProductDetailPage(page);
  await homePage.clickOnSelectedCard();

  // verify related products section below
  await productDetailPage.expectRelatedProductsBelow();

  // verify  click card from related products section below
  await productDetailPage.expectClickOnRelatedProductCard();

  

})











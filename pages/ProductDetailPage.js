import { expect } from "@playwright/test";

export class ProductDetailPage {
  constructor(page){
    this.page = page;
    // product img
    this.productImage = this.page.locator('img.figure-img.img-fluid');
    // name
    this.productName = this.page.locator('h1[data-test="product-name"]');
    // description
    this.productDescription = this.page.locator('p[data-test="product-description"]');
    // price
    this.productPrice = this.page.locator('[data-test="unit-price"]');
    // category badge
    // 'a.card[data-test^="product-"]'
    this.categoryBadge = this.page.locator('[aria-label="category"]');
    // brand badge
    this.brandBadge = this.page.locator('[aria-label="brand"]');
    // related products section
    this.relatedProductHeading = this.page.getByRole('heading', { name: 'Related products'});
    this.relatedProductSection = this.page.locator('div.col');
    // main product information
    this.mainProductInformation = this.page.locator('div.row.my-3');
    // a card from product related section below
    this.relatedProductCards = this.page.locator('a.card')

  }

  async expectProductInformationVisible(productName){
    // verify URL
    await expect(this.page).toHaveURL(/product/);

    // verify name
    await expect(this.productName).toBeVisible();
    await expect(this.productName).toHaveText(productName);
  }

  async expectAllProductDetailsVisible(){
    // verify img
    await expect(this.productImage).toBeVisible(); 
    //await expect.poll(() => this.productImage.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);

    // verify name 
    await expect(this.productName).toBeVisible();
    await expect(this.productName).not.toBeEmpty();

    // verify description
    await expect(this.productDescription).toBeVisible();
    await expect(this.productDescription).not.toBeEmpty();

    // verify price
    await expect(this.productPrice).toBeVisible();
    await expect(this.productPrice).not.toBeEmpty();

    // verify category badge
    await expect(this.categoryBadge).toBeVisible();
    await expect(this.categoryBadge).not.toBeEmpty();

    // verify brand badge
    await expect(this.brandBadge).toBeVisible();
    await expect(this.brandBadge).not.toBeEmpty();

  }

  async expectRelatedProductsBelow(){
    // scroll to releated products section
    await this.relatedProductHeading.scrollIntoViewIfNeeded();

    // verify visibility 'Related products' name.
    await expect(this.relatedProductHeading).toBeVisible();
    await expect(this.relatedProductHeading).not.toBeEmpty();

    // verify related product section
    await expect(this.relatedProductSection).toBeVisible();
    await expect(this.relatedProductSection).not.toBeEmpty();

    // verify below location of related products
    const mainBox = await this.mainProductInformation.boundingBox();
    const relatedBox = await this.relatedProductSection.boundingBox();

    expect(mainBox).not.toBeNull();
    expect(relatedBox).not.toBeNull();
    expect(relatedBox.y).toBeGreaterThanOrEqual(mainBox.y + mainBox.height);

  }

  async expectClickOnRelatedProductCard(){
    // click on first card from related product section below
    const selectedCard = this.relatedProductCards.first();
    const href = await selectedCard.getAttribute('href')
    await selectedCard.click();
    await expect(this.page).toHaveURL(href);

  }
    

  

    







}
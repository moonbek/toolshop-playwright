
import { expect } from '@playwright/test';

export class HomePage {
  constructor(page){
    this.page = page;

    this.productGrid = this.page.locator('div.container[data-test]');

    this.productCards = this.page.locator('a.card[data-test^="product-"]');
    
    this.selectedCard = this.productCards.first();
  }

  // open home page
  async open() {
    await this.page.goto('/');
  }

  // verify product grid visible
  async expectProductGridVisibel() {
    await expect(this.productGrid).toBeVisible();
  }
  // verify product cards
  async expectEachProductCardDetails(){
    await expect(this.productCards.first()).toBeVisible();
    const count = await this.productCards.count();
    expect(count).toBeGreaterThan(0);

    for(let i = 0; i < count; i++){
      const card = this.productCards.nth(i)

      // assertion for each card
      await expect(card).toBeVisible();

      // verify image
      const image = card.locator('img.card-img-top');
      await expect(image).toBeVisible();
      //await image.scrollIntoViewIfNeeded();
      //await expect.poll(() => image.evaluate(img => img.naturalWidth)).toBeGreaterThan(0);

      // verify name
      await expect(card.locator('[data-test="product-name"]')).toBeVisible();
      await expect(card.locator('[data-test="product-name"]')).not.toBeEmpty();

      // verify price
      await expect(card.locator('[data-test="product-price"]')).toBeVisible();
      await expect(card.locator('[data-test="product-price"]')).not.toBeEmpty();
      
    }
  }

  // click on selected card
  async clickOnSelectedCard(){
     const productName = await this.selectedCard
    .locator('[data-test="product-name"]')
    .innerText();

    await expect(this.selectedCard).toBeVisible();
    await this.selectedCard.click();

    // verify URL
    await expect(this.page).toHaveURL(/product/);

    await expect(this.page.getByRole('heading', { name: productName })).toBeVisible();

    return productName; 

    

    

    // // verify product name
    // await expect(this.page.locator('[data-test="product-name"]')).toBeVisible();
    // await expect(this.page.locator('[data-test="product-name"]')).not.toBeEmpty();

    // // verify product description
    // await expect(this.page.locator('[data-test="product-description"]')).toBeVisible();
    // await expect(this.page.locator('[data-test="product-description"]')).not.toBeEmpty();
    
  }

}
      







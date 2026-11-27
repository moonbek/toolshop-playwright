import { expect } from "@playwright/test";

export class CategoryPage {
  constructor(page) {
    this.page = page;

    // category dropwown menu in nav bar
    this.categoryDropdown = page.getByRole('button', {name: 'Categories', exact: true});
    this.categoryDropdownOpen = page.locator('ul[class="dropdown-menu show"]');
    // selected category from dropdown menu
    this.selectedCategoryOptions = (categoryName) => page.getByRole('link', { name: categoryName, exact: true });
    // verify selected category page is visible
    this.productGrid = page.locator('div.container[data-test]');
    // page title locator
    this.categoryTitle = (categoryTitle) => page.getByText(categoryTitle, { exact: true });
    //this.categoryTitle = (categoryTitle) => page.getByText(`Category: ${categoryTitle}`, { exact: true });
    //this.categoryTitle = (categoryName) => page.getByText('Category: ' + categoryName, { exact: true });
    // category product names locator
    this.productNames = page.locator('h5[data-test="product-name"]')
    // category check box locator
    this.categoryCheckbox = (categoryCheckbox) => page.getByRole('checkbox', {name: categoryCheckbox, exact: true} );

    
    

  }

  async open(categoryUrl) {await this.page.goto(categoryUrl);}

  //async open(){await this.page.goto('/')};

  // verify category dropdown menu in nav bar opens
  async expectCategoryDropdown(){
    await expect(this.categoryDropdown).toBeVisible();
    await this.categoryDropdown.click();
    await expect(this.categoryDropdownOpen).toBeVisible();

  }
  //  click on selected category dropdown menu in nav bar
  async selecCategory(categoryName){
    await expect(this.selectedCategoryOptions(categoryName)).toBeVisible();
    await this.selectedCategoryOptions(categoryName).click();
  }

  // verify that page displaying products from selected category is visible
  async expectCategoryPageVisible(categoryUrl){
    await expect(this.page).toHaveURL(categoryUrl);
    await expect(this.productGrid).toBeVisible();
  }

  // verify page title match with page category
  async expectCategoryPageTitle(categoryTitle){
    await expect(this.categoryTitle(categoryTitle)).toBeVisible();
  }
    
  // verify only products visible from selected category
  async getProductNames(){
    await expect(this.productNames.first()).toBeVisible();
    const names = await this.productNames.allTextContents();
    return names;
  }

  // verify category checkbox
  async selectCategoryCheckbox(categoryCheckbox){
    await expect(this.categoryCheckbox(categoryCheckbox)).toBeVisible();
    await this.categoryCheckbox(categoryCheckbox).check();
    await expect(this.categoryCheckbox(categoryCheckbox)).toBeChecked();
    //const checkBoxNames = await this.categoryCheckbox.toBeChecked();
  }

  







}
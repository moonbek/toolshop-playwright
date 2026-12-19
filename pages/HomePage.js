
import { expect } from '@playwright/test';

export class HomePage {
  constructor(page){
    this.page = page;

    this.productGrid = this.page.locator('div.container[data-test]');

    this.productCards = this.page.locator('a.card[data-test^="product-"]');
    
    this.selectedCard = this.productCards.first();

    // pagination
    this.pagination = this.page.locator('ul.pagination');

    // product names
    this.productNames = this.productCards.locator('[data-test="product-name"]');

    // page 2
    this.page2Button = this.pagination.locator('[aria-label="Page-2"]');
    this.activePage2 = this.pagination.locator('[class="page-item active"] [aria-label="Page-2"]');

    // search field
    this.searchInput = this.page.getByRole('textbox', {name: 'Search', exact: true});

    // search button
    this.searchButton = this.page.getByRole('button', {name: 'Search', exact: true} );

    // search count
    this.searchResultCount = this.page.locator('[data-test="search_completed"]');

    // sorting dropdown
    this.sortDropdown = this.page.getByRole('combobox', { name: 'sort', exact: true });

    // category checkbox
    this.categoryCheckbox = this.page.getByRole('checkbox', {name: 'Hammer', exact: true});

    // brand  checkbox
    this.brandCheckbox = this.page.getByRole('checkbox', {name: 'MightyCraft Hardware', exact: true});

    // side bar
    this.sideBar = this.page.locator('div[id="filters"]')

    // category filter
    this.categoryFilter = this.sideBar.getByText('By category');
    this.handToolsCategory = this.sideBar.getByRole('checkbox', {name: 'Hand Tools', exact: true});
    this.powerToolsCategory = this.sideBar.getByRole('checkbox', {name: 'Power Tools', exact: true});
    this.otherCategory = this.sideBar.getByRole('checkbox', {name: 'Other', exact: true});

    // category group
    this.handToolsGroup = this.getCategoryGroup('Hand Tools');
    this.powerToolsGroup = this.getCategoryGroup('Power Tools');
    this.otherGroup = this.getCategoryGroup('Other');

    // children category
    this.handToolsChildren = this.getCategoryChildren('Hand Tools')
    this.powerToolsChildren = this.getCategoryChildren('Power Tools');
    this.otherChildren = this.getCategoryChildren('Other');
   

  }
    
  




  

  // LOCATOR METHODS =================

  // universal childer category
  getCategoryChildren(categoryName){
    return this.getCategoryGroup(categoryName).locator('ul').getByRole('checkbox');
  }

  // universal category group
  getCategoryGroup(categoryName){
    return this.sideBar.locator('div.checkbox')
    .filter({ has: this.page.getByRole('checkbox', { name: categoryName, exact: true }) });
  }

  // universal category children names
  getCategoryChildrenNames(categoryName){
    return this.getCategoryGroup(categoryName).locator('ul').locator('label');
  }

  // METHODS=======================

  // uncheck all child categories
  async uncheckAllChildCategories(categoryName){
    const childrenCheckboxs = this.getCategoryChildren(categoryName);
    const numberOfBoxes = await childrenCheckboxs.count();

    expect(numberOfBoxes).toBeGreaterThan(0);
    for(let i = 0; i < numberOfBoxes; i++){
      await expect(childrenCheckboxs.nth(i)).toBeChecked();
      await childrenCheckboxs.nth(i).uncheck();
      await expect(childrenCheckboxs.nth(i)).not.toBeChecked();
    }
  }

  // verify parent category unchecked
  async verifyParentUnchecked(categoryName){
    const parentCheckbox = this.sideBar.getByRole('checkbox', {name: categoryName, exact: true});
    await expect(parentCheckbox).not.toBeChecked();
  }

  // verify filterd products
  async verifyFilterdProducts(categoryName){
    const arrayProductNames = await this.productNames.allTextContents();
    
    const categoryNames = await this.getCategoryChildrenNames(categoryName).allTextContents();


    const cleanCategoryNames = categoryNames.map(name => name.trim());
    

    for(const productName of arrayProductNames){
   
      const isMatching = cleanCategoryNames.some(category => productName.includes(category));
      

      expect(isMatching).toEqual(true)
    }

    
  }

  // verify children categories checkbox checked
  async verifyAllChildrenChecked(categoryName){
    const childrenCheckboxs = this.getCategoryChildren(categoryName);
    const numberOfBoxes = await childrenCheckboxs.count();

    expect(numberOfBoxes).toBeGreaterThan(0);
    for(let i = 0; i < numberOfBoxes; i++){
      
      await expect(childrenCheckboxs.nth(i)).toBeChecked();

    }
  }

  // check parent category
  async checkParentCategory(categoryName){
    const checkBox = this.sideBar.getByRole('checkbox', {name: categoryName, exact: true});
    await expect(this.productCards.first()).toBeVisible();
    const productsBeforeFilter = await this.productNames.allTextContents();
    await expect(checkBox).toBeVisible();
    await checkBox.check();
    await expect(checkBox).toBeChecked();

    //await expect(this.productNames.first()).not.toHaveText(productsBeforeFilter[0]);

    await expect.poll(async () => {
      const names = await this.productNames.allTextContents();
    

      return names;}).not.toEqual(productsBeforeFilter);

  }

  // verify other group a tree structure with parent and child categories
  async verifyOtherHierarchy(){
    await expect(this.otherGroup).toBeVisible();
    
    await expect(this.otherChildren.filter({ visible: true })).toHaveCount(5);
  }

  // verify power Tools group a tree structure with parent and child categories
  async verifyPowerToolsHierarchy(){
    await expect(this.powerToolsGroup).toBeVisible();
    
    await expect(this.powerToolsChildren.filter({visible: true})).toHaveCount(4);

  }
    
  // verify hand Tools Group a tree structure with parent and child categories.
  async verifyHandToolsHierarchy(){
    await expect(this.handToolsGroup).toBeVisible();
   
    await expect(this.handToolsChildren.filter({visible: true})).toHaveCount(7);
   
  }

  // verify category filter
  async verifyCategoryFilter(){
    // for loop
    const elements = [this.sideBar, this.categoryFilter, this.handToolsCategory, this.powerToolsCategory,this.otherCategory];
    for(const element of elements){
      await expect(element).toBeVisible();
    }

  }



  // verify that all active filters are reset after submiting a search query
  async verifySearchResetsFilters(){
    // sort dropdown option
    await expect(this.sortDropdown).toBeVisible();
    const defaultSortValue = await this.sortDropdown.inputValue();
    await this.sortDropdown.selectOption({ value: 'name,asc' });
    

    await expect(this.categoryCheckbox).toBeVisible();
    await this.categoryCheckbox.check();

    await expect(this.brandCheckbox).toBeVisible();
    await this.brandCheckbox.check();

    await expect(this.searchInput).toBeVisible();
    await this.searchInput.fill('hammer');

    await expect(this.searchButton).toBeVisible();
    await this.searchButton.click();

    // assertion category and brand reset to default 
    await expect(this.categoryCheckbox).not.toBeChecked();
    await expect(this.brandCheckbox).not.toBeChecked();

    // verify sorting dropdown resets to default
    await expect(this.sortDropdown).toHaveValue(defaultSortValue);

  

  }





  // open home page
  async open() {
    await this.page.goto('/');
  }

  // verify pagination
  async expectPaginationVisible(){
    // scroll down
    await this.pagination.scrollIntoViewIfNeeded();
    await expect(this.pagination).toBeVisible();

    const gridBox = await this.productGrid.boundingBox();
    const paginationBox = await this.pagination.boundingBox();
    
    expect(gridBox).not.toBeNull();
    expect(paginationBox).not.toBeNull();
    expect(paginationBox.y).toBeGreaterThanOrEqual(gridBox.y + gridBox.height);
    
   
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
    
  }

  // verify Pagination functionality
  async verifyPaginationFunctionality(){
    await expect(this.productCards.first()).toBeVisible();
    const arrayProductNames = await this.productNames.allTextContents();


    // click on page 2
    await expect(this.page2Button).toBeVisible();
    await this.page2Button.click();

    await expect(this.productNames.first()).toBeVisible();
    await expect(this.productNames.first()).not.toHaveText(arrayProductNames[0]);
    

    const arrayProductNamesPage2 = await this.productNames.allTextContents();
   

    expect(arrayProductNames).not.toEqual(arrayProductNamesPage2);

    await expect(this.activePage2).toBeVisible();
    
  }

  // verify search field displayed
  async verifySearchField(){
    await expect(this.searchInput).toBeVisible();
  }

  // verify and click search button
  async clickSearchButton(){
    await expect(this.searchButton).toBeVisible();
    await expect(this.searchButton).toBeEnabled();
    await this.searchButton.click();
  }

  // entering search query
  async enteringSearchQuery(query){
    await this.searchInput.fill(query);
  }



  // verify product grid remains unchange
  async verifyProductGridUnchanged(){
    await expect(this.productNames.first()).toBeVisible();

    const productBeforeSearch = await this.productNames.allTextContents();
    await this.enteringSearchQuery('ab');
    await this.clickSearchButton();
    const productAfterSearch = await this.productNames.allTextContents();
  
    expect(productAfterSearch).toEqual(productBeforeSearch);

  }

  // verify invalid search input
  async verifySearchInvalidInput(){
    await expect(this.searchInput).toHaveClass(/ng-invalid/);
    const inputClass = await this.searchInput.getAttribute('class');

  }

  // max length
  async verifyMaxSearchLength(){
    await this.verifySearchField();
    await this.enteringSearchQuery('a'.repeat(41));

    const actualValue = await this.searchInput.inputValue();
    const actualLength = actualValue.length;

    expect(actualLength).toBeLessThanOrEqual(40);
    
  }

  // search result displayed mutching product
  async verifyMatchingPorducts(query){
    //await expect(this.verifySearchField).toBeVisible();
    await this.verifySearchField()

    //await this.enteringSearchQuery(query);
    await expect(this.searchInput).toBeVisible();
    await this.searchInput.fill(query);
    
    await this.searchButton.click();
    await expect(this.searchResultCount).toBeVisible();

    await expect.poll(async () => {
      const names = await this.productNames.allTextContents();
      

      return names.length > 0 &&
          names.every(name =>
              name.toLowerCase().includes(query.toLowerCase())
          );
    }).toBe(true);

    await expect(this.productNames.first()).toBeVisible();
    const productNames = await this.productNames.allTextContents();

    // assertion product length
    expect(productNames.length).toBeGreaterThan(0);

    // check name
    for(const name of productNames){
      expect(name.toLowerCase()).toContain(query.toLowerCase());
      
    }
    
  }



}







    

    
    
   








    

    


      







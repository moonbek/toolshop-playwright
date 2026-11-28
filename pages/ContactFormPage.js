import { expect } from "@playwright/test";

export class ContactFormPage {
  constructor(page){
    this.page = page;
    // contact link locator
    this.contactLink = page.getByRole('link', {name: 'Contact', exact: true});
    // contact form locator
    //this.contactForm = page.locator('form[class="ng-untouched ng-pristine ng-invalid"]');
    this.contactForm = page.locator('app-contact form');
    // name locator
    this.name = page.getByLabel('First name');
    // lastName locator
    this.lastName = page.getByLabel('Last name');
    // Email address locator
    this.email = page.getByLabel('Email address');
    // Subject locator
    this.subject = page.getByLabel('Subject');
    // Message *
    this.message = page.getByLabel('Message *');
    // Error indicator locator
    this.errorMessage = page.getByText('Message must be minimal 50 characters', {exact: true});
    // Send butoon locator
    this.sendButton = page.getByRole('button', {name: 'Send', exact: true});
    // successful submission message
    this.successfulMessage = page.getByText('Thanks for your message! We will contact you shortly.', {exact: true});

  } 

  // Contact link on nav bar
  async expectContactForm(){
    await expect(this.contactLink).toBeVisible();
    await this.contactLink.click();
  }

  // Contact form page 
  async expectContactPage(){
    await expect(this.contactForm).toBeVisible();
  }

  // contact form page URL
  async expectContactURL(){
    await expect(this.page).toHaveURL(/contact/)
  }

  // verify all fiver fields on contact form
  async expectFiveFields(){
    await expect(this.name).toBeVisible();
    await expect(this.lastName).toBeVisible();
    await expect(this.email).toBeVisible();
    await expect(this.subject).toBeVisible();
    await expect(this.message).toBeVisible();
  }

  // verify dropdown menu is displayed and all options visible
  async expectDropdownOptionsVisible(){
    await expect(this.contactForm).toBeVisible();
    await expect(this.subject).toBeVisible();
    await this.subject.click();
    // verify all options visible
    //const customerService = this.subject.locator('option').filter( {hasText: /^Customer service$/ });

    const expectedOptions = [
      'Customer service',
      'Webmaster', 
      'Return',
      'Payments',
      'Warranty',
      //'Status of my order',
      //'Status of order',
    ]
    const options = this.subject.locator('option');

      for(const name of expectedOptions){
        const option = options.filter( {hasText: new RegExp(`^${name}$`)});
        await expect(option).toBeAttached();
      }

  }

  // verify the message must be at least 50 characters
  async expectMessageAtLeast50(){
    await expect(this.contactForm).toBeVisible();
    //await expect(this.contactForm).toBeVisible();
    await expect(this.message).toBeVisible();
    await this.message.click();
    await this.message.fill('a'.repeat(49));
    await this.sendButton.click();
    await expect(this.errorMessage).toBeVisible();
    // sreanshot or error message
    await expect(this.errorMessage).toBeVisible();
    await this.errorMessage.screenshot({path: 'tc-13-message-error.png'})

  }

  // fill the contact form
  async fillContactForm(data){
    await this.name.fill(data.firstName);
    await this.lastName.fill(data.lastName);
    await this.email.fill(data.email);
    await this.subject.selectOption( {label: data.subject });
    await this.message.fill(data.message);
  }




}
  
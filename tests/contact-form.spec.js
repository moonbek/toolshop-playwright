import { expect, test } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ContactFormPage } from '../pages/ContactFormPage';


test('click and verify that contact form is displayed', async ({page}) => {
  const homePage = new HomePage(page);
  await homePage.open()

  const contactPage = new ContactFormPage(page);
  // click on Contact link in nav bar
  await contactPage.expectContactForm();
  // verify contact form page visible
  await contactPage.expectContactPage();
  // verify contact form page URL
  await contactPage.expectContactURL();
  
})

test('verify all 5 fields visible on contact form', async({page}) =>{
  await page.goto('/contact');
  await expect(page.getByRole('heading', {name: 'Contact'})).toBeVisible();


  const contactPage = new ContactFormPage(page);
  // verify all 5 fields
  await contactPage.expectFiveFields();
})

test('verify all options from dropdown Subject menu are visible', async({page}) =>{
  await page.goto('/contact');
  await expect(page.getByRole('heading', {name: 'Contact'})).toBeVisible();

  const contactPage = new ContactFormPage(page);

  // verify dropdown displayed and all options visible
  await contactPage.expectDropdownOptionsVisible();
})
test('TQA-6: Subject includes "Status of order"', async ({ page }) => {
  await page.goto('/contact');

  const subject = page.getByLabel('Subject');
  await expect(subject).toBeVisible();

  test.fail(true, 'TQA-6: The site shows "Status of my order"');
  await expect(
    subject.locator('option').filter({ hasText: /^Status of order$/ })
  ).toBeAttached();
});

test('verify length of message must be at least 50', async({page}) => {
  await page.goto('/contact');
  await expect(page.getByRole('heading', {name: 'Contact'})).toBeVisible();

  const contactPage = new ContactFormPage(page);
  // verify length at least 50
  await contactPage.expectMessageAtLeast50();
})


test('successful submission', async ({page}) =>{
  await page.goto('/contact');
  await expect(page.getByRole('heading', {name: 'Contact'})).toBeVisible();

  const contactPage = new ContactFormPage(page);
  // fill all field with valid data
  await expect(contactPage.name).toBeVisible();
  //await contactPage.name.fill('Sam');
  await contactPage.fillContactForm( {
    firstName: 'Sam',
    lastName: 'Taylor',
    email: 'sam@example.com',
    subject: 'Customer service',
    message: 'Hello, I woull like more information about your return policy.'
  })
  await contactPage.sendButton.click();
  await expect(contactPage.successfulMessage).toBeVisible();
  // verify the form hidden
  await expect(contactPage.contactForm).not.toBeVisible()
  // screen shot of successful submission
  await contactPage.successfulMessage.screenshot({path: 'tc-14-message-successful.png'});


})



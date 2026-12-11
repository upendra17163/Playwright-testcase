const {test,expect} =require ('@playwright/test');

test('Playwright_Built_In_Locator', async ({page})=>{

test.slow();


     /*
    (1) page.getByRole();
    (2) page.getByPlaceholder();
    (3) page.getByText();
    (4) page.getByTitle();
    (5) page.getByAlttext();
    (6) page.getByTestId();
    (7) page.getByLable();
     */

await page.goto('https://testautomationpractice.blogspot.com/');

await page.getByText('PlaywrightPractice').click();

await page.waitForTimeout(3000);

await page.getByRole('button',{name:'Primary Action'}).click();
//await page.getByText('Primary Action').click();

await page.getByPlaceholder('Enter your full name').fill('sivajampala upendra');

const Message = await page.getByPlaceholder('Type your message here...');

await Message.fill("It returns the text inside an element, including hidden text and text from its child elements.");
await page.waitForTimeout(3000);

await page.getByLabel('Email Address:','upendra17163@gmail.com'); //type('upendra17163@gmail.com')

const logo = page.getByAltText('logo image');
await expect(logo).toBeVisible();

const edit = page.getByTestId('edit-profile-btn');
await edit.click();

await page.getByTestId('footer-button').click();




})
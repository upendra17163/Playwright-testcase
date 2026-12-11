import{test,expect} from '@playwright/test';

test('HandleRadioBtn', async ({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
  
const StandardBTN = page.locator("//input[@value='standard']");
await StandardBTN.check();
const status_FirstBTN = await StandardBTN.isChecked();
expect.soft(status_FirstBTN).toBe(true);

//await expect(StandardBTN).toBeChecked();

// const ExpressBTN = page.locator("//input[@value='express']")
// await expect(ExpressBTN).ischecked().toBefalsy();


const ExpressBTN = page.locator("//input[@value='express']");
const status = await ExpressBTN.isChecked();
expect(status).toBe(false);







})
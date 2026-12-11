import {test,expect} from "@playwright/test";

test('LoginFunctionality', async ({page})=>{
    test.slow();

await page.goto('https://www.demoblaze.com/index.html')

   //Approach -1
/*await page.locator('#login2').click();
await page.locator('#loginusername').type('pavanol');
await page.locator('#loginpassword').fill('test@123');
await page.locator("//button[@onclick='logIn()']").click();
await page.close();*/


//Approach-2
await page.click('#login2');
await page.fill('#loginusername','pavanol');
await page.type('#loginpassword','test@123');
await page.locator("//button[@onclick='logIn()']").click();
await page.close();


})
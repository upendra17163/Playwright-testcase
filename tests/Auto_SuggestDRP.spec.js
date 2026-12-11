const{test,expect}=require ("@playwright/test");

test('Auto_Suggestion',async({page})=>{
 
     await page.goto('https://www.redbus.in/')
     await page.locator('#srcinput').fill('HYD');
     
     













})

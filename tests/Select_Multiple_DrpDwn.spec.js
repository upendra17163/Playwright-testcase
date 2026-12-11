const {test,expect} =require ("@playwright/test");


test('Multiple_Options', async({page})=>{
await page.goto('https://testautomationpractice.blogspot.com/');


       //By Selectoption
 const MlColor = page.selectOption('#colors',['Blue','Red','Yellow']);

// await page.waitForTimeout(3000);

       //toHaveCount() 
 const MlOptions = await page.locator('#colors option');
 await expect(MlOptions).toHaveCount(7);


       
})
 
     // checking count in the drop down
test('Dropdown count', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const MlOptions2 = await page.$$('#colors option');

    console.log("Dropdown count:", MlOptions2.length);

    expect(MlOptions2.length).toBe(7);

});


   //checking requied color there in dropdown. 
test.only('Validate Green in dropdown', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const dropdown = page.locator('#colors');

    const text = await dropdown.textContent();

    console.log(text);

    expect(text.includes('Green')).toBeTruthy();

});


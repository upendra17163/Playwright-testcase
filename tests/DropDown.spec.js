const{test,expect} = require ('@playwright/test');

test('Handle_Dropdown',async({page})=>{
    test.slow();

await page.goto('https://testautomationpractice.blogspot.com/');

            //using lable
// const Drpvalue = await page.locator('#country');
// await Drpvalue.selectOption({label:'Germany'});
// await Drpvalue.screenshot({path:'ScreenShots/SelectedCountry.png'});
//await page.waitForTimeout(3000);

           //using value
const America = await page.locator('#country');
await America.selectOption({value:"usa"});
await America.screenshot({path:'ScreenShots/America.png'});
await page.waitForTimeout(2000);




          //using Index
//await page.locator('#country').selectOption({Index:4});
//await page.waitForTimeout(5000);
  
      //using Visible text

//await page.locator('#country').selectOption('Canada');
//await page.selectOption('#country','Canada');
//await page.waitForTimeout(5000);

})
   //to check total count in Drp

   test('totalCount',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/');
    // const count_valuesDRP= await page.locator("//select[@id='country']//option");
    // const totalCount = count_valuesDRP.count();
    // await expect(count_valuesDRP).toHaveCount(10);
    // console.log('TotalCountries:',totalCount);

    //Another approach "$$- matching all elements."

    const options = await page.$$('#country Option')
    console.log("Number of options:",options.length)
    await expect(options.length).toBe(10);


   })

 test('UsingLoops', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    const countrylist = await page.$$('#country option');

    let status = false;

    for (const option of countrylist) {

        let value = await option.textContent();

        if (value.includes('Kurnool')) {

            status = true;
          console.log("Kurnool is there in the DropDown List");
            break;
        }

    }

    expect(status).toBe(true);

});
   
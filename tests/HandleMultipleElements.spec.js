const{test, expect} =require ('@playwright/test')

test('MultipleElementsHandle', async({page})=>{

    await page.goto('https://www.demoblaze.com/index.html');

    //const Links = await page.$$('a');

    /*for(const Link of Links)
     {    
      
        const linktext = await Link.textContent();
        console.log(linktext);

     } */


    await page.waitForSelector("//div[@id='tbodyid']//div/h4");
     //const Multi_Products = await page.locator("//div[@id='tbodyid']//div/h4").first();
     const Multi_Products = await page.locator("//div[@id='tbodyid']//div/h4").last();
    //const Multi_Products = await page.locator("//div[@id='tbodyid']//div/h4").nth(5);
    await page.waitForTimeout(3000);
    console.log(await Multi_Products.textContent()); 


/*await page.waitForSelector("//div[@id='tbodyid']//div/h4");
const Multi_Items = await page.$$("//div[@id='tbodyid']//div/h4");
for(const Items of Multi_Items)
{

  console.log(await Items.textContent());
}*/





}
)
const{test,expect} =require('@playwright/test');

test('Handle_ChuckBox_SimpleApproach',async ({page})=>{

    await page.goto('https://testautomationpractice.blogspot.com/');

    //Individual selection

const monday = page.locator('#monday');
const tuesday = page.locator('#tuesday');
const wednesday = page.locator('#wednesday');
const thursday = page.locator('#thursday');
const friday = page.locator('#friday');

await wednesday.check();
await expect(wednesday).toBeChecked();
await friday.check();
await expect(friday).toBeChecked();
await expect(page.locator('#monday')).not.toBeChecked();


}) 
    
     //using loop concept

test('Using a for loop',async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

 const days = ['Wednesday', 'Friday'];

for (const day of days) {
    await page.locator(`#${day.toLowerCase()}`).check();
    await page.waitForTimeout(3000)
}

    })
    
    
   /* 
    const sunday = page.locator('#sunday');
    await sunday.check();
    await expect(sunday).toBeChecked();

    //const monday = page.locator('#monday');
    //await monday.check();
    //await expect(monday).not.toBeChecked();
    await expect(monday.isChecked()).resolves.toBeFalsy(); */




     // using Array

test('Using an array of locators', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');

const MultiCheckbox = [
    '#sunday',
    '#monday',
    '#saturday'
];

for (const MLcheckbox of MultiCheckbox) {
    const checkbox = page.locator(MLcheckbox);

    await checkbox.check();

    await expect(checkbox).toBeChecked();
}




})
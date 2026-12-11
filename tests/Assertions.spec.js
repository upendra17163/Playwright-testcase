import{test,expect} from '@playwright/test';

//toHaveURL |toBeVisible| toBeEnabled| toBeDisabled| toBeChecked| toHaveText| toHaveCount| toHaveValue| toHaveAttribute| toConatainText

test.only('Playwright_Assertions', async({page})=>{

await page.goto('https://testautomationpractice.blogspot.com/');
await page.getByText('PlaywrightPractice').click();

       //toHaveURl 
await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/p/playwrightpractice.html')
 
const Title = page.getByText('Automation Testing Practice');

        //toBeVisible
await expect (Title).toBeVisible();

       //toBeEnabled
const startBTN = page.getByRole('button',{name:'start'})
await expect (startBTN).toBeEnabled();

    //toBeDisabled

    const Unclickble = page.getByRole('button',{name:'Div with button role'});
    await expect(Unclickble).toBeDisabled();

     //toBeChecked
    
const checkbox = page.getByRole('checkbox', { name: 'Accept terms' });
await checkbox.check();                       // or .click()
await expect.soft(checkbox).toBeChecked();

//toHaveCount()
const Buttons = page.locator('button');
await expect(Buttons).toHaveCount(20);
console.log('Total buttons:', await Buttons.count());

 //toHaveValue()
const InputFirstName =  page.locator("//input[@class='full-width']");
await InputFirstName.fill('Upendra');
await expect.soft(InputFirstName).toHaveValue('Upendra');

  //toHaveAttribute()

 await expect(InputFirstName).toHaveAttribute('placeholder','Enter your full name');

 })
 
 //toContainText()

test('toContainText', async({page})=>{

await page.goto('https://www.demoblaze.com/index.html');
await page.click('#login2');
await page.fill('#loginusername','pavanol');
await page.type('#loginpassword','test@123');
await page.locator("//button[@onclick='logIn()']").click();

const ContainText = page.locator('#nameofuser');
await expect(ContainText).toContainText('Welcome')

//toHaveText();
//await expect(ContainText).toHaveText('Welcome')
await expect(ContainText).toHaveText('Welcome pavanol')


})





import {test, expect} from '@playwright/test';
test('complete saucedemo purchase flow', async({page})=>{
    await page.goto('https://www.saucedemo.com/')
    await page.locator('#user-name').fill('standard_user');
    await  page.locator('#password').fill('secret_sauce');
    await page.locator('#login-button').click();
   // await page.locator('.inventory-item-name').click();
   await page.getByTestId('inventory-item-name').first().click()
   await page.locator('#add-to-cart').click()
   await page.locator('.shopping_cart_link').click()
  await page.locator('#checkout').click()
    // await page.locator('#remove').click();
    await page.locator('#first-name').fill('Divya')
    await page.locator('#last-name').fill('saxena')
    await page.locator('#postal-code').fill('201001')
   await page.locator('#continue').click()
   await page.locator('#finish').click()
   await page.locator('#generate-pdf-order').click()
   
   





  });

test('complete saucedemo  shopping flow',async({page})=>{
  await page.goto('https://playwright.dev/')
})

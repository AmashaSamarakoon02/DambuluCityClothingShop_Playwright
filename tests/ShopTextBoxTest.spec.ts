import { test } from '@playwright/test';

test.describe('ShopTextBoxTest', () => {
  test('textBoxTests', async ({ page }) => {
    await page.goto('https://dambulu-city-clothing-shop.vercel.app/register');

    // 01. type your first name
    const firstName = page.locator('#firstName');
    await firstName.fill('Amasha');

    // 02. Append last name
    const lastName = page.locator('#lastName');
    await lastName.pressSequentially('Samara');
    await lastName.pressSequentially('koon'); // fill() dammoth overwrite wena nisa append karanna pressSequentially() gannawa

    // 03. Verify if text box is enabled
    const enabled = await page.locator('#email').isEnabled();
    console.log('Is email textbox enabled: ' + enabled);

    // 04. clear the typed text
    const clearText = page.locator("//*[@id='password']");
    await clearText.fill('Test1234');
    await page.waitForTimeout(1000);
    await clearText.clear();

    // 05. Retrieve the typed text
    const textElement = page.locator('#lastName');
    const value = await textElement.inputValue();
    console.log('Last name value is: ' + value);

    // 06. Type email and Tab
    const emailInput = page.locator('#email');
    await emailInput.fill('amashasamarakoon4@gmail.com');
    await emailInput.press('Tab');
    await page.waitForTimeout(1000);

    // Tab ebuwama focus eka next box ekata yanawa
    const focusedId = await page.evaluate(() => document.activeElement?.getAttribute('id'));
    console.log('After TAB focus is on: ' + focusedId);
  });
});
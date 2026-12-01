import { test, expect } from '@playwright/test';

test.describe('ShopButtonTest', () => {
  test('buttonTests', async ({ page }) => {
    await page.goto('https://dambulu-city-clothing-shop.vercel.app/login');

    // 01. Click Sign In button and Confirm title.
    // footer eke Subscribe button ekath type=submit nisa text eken select karanawa
    const signInButton = page.locator("//div[@id='root']//button[contains(.,'Sign In')]").first();
    await signInButton.click(); // email,password nathuwa click kalama page eka maru wenne na
    await page.waitForTimeout(2000);

    const expectedTitle = 'Login | Dambulla City Clothing Shop';
    const actualTitle = await page.title();
    if (expectedTitle === actualTitle) {
      console.log('Actual title same as expected.');
    } else {
      console.log('Actual title not same as expected. Actual: ' + actualTitle);
    }
    // await expect(page).toHaveTitle(expectedTitle); // - mekenuth puluwan Playwright assertion ekak

    // 02. Find the position of the Sign In button
    const getPosition = page.locator("//div[@id='root']//button[contains(.,'Sign In')]").first();
    const box = await getPosition.boundingBox();
    if (box) {
      const x = Math.round(box.x);
      const y = Math.round(box.y);
      console.log(`x position is: ${x} y position is: ${y}`);
    }

    // 03. Find the Sign In button color
    const getButtonColor = page.locator("//button[@type='submit' and contains(.,'Sign In')]").first();
    const colour = await getButtonColor.evaluate((el) =>
      window.getComputedStyle(el).getPropertyValue('background-color')
    );
    console.log('colour is: ' + colour);

    // 04. Find the height and width of this button
    const getSize = page.locator("//button[@type='submit' and contains(.,'Sign In')]").first();
    const sizeBox = await getSize.boundingBox();
    if (sizeBox) {
      const height = Math.round(sizeBox.height);
      const width = Math.round(sizeBox.width);
      console.log(`height is: ${height} width is: ${width}`);
    }
  });
});
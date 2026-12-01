import { test } from '@playwright/test';

test.describe('ShopRadio_CheckBoxTest', () => {
  test.use({ viewport: { width: 1920, height: 1080 } });

  test('checkboxTests', async ({ page }) => {
    await page.goto('https://dambulu-city-clothing-shop.vercel.app/shop');

    const checkboxList = page.locator(
      "//h3[text()='Availability']/following-sibling::div//input[@type='checkbox']"
    );
    console.log('Number of checkboxes: ' + (await checkboxList.count()));

    const labels = ['In stock only', 'New arrivals', 'On sale'];
    for (const label of labels) {
      const checkbox = page
        .locator(`//label[contains(.,'${label}')]/input[@type='checkbox']`)
        .first();

      if (!(await checkbox.isChecked())) {
        await checkbox.scrollIntoViewIfNeeded();
        await page.waitForTimeout(500);
        await checkbox.click(); // React state re-render nisa check() wenuwata click() danawa
        await page.waitForTimeout(1500);
      }
    }

    for (const label of labels) {
      const checkboxValue = await page
        .locator(`//label[contains(.,'${label}')]/input[@type='checkbox']`)
        .first()
        .isChecked();
      console.log(`Checkbox: ${label} selected value is: ${checkboxValue}`);
    }
    console.log('URL after filters: ' + page.url());

    await page.locator("//button[text()='Clear all filters']").first().click();
    await page.waitForTimeout(1500);

    const afterClear = await page
      .locator("//label[contains(.,'In stock only')]/input[@type='checkbox']")
      .first()
      .isChecked();
    console.log('After clear, In stock only selected: ' + afterClear);
  });

  // Radio
  // Mage site eke radio buttons (Payment Method) thiyenne /checkout page eke witharai.
  // ekata login wela cart ekata item ekak dala thiyenna ona. test account ekak thiyenawa nam meka use karanna puluwan.
  /*
  test('radioTests', async ({ page }) => {
    await page.goto('https://dambulu-city-clothing-shop.vercel.app/checkout');
    const radioList = page.locator("//input[@type='radio' and @name='paymentMethod']");
    const count = await radioList.count();

    for (let i = 0; i < count; i++) {
      const radio = radioList.nth(i);
      if (await radio.isChecked()) {
        console.log('default select radio button: ' + (await radio.getAttribute('value')));
      }
    }

    if (count > 0 && !(await radioList.first().isChecked())) {
      await radioList.first().check();
    }
  });
  */
});
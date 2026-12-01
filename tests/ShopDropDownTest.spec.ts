import { test, expect } from '@playwright/test';

test.describe('ShopDropDownTest', () => {
  test('shopDropDownTest', async ({ page }) => {
    // 1.1. ways of select values in basic dropdown (Home page eke Budget dropdown eka)
    await page.goto('https://dambulu-city-clothing-shop.vercel.app/home');
    const selectValue = page.locator('#hs-price');

    await selectValue.selectOption({ index: 1 }); // index eken select karanawa -> Under LKR 3,000
    await page.waitForTimeout(2000);
    await selectValue.selectOption({ label: 'Under LKR 5,000' }); // visible text eken select karanawa
    await page.waitForTimeout(2000);
    await selectValue.selectOption({ value: '10000' }); // option eke value="10000" thiyena eka

    // 1.2. get the number of dropdown options
    const priceOptions = selectValue.locator('option');
    const size = await priceOptions.count();
    console.log('Number of elements in dropDown: ' + size);

    const optionTexts = await priceOptions.allInnerTexts();
    for (const text of optionTexts) {
      console.log(text);
    }

    // 1.3 using pressSequentially / keyboard select dropdown value (Category dropdown eka)
    // categories server eken load wenna tikak welawa yanawa, eka nisa wait karanawa
    await expect(async () => {
      const optionCount = await page.locator('//select[@id="hs-category"]/option').count();
      expect(optionCount).toBeGreaterThan(1);
    }).toPass({ timeout: 15000 });

    const category = page.locator('#hs-category');
    const categoryOptions = category.locator('option');
    console.log('Number of categories: ' + (await categoryOptions.count()));

    for (const text of await categoryOptions.allInnerTexts()) {
      console.log(text);
    }

    await category.selectOption({ index: 1 }); // palaweni category eka
    await page.waitForTimeout(2000);
    await category.focus();
    await category.pressSequentially('All categories'); // sendKeys wage keyboard eken select karanna puluwan

    const selectedCategory = await category.locator('option:checked').innerText();
    console.log('Selected category: ' + selectedCategory);

    // 1.4 Shop page eke Sort by dropdown eka
    await page.goto('https://dambulu-city-clothing-shop.vercel.app/shop');
    const sortValue = page.locator('#sort');
    await sortValue.selectOption({ label: 'Price: Low to High' });
    await page.waitForTimeout(2000);

    const sortSelected = await sortValue.locator('option:checked').innerText();
    console.log('Sort selected: ' + sortSelected);
    console.log('URL after sort: ' + page.url()); // ?sort=price_asc kiyala enna ona
  });

  // 2. Search products from Home page search box
  test('shopSearchTest', async ({ page }) => {
    await page.goto('https://dambulu-city-clothing-shop.vercel.app/home');
    const searchBox = page.locator('#hs-search');
    await searchBox.fill('saree');
    await searchBox.press('Enter');
    await page.waitForTimeout(3000);
    console.log('URL after search: ' + page.url()); // shop page ekata yanawa search=saree ekka

    // product link okkoma ganna (/product/ walin patan ganna link)
    const productList = page.locator("//a[contains(@href,'/product/')]");
    const count = await productList.count();
    console.log('Number of product links: ' + count);

    for (let i = 0; i < count; i++) {
      const productName = (await productList.nth(i).innerText()).trim();
      if (productName.length > 0) {
        console.log(productName); // methanin apita one product eke nama print wela anthimata hari kenagata click karanna puluwan
      }
    }
  });
});
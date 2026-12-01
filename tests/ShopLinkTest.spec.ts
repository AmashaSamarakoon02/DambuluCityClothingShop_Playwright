import { test } from '@playwright/test';

test.describe('ShopLinkTest', () => {
  test('linkTests', async ({ page }) => {
    await page.goto('https://dambulu-city-clothing-shop.vercel.app/home');

    // 01. take me to Shop All page
    // "Shop All" link deka thiyenawa (desktop menu + mobile menu), eka nisa pennana eka witharak click karanawa
    const shopAllLinks = page.getByRole('link', { name: 'Shop All', exact: true });
    const linkCount = await shopAllLinks.count();
    for (let i = 0; i < linkCount; i++) {
      const shopAll = shopAllLinks.nth(i);
      if (await shopAll.isVisible()) {
        await shopAll.click();
        break;
      }
    }
    await page.waitForTimeout(2000);
    console.log('Shop All page URL: ' + page.url());
    await page.goBack();

    // 02. Find my destination (Login page eke Forgot Password link eka)
    await page.goto('https://dambulu-city-clothing-shop.vercel.app/login');
    const wheretoGo = page.getByRole('link', { name: /Forgot/i }).first();
    const path = await wheretoGo.evaluate((el: HTMLAnchorElement) => el.href);
    console.log('this link is going to: ' + path);

    // 03. Am I broken link?
    // React site ekak nisa title eke 404 enne na, page eke text eka check karanawa
    await page.goto('https://dambulu-city-clothing-shop.vercel.app/abc-not-exist');
    // CSS eken text eka UPPERCASE karala thiyena nisa toLowerCase() karala check karanawa
    const pageText = (await page.locator('body').innerText()).toLowerCase();
    if (pageText.includes('page not found')) {
      console.log('The link is broken');
    } else {
      console.log('Not broken');
    }

    // 04. Duplicate Link (404 page eke Back to Home link eka)
    // screen eke "BACK TO HOME" kiyala penna nisa linkText wada na, xpath text() eka use karanawa
    const homeLink1 = page.locator("//a[text()='Back to Home']").first();
    await homeLink1.click();
    await page.waitForTimeout(2000);
    console.log('Back to Home URL: ' + page.url());

    // 05. Count page links
    const pagelinkcount = await page.locator('a').count();
    console.log('Count of full page links: ' + pagelinkcount);

    // count footer links
    const footer = page.locator('footer');
    if ((await footer.count()) > 0) {
      const countoffooterlinks = await footer.first().locator('a').count();
      console.log('Count of footer links: ' + countoffooterlinks);
    }
  });
});
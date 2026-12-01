import { test, expect } from '@playwright/test';

test.describe('AlertTest', () => {
  // Mage site eke thiyena eka alert eka "Cancel order" button eke confirm eka witharai.
  // eka enne Login wela PENDING/CONFIRMED order ekak thiyena account ekakata witharai.
  // me deka oyage account eke email, password walin replace karanna.
  const EMAIL = 'amashasamarakoon4@gmail.com';
  const PASSWORD = 'ama@1234';

  test.beforeEach(async ({ page }) => {
    await page.goto('https://dambulu-city-clothing-shop.vercel.app/Login');
  });

  test('alertTests', async ({ page }) => {
    // 1. Login step
    const emailInput = page
      .locator("//input[@type='email' or contains(@name,'email') or contains(@placeholder,'email')]")
      .first();
    await emailInput.fill(EMAIL);

    const passwordInput = page
      .locator("//input[@type='password' or contains(@name,'password')]")
      .first();
    await passwordInput.fill(PASSWORD);

    const loginBtn = page
      .locator("//button[@type='submit' or contains(.,'Login') or contains(.,'Sign In')]")
      .first();
    await loginBtn.click();

    // Login wela URL eka /Login nathi wenakan wait wenawa
    await expect(page).not.toHaveURL(/\/Login/, { timeout: 15000 });
    await page.waitForTimeout(1500);

    // 2. Orders page ekata gihin ACTIVE tab eka click karanna
    await page.goto('https://dambulu-city-clothing-shop.vercel.app/orders');

    const activeTab = page
      .locator("//button[normalize-space()='ACTIVE' or normalize-space()='Active']")
      .first();
    await activeTab.scrollIntoViewIfNeeded();
    await activeTab.click();
    await page.waitForTimeout(1000);

    // 3. Active orders athule CONFIRMED / Confirm elements walata witharak yanna
    const confirmedElements = page.locator(
      "//*[normalize-space()='CONFIRMED' or normalize-space()='Confirmed' or normalize-space()='Confirm']"
    );
    const count = await confirmedElements.count();

    let clickedConfirm = false;
    for (let i = 0; i < count; i++) {
      const el = confirmedElements.nth(i);
      if (await el.isVisible()) {
        const text = await el.innerText();
        await el.scrollIntoViewIfNeeded();
        await el.click({ force: true });
        await page.waitForTimeout(1000);
        clickedConfirm = true;
        console.log('Clicked Confirm/Confirmed element: ' + text);
        break;
      }
    }

    if (!clickedConfirm) {
      console.log('No clickable visible Confirm/CONFIRMED element found.');
      return;
    }

    // 4. Cancel order button eka click karala alert popup eka verify karanna (Order cancel karanne na)
    const cancelBtn = page
      .locator(
        "//button[normalize-space()='Cancel order' or translate(normalize-space(),'abcdefghijklmnopqrstuvwxyz','ABCDEFGHIJKLMNOPQRSTUVWXYZ')='CANCEL ORDER']"
      )
      .locator('visible=true')
      .first();

    if (await cancelBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
      await cancelBtn.scrollIntoViewIfNeeded();

      // Playwright wala alert eka click karanna KALIN dialog listener eka register karanna one
      page.once('dialog', async (dialog) => {
        console.log('Confirmation alert displayed: ' + dialog.message());
        // Cancel obala order eka cancel nowena bawa verify karanawa (real order cancel karanne na)
        await dialog.dismiss();
        console.log('Alert dismissed -> Order cancel alert is ok... (safe verification).');
      });

      await cancelBtn.click();
      await page.waitForTimeout(1000);

      /*
      // Dummy / test order ekak witharak cancel karala OK flow eka balanna onenam
      // pahala tika uncomment karanna:
      page.once('dialog', async (dialog) => {
        console.log('Alert text (Accept test): ' + dialog.message());
        await dialog.accept();
        console.log('Order cancel kala (Alert Accepted).');
      });
      await cancelBtn.click();
      await page.waitForTimeout(1500);
      */
    } else {
      console.log('No visible Cancel order button found.');
    }
  });
});
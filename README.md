<div align="center">

# Dambulu City Clothing Shop – Playwright E2E Automation Framework

End-to-end UI test automation suite for **Dambulu City Clothing Shop**, converted from Java Selenium (TestNG) to **Playwright & TypeScript**.

[![Playwright & Allure Report](https://github.com/AmashaSamarakoon02/DambuluCityClothingShop_Playwright/actions/workflows/playwright.yml/badge.svg)](https://github.com/AmashaSamarakoon02/DambuluCityClothingShop_Playwright/actions/workflows/playwright.yml)
[![Allure Report](https://img.shields.io/badge/Allure%20Report-live-orange)](https://amashasamarakoon02.github.io/DambuluCityClothingShop_Playwright/)
[![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33?logo=playwright&logoColor=white)](https://playwright.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

📊 **[View the live Allure test report](https://amashasamarakoon02.github.io/DambuluCityClothingShop_Playwright/)** · 🌐 **[Live Shop App](https://dambulu-city-clothing-shop.vercel.app/)** · ⚙️ **[CI Runs](https://github.com/AmashaSamarakoon02/DambuluCityClothingShop_Playwright/actions)**

</div>

---

## Test Execution Demo

<div align="center">

[https://github.com/user-attachments/assets/21185419-975b-462e-b2ec-6d9ecace77dd](https://github.com/user-attachments/assets/21185419-975b-462e-b2ec-6d9ecace77dd)

</div>

---

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="screenshots/site.png" alt="Dambulu City Clothing Shop App" width="100%" />
      <br /><br />
      <img src="screenshots/ci-run.png" alt="GitHub Actions CI Workflow" width="100%" />
    </td>
    <td width="50%" valign="top">
      <img src="screenshots/allure-report.png" alt="Live Allure Report" width="100%" />
    </td>
  </tr>
</table>

---

## Test Automation Coverage

End-to-end UI tests (`Playwright`, `TypeScript`, `Allure Report`) live in [`tests/`](tests/).

| Test Spec | Covered Scenarios |
| :--- | :--- |
| **`AlertTest.spec.ts`** | Login flow, order history navigation, confirmation alert handling (`accept` / `dismiss`) |
| **`ShopButtonTest.spec.ts`** | Page title validation, button position (`x`, `y`), CSS color, and dimensions (`height`, `width`) |
| **`ShopDropDownTest.spec.ts`** | Price & category dropdown options, product sorting (`Price: Low to High`), and live search filtering |
| **`ShopLinkTest.spec.ts`** | Navigation links, broken link verification (`HTTP status >= 400`), full-page & footer link counts |
| **`ShopRadio_CheckBoxTest.spec.ts`** | Availability filter checkboxes (`In stock only`, `New arrivals`, `On sale`), URL query params, and filter reset |
| **`ShopTextBoxTest.spec.ts`** | Text input (`fill`), text appending (`pressSequentially`), field clearing, value retrieval, and `Tab` focus flow |

---

## Run Locally

```bash
# 1. Install dependencies
npm install

# 2. Install Playwright Chromium browser
npx playwright install chromium

# 3. Run all tests
npx playwright test --project=chromium --headed

# 4. Generate & open Allure Report
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report

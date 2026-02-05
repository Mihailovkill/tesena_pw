import { test, expect } from "@playwright/test";
import { MainPage } from "../POM/mainPage";
import * as users from "../data/users.json";

test("buy a product", async ({ page }) => {
  const mainPage = new MainPage(page);

  await test.step("add first product to cart", async () => {
    await page.goto("/");
    await expect(page).toHaveTitle(/PrestaShop/);
    await mainPage.addFirstProductToCart();
  });

  await test.step("Go to checkout and fill in info", async () => {
    await mainPage.proceedToCheckout();
    await mainPage.fillPersonalInformation(users.guestUser);
    await mainPage.fillAddress(users.guestUser);
  });

  await test.step("Select shipping method and complete order", async () => {
    await mainPage.selectShippingAndProceed();
    await mainPage.finishOrderAttempt();
  });
});

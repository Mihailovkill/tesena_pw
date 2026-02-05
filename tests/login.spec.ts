import { test, expect } from "@playwright/test";
import { LoginPage } from "../POM/loginPage";

test.describe("Login Validations", () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await page.goto("?controller=authentication");
  });

  test("should show error with invalid credentials", async () => {
    await loginPage.login("neexistujici-email@seznam.cz", "SpatneHeslo123");
    await expect(loginPage.alertError).toBeVisible();
  });

  test("should show error for invalid email format", async () => {
    await loginPage.emailInput.fill("chybny-format-emailu");
    await loginPage.loginBtn.click();
    const isInvalid = await loginPage.emailInput.evaluate(
      (el: HTMLInputElement) => !el.checkValidity()
    );
    expect(isInvalid).toBe(true);
    const validationMessage = await loginPage.emailInput.evaluate(
      (el: HTMLInputElement) => el.validationMessage
    );
    console.log(validationMessage);
    expect(validationMessage).not.toBe("");
  });

  test("should show validation error for short password", async () => {
    await loginPage.emailInput.fill("test@example.com");
    await loginPage.passwordInput.fill("123");
    await loginPage.loginBtn.click();
    const isInvalid = await loginPage.passwordInput.evaluate(
      (el: HTMLInputElement) => !el.checkValidity()
    );
    expect(isInvalid).toBe(true);
    const validationMessage = await loginPage.passwordInput.evaluate(
      (el: HTMLInputElement) => el.validationMessage
    );
    console.log(`Password validation message: ${validationMessage}`);
    expect(validationMessage).not.toBe("");
  });
});

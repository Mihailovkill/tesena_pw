import { Page, Locator, expect } from "@playwright/test";

export class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginBtn: Locator;
  readonly alertError: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator("#field-email");
    this.passwordInput = page.locator("#field-password");
    this.loginBtn = page.locator("#submit-login");
    this.alertError = page.locator(".alert-danger");
  }

  async login(email: string, pass: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(pass);
    await this.loginBtn.click();
  }

  async getErrorMessage() {
    return this.page.locator(".alert-danger").innerText();
  }

  async fillEmail(email: string) {
    await this.emailInput.fill(email);
    await this.loginBtn.click();
  }
}

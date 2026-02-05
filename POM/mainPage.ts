import { Page, Locator, expect } from "@playwright/test";

export class MainPage {
  readonly page: Page;
  readonly firstProduct: Locator;
  readonly addToCartBtn: Locator;
  readonly proceedToCheckoutBtn: Locator;
  readonly checkoutFinalBtn: Locator;
  readonly modalDialog: Locator;
  readonly cart: Locator;
  readonly cartSummary: Locator;
  readonly personalInfoSection: Locator;
  readonly continueBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstProduct = page.locator(".product-miniature").first();
    this.addToCartBtn = page.locator(".add-to-cart");
    this.proceedToCheckoutBtn = page.locator(".cart-content-btn a.btn-primary");
    this.checkoutFinalBtn = page.locator(".cart-content-btn .btn-primary");
    this.modalDialog = page.locator("#blockcart-modal");
    this.cart = page.locator(".cart-grid row");
    this.cartSummary = page.locator(".card cart-summary");
    this.personalInfoSection = this.page.locator(
      "#checkout-personal-information-step.-current"
    );
    this.continueBtn = page.locator(
      '#customer-form button[data-link-action="register-new-customer"]'
    );
  }

  async addFirstProductToCart() {
    await this.firstProduct.click();
    await this.addToCartBtn.click();
    await expect(this.modalDialog).toBeVisible();
  }

  async proceedToCheckout() {
    await this.proceedToCheckoutBtn.click();
    await expect(this.page.locator(".cart-grid.row")).toBeVisible();
    const finalCheckoutBtn = this.page.locator(".checkout a.btn-primary");
    await finalCheckoutBtn.click();
  }

  async fillPersonalInformation(user: any) {
    await expect(this.personalInfoSection).toBeVisible();
    await this.page.locator('input[name="id_gender"][value="1"]').check();
    await this.page.fill("#field-firstname", user.firstName);
    await this.page.fill("#field-lastname", user.lastName);
    await this.page.fill("#field-email", user.email);
    await this.page.locator('input[name="customer_privacy"]').check();
    await this.page.locator('input[name="psgdpr"]').check();
    await this.continueBtn.click();
  }

  async fillAddress(user: any) {
    const addressSection = this.page.locator(
      "#checkout-addresses-step.-current"
    );
    await expect(addressSection).toBeVisible();
    const addressInput = this.page.locator("#field-address1");
    await expect(addressInput).toBeEditable();
    await addressInput.fill(user.address);
    await this.page.fill("#field-postcode", user.zip);
    await this.page.fill("#field-city", user.city);
    await this.page.selectOption("#field-id_country", {
      label: "Czechia",
    });
    const stateSelect = this.page.locator("#field-id_state");

    if (await stateSelect.isVisible()) {
      await stateSelect.selectOption({ index: 1 });
    }
    await this.page.getByRole("button", { name: "Continue" }).click();
  }

  async selectShippingAndProceed() {
    const shippingSection = this.page.locator(
      "#checkout-delivery-step.-current"
    );
    await expect(shippingSection).toBeVisible();
    const firstShippingOption = this.page
      .locator('.delivery-option input[type="radio"]')
      .first();
    await firstShippingOption.check();
    await this.page.locator('button[name="confirmDeliveryOption"]').click();
  }

  async finishOrderAttempt() {
    const paymentSection = this.page.locator("#checkout-payment-step.-current");
    await expect(paymentSection).toBeVisible();
    const noPaymentWarning = this.page.locator(
      '.alert-danger:has-text("no payment method available")'
    );
    const placeOrderBtn = this.page.locator("#payment-confirmation button");

    if (await noPaymentWarning.isVisible()) {
      console.warn(
        "!!! TEST INFO: Objednávku nelze dokončit - demo e-shop nemá aktivní platební metody."
      );

      const tosCheckbox = this.page.getByRole("checkbox", {
        name: "I agree to the terms of",
      });
      await tosCheckbox.check();
      await expect(tosCheckbox).toBeChecked();

      await expect(placeOrderBtn).toBeDisabled();
    } else {
      await this.page
        .getByRole("checkbox", { name: "I agree to the terms of" })
        .check();
      await expect(placeOrderBtn).toBeEnabled();
      await placeOrderBtn.click();
    }
  }
}

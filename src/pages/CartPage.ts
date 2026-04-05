import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  // Locators
  private readonly cartHeading = 'text=Shopping Cart';
  private readonly cartItems = '.cart_description';
  private readonly cartEmptyText = 'text=Cart is empty!';
  private readonly deleteButtons = '.cart_quantity_delete';
  private readonly totalPrice = '.cart_total_price';
  private readonly checkoutButton = 'text=Proceed To Checkout';

  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await super.navigate('/view_cart');
  }

  async verifyProductInCart() {
    await expect(this.page.locator(this.cartHeading)).toBeVisible();
    await expect(this.page.locator(this.cartItems)).toBeVisible();
  }

  async verifyCartItemCount(expectedCount: number) {
    await expect(this.page.locator(this.cartItems)).toHaveCount(expectedCount);
  }

  async verifyProductByName(productName: string) {
    await expect(
      this.page.locator(this.cartItems).filter({ hasText: productName })
    ).toBeVisible();
  }

  async verifyCartIsEmpty() {
    await expect(this.page.locator(this.cartEmptyText)).toBeVisible();
  }

  async getTotalPrice(): Promise<string> {
    const total = await this.page.locator(this.totalPrice).last().textContent();
    return total?.trim() ?? '0';
  }

  async removeFirstItem() {
    await this.page.locator(this.deleteButtons).first().click();
  }

  async proceedToCheckout() {
    await this.page.click(this.checkoutButton);
  }
}

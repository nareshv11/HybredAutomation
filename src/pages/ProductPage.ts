import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductPage extends BasePage {
  // Locators
  private readonly productsNavLink = 'a[href="/products"]';
  private readonly searchInput = '#search_product';
  private readonly searchButton = '#submit_search';
  private readonly productWrapper = '.product-image-wrapper';
  private readonly addToCartButton = '.product-overlay .add-to-cart';
  private readonly continueShoppingButton = 'button:text("Continue Shopping")';
  private readonly viewCartLink = 'text=View Cart';
  private readonly searchedProductsHeading = 'text=Searched Products';

  constructor(page: Page) {
    super(page);
  }

  async navigate() {
    await super.navigate('/products');
  }

  async goToProducts() {
    await this.page.click(this.productsNavLink);
    await expect(this.page.locator(this.searchInput)).toBeVisible();
  }

  async searchProduct(productName: string) {
    await this.page.fill(this.searchInput, productName);
    await this.page.click(this.searchButton);
    await expect(this.page.locator(this.searchedProductsHeading)).toBeVisible();
  }

  async addFirstProductToCart() {
    await this.page.locator(this.productWrapper).first().hover();
    await this.page.locator(this.addToCartButton).first().click();
  }

  async continueShopping() {
    await this.page.click(this.continueShoppingButton);
  }

  async goToCart() {
    await this.page.click(this.viewCartLink);
  }

  async getProductCount(): Promise<number> {
    return this.page.locator(this.productWrapper).count();
  }
}

import { test } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { ProductPage } from '../../pages/ProductPage';
import { CartPage } from '../../pages/CartPage';

test.describe('Product & Cart - UI', () => {

  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();
    await login.login(process.env.LOGIN_EMAIL!, process.env.LOGIN_PASSWORD!);
    await login.verifyLoginSuccess();
  });

  test('Search and add a product to cart', async ({ page }) => {
    const product = new ProductPage(page);
    const cart = new CartPage(page);

    await product.goToProducts();
    await product.searchProduct('Tshirt');
    await product.addFirstProductToCart();
    await product.goToCart();
    await cart.verifyProductInCart();
  });

  test('Cart shows correct item after adding product', async ({ page }) => {
    const product = new ProductPage(page);
    const cart = new CartPage(page);

    await product.goToProducts();
    await product.searchProduct('Tshirt');
    await product.addFirstProductToCart();
    await product.goToCart();
    await cart.verifyCartItemCount(1);
  });

  test('Remove item from cart leaves cart empty', async ({ page }) => {
    const product = new ProductPage(page);
    const cart = new CartPage(page);

    await product.goToProducts();
    await product.searchProduct('Tshirt');
    await product.addFirstProductToCart();
    await product.goToCart();
    await cart.removeFirstItem();
    await cart.verifyCartIsEmpty();
  });

});

import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('AI Generated Login Tests', () => {

  test('Login with valid credentials', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();

    await login.login(process.env.LOGIN_EMAIL!, process.env.LOGIN_PASSWORD!);

    await login.verifyLoginSuccess();
  });

  test('Login with invalid email', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();

    await login.login('invalid-user@notreal.com', process.env.LOGIN_PASSWORD!);

    await login.verifyLoginError();
  });

  test('Login with incorrect password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();

    await login.login(process.env.LOGIN_EMAIL!, 'WrongPassword999!');

    await login.verifyLoginError();
  });
});

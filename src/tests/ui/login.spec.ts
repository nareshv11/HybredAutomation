import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { generateWrongPassword } from '../../utils/testData';

test.describe('Login - UI', () => {
  let login: LoginPage;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    await login.navigate();
  });

  test('Login with valid credentials', async () => {
    await login.login(
      process.env.LOGIN_EMAIL as string,
      process.env.LOGIN_PASSWORD as string
    );
    await login.verifyLoginSuccess();
  });

  test('Login with invalid email shows error', async () => {
    await login.login(
      'nobody@fake.com',
      process.env.LOGIN_PASSWORD as string
    );
    await login.verifyLoginError();
  });

  test('Login with wrong password shows error', async () => {
    await login.login(
      process.env.LOGIN_EMAIL as string,
      generateWrongPassword()
    );
    await login.verifyLoginError();
  });

  test('Login with both invalid email and wrong password shows error', async () => {
    await login.login('nobody@nowhere.com', 'Totally$Wrong99');
    await login.verifyLoginError();
  });

  test('Login with empty email is blocked by browser validation', async () => {
    await login.login('', process.env.LOGIN_PASSWORD as string);
    await login.verifyEmailFieldFocused();
  });

  test('Login with empty password is blocked by browser validation', async () => {
    await login.login(process.env.LOGIN_EMAIL as string, '');
    await login.verifyPasswordFieldFocused();
  });
});
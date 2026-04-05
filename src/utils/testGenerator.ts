import fs from 'fs';
import path from 'path';
import { TestCase } from '../types';

function buildLoginCall(tc: TestCase): string {
  const stepsText = tc.steps.join(' ').toLowerCase();
  const emailArg = stepsText.includes('<invalid email>')
    ? `'invalid-user@notreal.com'`
    : `process.env.LOGIN_EMAIL!`;
  const passwordArg = stepsText.includes('<incorrect password>')
    ? `'WrongPassword999!'`
    : `process.env.LOGIN_PASSWORD!`;
  return `await login.login(${emailArg}, ${passwordArg});`;
}

function buildAssertion(expectedResult: string): string {
  const lower = expectedResult.toLowerCase();
  if (lower.includes('logged in') || lower.includes('successfully')) {
    return `await login.verifyLoginSuccess();`;
  }
  if (lower.includes('incorrect') || lower.includes('invalid') || lower.includes('try again')) {
    return `await login.verifyLoginError();`;
  }
  if (lower.includes('session') || lower.includes('expired')) {
    return `await expect(page.locator('text=Session')).toBeVisible();`;
  }
  const sanitized = expectedResult.replace(/['"]/g, '').substring(0, 50);
  return `// TODO: assert for: "${sanitized}"`;
}

export function generatePlaywrightTests(testCases: TestCase[], outputPath?: string) {
  const resolvedPath = outputPath ?? path.resolve('src/tests/ui/aiGenerated.spec.ts');

  let content = `import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';

test.describe('AI Generated Login Tests', () => {
`;

  testCases.forEach((tc) => {
    content += `
  test('${tc.title}', async ({ page }) => {
    const login = new LoginPage(page);
    await login.navigate();

    ${buildLoginCall(tc)}

    ${buildAssertion(tc.expectedResult)}
  });
`;
  });

  content += `});\n`;

  fs.mkdirSync(path.dirname(resolvedPath), { recursive: true });
  fs.writeFileSync(resolvedPath, content);
  console.log(`✅ Generated ${testCases.length} test(s) → ${resolvedPath}`);
}

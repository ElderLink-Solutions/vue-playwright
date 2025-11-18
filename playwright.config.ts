import { defineConfig, devices, test as base, expect, type Page } from '@playwright/test';
import LoginPage from './tests/pages/LoginPage';

// Extend base test by providing a "loginPage" fixture.
const test = base.extend<{ loginPage: LoginPage }>({
  loginPage: async ({ page }: { page: Page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate(); // Navigate to the login page before each test
    await use(loginPage);
  },
});

export { test, expect };
export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
    baseURL: 'http://localhost:5173', // Base URL for your Vue app
  },
    projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:5173',
    timeout: 120 * 1000,
    reuseExistingServer: !process.env.CI,
  },
});
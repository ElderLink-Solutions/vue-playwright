// vue-playwright/tests/login.spec.ts
import { test, expect } from "../playwright.config";
import type LoginPage from "./pages/LoginPage";
import { waitForReady } from "./test-utils";

test.describe("Login Feature", () => {
  test('should allow a user to log in and see "you logged in" message', async ({
    loginPage,
  }: {
    loginPage: LoginPage;
  }) => {
    await waitForReady(async () => {
      await loginPage.login("username", "password");
      const message = await loginPage.getLoggedInMessage();
      expect(message).toBe("you logged in");
    });
  });
});

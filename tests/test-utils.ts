// tests/test-utils.ts
import { expect } from "@playwright/test";

export async function waitForReady(
  fn: () => Promise<void>,
  options?: { intervals?: number[]; timeout?: number },
): Promise<void> {
  const defaultIntervals = [1000, 2000, 5000]; // wait 1 second, then 2, then 5 between retries
  const defaultTimeout = 60000;

  await expect(fn).toPass({
    intervals: options?.intervals || defaultIntervals,
    timeout: options?.timeout || defaultTimeout,
  });
}

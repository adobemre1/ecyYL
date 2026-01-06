
import { test, expect } from '@playwright/test';

test.describe('Vault Display', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('renders vault component', async ({ page }) => {
        // Checking for "Vault" text or similar
        await expect(page.locator('div').filter({ hasText: /Vault|Storage|Secure/i }).first()).toBeVisible();
    });
});

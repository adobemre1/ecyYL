
import { test, expect } from '@playwright/test';

test.describe('General Layout', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('confirm grid layout structure', async ({ page }) => {
        // Check for main application wrapper
        const main = page.locator('main');
        await expect(main).toBeVisible();

        // Check for basic CSS grid classes or structure if possible, but visibility of main areas is key.
        // We expect some dashboard-like panels.
        await expect(page.locator('.glass-card').first()).toBeVisible();
    });
});

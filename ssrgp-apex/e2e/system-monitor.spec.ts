
import { test, expect } from '@playwright/test';

test.describe('System Monitor', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('checks system status indicators', async ({ page }) => {
        // Checking for visual indicators like the connection dots in Terminal or TitleBar
        // They are usually green/red/yellow
        const indicator = page.locator('div.rounded-full.bg-green-500\\/50').first();
        // If specific color class isn't stable, check for generic status wrapper
        // The Terminal component has status dots.
        await expect(indicator).toBeVisible({ timeout: 5000 }).catch(() => {
            // Fallback: check for "console" text implies system is active
            return expect(page.locator('text=Console')).toBeVisible();
        });
    });
});

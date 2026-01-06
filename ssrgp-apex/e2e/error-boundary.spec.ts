
import { test, expect } from '@playwright/test';

test.describe('Resilience', () => {
    test('does not crash on 404', async ({ page }) => {
        await page.goto('/non-existent-route');
        // Next.js usually shows 404 page.
        // We verify it doesn't crash the browser or show white screen.
        await expect(page.locator('text=404').or(page.locator('text=Page Not Found'))).toBeVisible();
    });
});


import { test, expect } from '@playwright/test';

test.describe('Network Status', () => {
    test('detects online state', async ({ page }) => {
        await page.goto('/');
        // Verify we are not showing an offline error
        const offlineAlert = page.locator('.alert-danger', { hasText: 'OFFLINE' });
        await expect(offlineAlert).not.toBeVisible();
    });

    // We can simulate offline, but for basic E2E just checking app load implies network/local server worked.
});

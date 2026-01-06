
import { test, expect } from '@playwright/test';

test.describe('User Preferences', () => {
    test('local storage is accessible', async ({ page }) => {
        await page.goto('/');
        // Attempt to write/read from local storage to ensure persistence layer works
        await page.evaluate(() => {
            localStorage.setItem('eCy-test-pref', 'true');
        });

        const val = await page.evaluate(() => {
            return localStorage.getItem('eCy-test-pref');
        });

        expect(val).toBe('true');
    });
});

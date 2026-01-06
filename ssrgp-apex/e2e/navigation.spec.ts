
import { test, expect } from '@playwright/test';

test.describe('Navigation', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
    });

    test('root validates successfully', async ({ page }) => {
        await expect(page).toHaveURL(/\/$/);
        await expect(page).toHaveTitle(/eCy|Grid|Console/i);
    });
});

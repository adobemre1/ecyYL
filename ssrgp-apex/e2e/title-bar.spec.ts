
import { test, expect } from '@playwright/test';

test.describe('Title Bar', () => {
    test.beforeEach(async ({ page }) => {
        // Mock Electron API for TitleBar to appear
        await page.addInitScript(() => {
            window.electronAPI = {
                on: () => { },
                invoke: async () => { },
                minimize: () => { console.log('minimized'); },
                close: () => { console.log('closed'); }
            };
        });
        await page.goto('/');
    });

    test('renders title bar in electron mode', async ({ page }) => {
        await expect(page.locator('text=eCy System // The Grid')).toBeVisible();
    });

    test('minimize and close buttons exist', async ({ page }) => {
        await expect(page.locator('button .lucide-minus').or(page.locator('button svg.lucide-minus'))).toBeVisible();
        await expect(page.locator('button .lucide-x').or(page.locator('button svg.lucide-x'))).toBeVisible();
    });
});

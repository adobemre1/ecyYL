
import { test, expect } from '@playwright/test';

// 1. Terminal Test
test.describe('Terminal Console', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        // Mock window.electronAPI if needed, but for E2E we might just check UI presence
        // However, the component checks `if (!api) return;` so we might need to mock it in a preload or init script if not running in actual Electron.
        // For web-based E2E (Playwright), window.electronAPI is undefined.
        // The component renders nothing if !api in useEffect? No, useEffect sets listeners.
        // But handleCommand checks `if (!api)`.
        // Let's see if we can expose a mock.
        await page.addInitScript(() => {
            window.electronAPI = {
                on: (channel, func) => { },
                invoke: async (channel, data) => { return ["Mock outcome"]; },
                minimize: () => { },
                close: () => { }
            };
        });
        await page.reload();
    });

    test('renders terminal interface', async ({ page }) => {
        await expect(page.locator('text=Terminal / Console')).toBeVisible();
        await expect(page.locator('text=eCy@GRID:~$')).toBeVisible();
    });

    test('accepts command input', async ({ page }) => {
        const input = page.locator('form').filter({ hasText: 'eCy@GRID:~$' }).locator('input[type="text"]');
        await input.fill('help');
        await input.press('Enter');

        // It appends "> help" to logs locally
        await expect(page.locator('text=> help')).toBeVisible();
    });
});

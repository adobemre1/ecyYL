
import { test, expect } from '@playwright/test';

test('activates agent control via IPC', async ({ page }) => {
    // V8 Standard: Mock the backend dependencies to ensure UI isolation
    await page.route('**/api/stats', async route => {
        await route.fulfill({
            status: 200,
            contentType: 'application/json',
            body: JSON.stringify({
                today: { orders: 5, revenue: 100, deliveries: 5, shorts: 1, articles: 0 },
                thisWeek: { orders: 20, revenue: 500, avgOrderValue: 25 },
                thisMonth: { totalRevenue: 2000, passiveIncome: 500, activeIncome: 1500 },
                automation: { successRate: 100, avgProcessingTime: 30, customerSatisfaction: 5.0 },
                projections: { nextDay: 120, weekProjection: 800, monthProjection: 3000, growthRate: 0.1, confidence: 90, trend: 'UP' }
            })
        });
    });

    // Navigate to Home (Dashboard is on the main page)
    await page.goto('/');

    // Wait for Sync Text or Button (Handling animation/loading)
    // The mock is instant, so loading should be false very quickly.

    // Verify Header (Wait for mount)
    await expect(page.getByRole('heading', { name: /APEX GRID COMMAND/i })).toBeVisible({ timeout: 5000 });

    // Verify Engine Control Panel
    await expect(page.getByText('Engine Control')).toBeVisible({ timeout: 5000 });

    // Locate the "Trigger Cycle" button (Check via text to avoid role issues)
    const triggerBtn = page.getByText('Trigger Cycle');
    await expect(triggerBtn).toBeVisible({ timeout: 5000 });

    // Click it
    await triggerBtn.click();

    // Check for init toast or text
    await expect(page.getByText('INITIATING...')).toBeVisible();

});

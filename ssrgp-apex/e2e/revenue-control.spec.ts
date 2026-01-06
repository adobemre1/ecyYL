import { test, expect } from '@playwright/test';

test.describe('Revenue Control Panel', () => {
    test.beforeEach(async ({ page }) => {
        // Mock the Revenue Engine API
        await page.route('http://localhost:3001/api/stats', async route => {
            await route.fulfill({
                status: 200,
                contentType: 'application/json',
                body: JSON.stringify({
                    today: { orders: 5, revenue: 120.50, deliveries: 4, shorts: 2, articles: 1 },
                    thisWeek: { orders: 35, revenue: 850.00, avgOrderValue: 24.2 },
                    thisMonth: { totalRevenue: 3400, passiveIncome: 1200, activeIncome: 2200 },
                    automation: { successRate: 98.5, avgProcessingTime: 120, customerSatisfaction: 4.8 },
                    projections: { nextDay: 150, weekProjection: 1000, monthProjection: 4500, growthRate: 0.15, confidence: 92, trend: 'UP' }
                })
            });
        });

        await page.route('http://localhost:3001/api/trigger', async route => {
            await route.fulfill({ status: 200, body: JSON.stringify({ success: true }) });
        });

        await page.route('http://localhost:3001/api/boost', async route => {
            await route.fulfill({ status: 200, body: JSON.stringify({ success: true }) });
        });

        await page.goto('/');
        // Wait for dashboard to load (Engine Control header appears after loading=false)
        await page.waitForSelector('h3:has-text("Engine Control")');
    });

    test('displays V4.0_GOLDEN badge', async ({ page }) => {
        const badge = page.locator('text=V4.0_GOLDEN');
        await expect(badge).toBeVisible();
    });

    test('trigger cycle button shows toast on click', async ({ page }) => {
        // Find the Trigger Cycle button
        const triggerBtn = page.locator('button:has-text("Trigger Cycle")');
        await expect(triggerBtn).toBeVisible();

        // Click it
        await triggerBtn.click();

        // Check for toast message
        // Note: Sonner toasts usually appear in a specific container, but text search works generally
        await expect(page.locator('text=INITIATING SUPREME CYCLE...')).toBeVisible();
        await expect(page.locator('text=Revenue Core synchronization started.')).toBeVisible();

        // Wait for potential failure toast (since backend might be offline)
        // or success if mocked/online. In this dev env, backend is likely offline so fail is expected?
        // Actually the code tries to fetch localhost:3001. If that fails, it catches and shows error toast.

        // We can check for either success OR failure toast to verify interaction loop completed, 
        // OR check that the button returns to idle state.

        // Let's just verify the initial "INITIATING" toast appearing proves the handler fired.
    });

    test('boost button shows toast on click', async ({ page }) => {
        const boostBtn = page.locator('button:has-text("One-Click Boost")');
        await expect(boostBtn).toBeVisible();

        await boostBtn.click();

        // Boost button doesn't have an intermediate "initiating" toast in the code I wrote?
        // Let's check code:
        // handleBoost: setBoosting(true), try boostTopic..., then toast.success OR toast.error.
        // If boostTopic fails immediately (fetch failure), it goes to catch -> toast.error("BOOST FAILURE").

        // So we expect "BOOST FAILURE" or "BOOST ACTIVE".
        await expect(page.locator('text=BOOST ACTIVE')).toBeVisible();
    });
});

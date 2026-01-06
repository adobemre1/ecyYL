import { test, expect } from '@playwright/test';

test.describe('TubeGenius Dashboard', () => {
    test('should load dashboard and show revenue intelligence', async ({ page }) => {
        // Mock the API stats call
        await page.route('http://localhost:3001/api/stats', async route => {
            const json = {
                today: { orders: 5, revenue: 250, deliveries: 4 },
                thisWeek: { orders: 20, revenue: 1000, avgOrderValue: 50 },
                thisMonth: { totalRevenue: 5000, passiveIncome: 1000, activeIncome: 4000 },
                automation: { successRate: 99.9, avgProcessingTime: 1.0, customerSatisfaction: 5.0 }
            };
            await route.fulfill({ json });
        });

        await page.goto('/');

        // Check Title
        await expect(page.getByText('TUBEGENIUS')).toBeVisible();
        await expect(page.getByText('Autonomous OS v4.0')).toBeVisible();

        // Check Navigation
        await expect(page.getByText('Health Monitor')).toBeVisible();
        await expect(page.getByText('Pipeline Engine')).toBeVisible();

        // Check Stats Loading (mapped from API)
        // We mocked orders=5, app maps it to 'processedToday' which is labeled 'Throughput'
        await expect(page.getByText('Throughput').first()).toBeVisible();
        await expect(page.getByText('5')).toBeVisible();

        // Interaction test
        const startBtn = page.getByRole('button', { name: /START NON-STOP AI/i });
        await expect(startBtn).toBeVisible();
        await startBtn.click();

        await expect(page.getByRole('button', { name: /STOP ENGINE/i })).toBeVisible();
    });

    test('should navigate tabs', async ({ page }) => {
        await page.goto('/');

        // Click Strategy Tab
        await page.getByText('Strategy Cluster').click();
        await expect(page.getByText('RE-CALIBRATE')).toBeVisible();

        // Click Terminal Tab
        await page.getByText('System Logs').click();
        await expect(page.getByText('ROOT@TUBEGENIUS:~/automation')).toBeVisible();
    });
});

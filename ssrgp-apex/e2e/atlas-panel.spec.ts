import { test, expect } from '@playwright/test';

test('atlas panel mission input works', async ({ page }) => {
    // Navigate to the page containing AtlasPanel (assuming root)
    await page.goto('/');
    // await page.waitForLoadState('networkidle'); // Removed to prevent timeout on polling
    await page.waitForSelector('input[placeholder="ENTER DIRECTIVE..."]');
    await page.fill('input[placeholder="ENTER DIRECTIVE..."]', 'Test Goal');
    await page.click('button:text("[INIT]")');
    const inputValue = await page.inputValue('input[placeholder="ENTER DIRECTIVE..."]');
    expect(inputValue).toBe('Test Goal');
});

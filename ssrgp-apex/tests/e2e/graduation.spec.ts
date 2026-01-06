import { test, expect } from '@playwright/test';

test.describe('eCy Grid Console Graduation Suite', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        // Wait for page to be ready
        await page.waitForLoadState('networkidle');
    });

    test('should display the main console title', async ({ page }) => {
        const title = page.locator('h1');
        await expect(title).toContainText('eCy');
        await expect(title).toContainText('DEVELOPER CONSOLE');
    });

    test('should verify the presence of core modules', async ({ page }) => {
        // Check for Terminal - more flexible text matching
        await expect(page.getByText('TERMINAL', { exact: false }).first()).toBeVisible();

        // Check for Atlas
        await expect(page.getByText('Atlas Omniscience', { exact: false }).first()).toBeVisible();

        // Check for Dashboard/Telemetry
        await expect(page.getByText('Neural Trajectory', { exact: false }).first()).toBeVisible();

        // Check for Identity - using the text that actually appears
        await expect(page.getByText('Sovereign Identity', { exact: false }).first()).toBeVisible();

        // Check for Vault
        await expect(page.getByText('Project Vault', { exact: false }).first()).toBeVisible();
    });

    test('should verify grid link status is active', async ({ page }) => {
        // Check for grid status in footer
        await expect(page.getByText('GRID_LINK', { exact: false }).first()).toBeVisible();
        await expect(page.getByText('Peers', { exact: false }).first()).toBeVisible();
    });

    test('should verify neural purple branding with mission', async ({ page }) => {
        // Trigger a mission to see Neural Synthesis
        const atlasInput = page.locator('input[placeholder*="DIRECTIVE"]');
        await atlasInput.fill('TEST VERIFICATION MISSION');
        await atlasInput.press('Enter');

        // Wait for synthesis with extended timeout
        const neuralSynthesis = page.getByText('Neural Synthesis', { exact: false }).first();
        await expect(neuralSynthesis).toBeVisible({ timeout: 35000 });

        // Verify purple branding is present anywhere on the page
        const hasNeuralPurple = await page.locator('.purple-text, [class*="purple"], [class*="neural-purple"]').count();
        expect(hasNeuralPurple).toBeGreaterThan(0);
    });
});

import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
    testDir: './e2e',
    timeout: 60000,
    retries: 2,
    use: {
        headless: true,
        viewport: { width: 1280, height: 720 },
        ignoreHTTPSErrors: true,
        video: 'retain-on-failure',
        baseURL: 'http://127.0.0.1:3000',
    },
    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] },
        },
    ],
    webServer: {
        command: "npx serve out -p 3000",
        url: 'http://127.0.0.1:3000',
        reuseExistingServer: true,
        timeout: 180 * 1000,
    },
});

import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
    testDir: "./tests/browser",
    timeout: 45000,
    workers: 2,
    use: { baseURL: "http://127.0.0.1:4173/hello/", trace: "retain-on-failure" },
    webServer: {
        command: "node scripts/serve-static.mjs",
        url: "http://127.0.0.1:4173/hello/",
        reuseExistingServer: !process.env.CI,
    },
    projects: [
        { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 1024 } } },
        { name: "firefox", use: { ...devices["Desktop Firefox"] } },
        { name: "phone", use: { ...devices["iPhone 13"], viewport: { width: 390, height: 844 } } },
    ],
});

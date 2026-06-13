import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests",
  timeout: 60000,
  retries: 1,
  reporter: [
    ["html", { outputFolder: "reporte", open: "never" }],
    ["list"],
    ["json", { outputFile: "reporte/results.json" }],
  ],
  use: {
    baseURL: "https://www.youtube.com",
    headless: false,
    screenshot: "on",
    video: "retain-on-failure",
    trace: "on-first-retry",
    locale: "en-US",
    storageState: "auth.json",
  },
  projects: [
    {
      name: "chromium",
      use: { 
        ...devices["Desktop Chrome"],
        locale: "en-US",
        storageState: "auth.json",
      },
    },
  ],
});
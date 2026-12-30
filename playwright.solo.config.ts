import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:4176";
export default defineConfig({
  testDir: "tests/solo",
  use: { baseURL, reducedMotion: "reduce", screenshot: "only-on-failure" },
  webServer: {
    command: "npm run build:solo && npm run preview:solo",
    url: baseURL,
    reuseExistingServer: false,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    {
      name: "mobile",
      use: { ...devices["iPhone 13"], defaultBrowserType: "chromium" },
    },
  ],
});

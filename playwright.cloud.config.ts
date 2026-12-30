import { defineConfig, devices } from "@playwright/test";

const baseURL = "http://127.0.0.1:4196";
const state = "--persist-to .wrangler/intern-e2e";
export default defineConfig({
  testDir: "tests/cloud",
  use: { baseURL, reducedMotion: "reduce", screenshot: "only-on-failure" },
  webServer: {
    command: `npm run build:cloud && npm run db:local -- ${state} && npm run preview:cloud -- ${state}`,
    env: { WRANGLER_SEND_METRICS: "false", CI: "true" },
    url: baseURL,
    timeout: 180000,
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

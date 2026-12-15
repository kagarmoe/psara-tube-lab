import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "e2e",
  testMatch: ["**/screenshots/capture.ts"],
  reporter: [["list"]],
  timeout: 120_000,
  use: { baseURL: "http://127.0.0.1:3212" },
  webServer: {
    command: "npm run build && npm run preview -- --host 127.0.0.1 --port 3212",
    url: "http://127.0.0.1:3212/login",
    reuseExistingServer: !process.env.CI,
    timeout: 180_000,
    env: {
      DATABASE_URL: process.env.DATABASE_URL ??
        "postgresql://psara:psara_dev@localhost:5433/psara_tube_lab",
      SESSION_SECRET: process.env.SESSION_SECRET ??
        "screenshot-session-secret-change-me",
      DEMO_MODE: "true",
    },
  },
  projects: [
    { name: "tablet", use: { ...devices["iPad (gen 7) landscape"], browserName: "chromium" } },
    { name: "phone", use: { ...devices["iPhone 13"], browserName: "chromium" } },
  ],
});

import fs from "node:fs";
import { defineConfig, devices } from "@playwright/test";

// Optional user-extracted OS libs when `playwright install-deps` cannot use sudo.
const extraLibDirs = [
  process.env.PLAYWRIGHT_LD_LIBRARY_PATH,
  "/tmp/pw-libs/usr/lib/x86_64-linux-gnu",
  "/tmp/pw-libs/lib/x86_64-linux-gnu",
].filter((dir): dir is string => typeof dir === "string" && fs.existsSync(dir));
if (extraLibDirs.length > 0) {
  process.env.LD_LIBRARY_PATH = [...extraLibDirs, process.env.LD_LIBRARY_PATH ?? ""]
    .filter(Boolean)
    .join(":");
}

const port = 4173;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  use: {
    baseURL,
    trace: "off",
    video: "off",
  },
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 4173",
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120_000,
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    // WebKit needs GTK 4 / GStreamer. Skip when those host libraries are absent.
    ...(fs.existsSync("/usr/lib/x86_64-linux-gnu/libgtk-4.so.1")
      ? [{ name: "webkit", use: { ...devices["Desktop Safari"] } }]
      : []),
  ],
});

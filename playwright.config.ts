import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { defineConfig, devices } from "@playwright/test";

// Optional user-extracted OS libs when `playwright install-deps` cannot use sudo.
const extraLibDirs = [
  process.env.PLAYWRIGHT_LD_LIBRARY_PATH,
  "/tmp/pw-libs/usr/lib/x86_64-linux-gnu",
  "/tmp/pw-libs/lib/x86_64-linux-gnu",
  "/tmp/pw-libs/root/usr/lib/x86_64-linux-gnu",
  "/tmp/pw-libs/root/lib/x86_64-linux-gnu",
].filter((dir): dir is string => typeof dir === "string" && fs.existsSync(dir));
if (extraLibDirs.length > 0) {
  process.env.LD_LIBRARY_PATH = [...extraLibDirs, process.env.LD_LIBRARY_PATH ?? ""]
    .filter(Boolean)
    .join(":");
}

function browserCacheHasChromium(dir: string | undefined): boolean {
  if (!dir || !fs.existsSync(dir)) {
    return false;
  }
  return fs.readdirSync(dir).some((name) => name.startsWith("chromium"));
}

const fallbackBrowserPath = path.join(os.homedir(), ".cache/ms-playwright");
if (
  !browserCacheHasChromium(process.env.PLAYWRIGHT_BROWSERS_PATH) &&
  browserCacheHasChromium(fallbackBrowserPath)
) {
  process.env.PLAYWRIGHT_BROWSERS_PATH = fallbackBrowserPath;
}

const port = 4173;
const baseURL = `http://127.0.0.1:${port}`;

export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  // Next `start` was OOM-killed at the default worker count on this host
  // (154 tests across Chromium + Firefox). Two workers keep the artifact
  // server alive; override with PLAYWRIGHT_WORKERS when the machine allows it.
  workers: Number(process.env.PLAYWRIGHT_WORKERS) || 1,
  forbidOnly: !!process.env.CI,
  retries: 1,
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

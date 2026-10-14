import { defineConfig } from "@playwright/test";

let launchOptions = {};
// Optional bundled browser for minimal Linux sandboxes without Playwright's
// system browser/dependencies. Normal local runs use `npx playwright install`.
if (process.env.SMM_BUNDLED_CHROMIUM === "1") {
  const {
    default: chromium,
    inflate,
    setupLambdaEnvironment,
  } = await import("@sparticuz/chromium");
  const { fileURLToPath } = await import("node:url");
  const { tmpdir } = await import("node:os");
  const { join } = await import("node:path");
  const bundle = new URL(
    "../bin/al2023.tar.br",
    import.meta.resolve("@sparticuz/chromium"),
  );
  await inflate(fileURLToPath(bundle));
  setupLambdaEnvironment(join(tmpdir(), "al2023", "lib"));
  launchOptions = {
    executablePath: await chromium.executablePath(),
    args: chromium.args.filter((arg) => arg !== "--single-process"),
  };
}

export default defineConfig({
  testDir: "./tests",
  fullyParallel: true,
  workers: process.env.BASELINE_URL ? 1 : 2,
  timeout: process.env.BASELINE_URL ? 120000 : 45000,
  reporter: "list",
  expect: { timeout: 15000 },
  use: {
    baseURL: process.env.TEST_BASE_URL || "http://127.0.0.1:3000",
    reducedMotion: "reduce",
    launchOptions,
    screenshot: "only-on-failure",
    trace: process.env.BASELINE_URL ? "off" : "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1440, height: 900 } } },
    {
      name: "mobile",
      use: {
        viewport: { width: 390, height: 844 },
        isMobile: true,
        hasTouch: true,
      },
    },
  ],
  webServer: {
    command: "npm run build && npm run start -- --port 3000",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: !process.env.CI,
    timeout: 120000,
  },
});

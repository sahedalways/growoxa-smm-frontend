import { test, expect } from "@playwright/test";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const routes = [
  "/",
  "/about/",
  "/api/",
  "/services/",
  "/services/catalog/",
  "/services/catalog/?platform=instagram",
  "/services/platform/?platform=instagram",
  "/services/platform/?platform=unknown",
  "/blog/",
  "/blog/plan-instagram-campaign/",
  "/blog/planning-video-launch-week-checklist/",
  "/blog/repeatable-short-form-content-rhythm/",
  "/blog/simple-profitable-reseller-workflow/",
  "/blog/meaningful-metrics-audience-growth/",
  "/blog/clear-service-descriptions-clients-trust/",
  "/contact/",
  "/login/",
  "/register/",
  "/forgot-password/",
  "/privacy-policy/",
  "/refund-policy/",
  "/terms-of-service/",
  "/404.html",
];

async function ready(page) {
  await page.locator('html[data-site-ready="true"]').waitFor();
}

async function loadImages(page) {
  return page.evaluate(async () => {
    const images = [...document.images];
    await Promise.all(
      images.map(async (image) => {
        image.loading = "eager";
        // Hidden placeholders (e.g. an invalid platform) intentionally have no src.
        if (!image.getAttribute("src")) return;
        try {
          await image.decode();
        } catch {
          /* report below */
        }
      }),
    );
    await new Promise((resolve) =>
      requestAnimationFrame(() => requestAnimationFrame(resolve)),
    );
    return images
      .filter((image) => image.getAttribute("src") && !image.naturalWidth)
      .map((image) => image.src);
  });
}

for (const route of routes) {
  test(`renders ${route} without regressions`, async ({
    page,
    browser,
  }, testInfo) => {
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    const response = await page.goto(route);
    expect(response.status()).toBe(route === "/404.html" ? 404 : 200);
    await ready(page);
    await expect(page.locator("h1:visible").first()).toBeVisible();
    await expect(page.locator(".site-header")).toBeVisible();
    expect(await loadImages(page)).toEqual([]);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
    expect(errors).toEqual([]);
    await expect(page.locator("head title")).not.toBeEmpty();
    expect(await page.locator('meta[name="description"]').count()).toBe(1);

    // Optional full-page, pixel-level comparison against an original static-site
    // server. No screenshots or generated artifacts are checked into the repo.
    if (process.env.BASELINE_URL) {
      const originalContext = await browser.newContext({
        viewport: testInfo.project.use.viewport,
        reducedMotion: "reduce",
        isMobile: testInfo.project.use.isMobile,
        hasTouch: testInfo.project.use.hasTouch,
      });
      const original = await originalContext.newPage();
      await original.goto(`${process.env.BASELINE_URL}${route}`);
      await original.waitForLoadState("load");
      expect(await loadImages(original)).toEqual([]);
      await original.waitForLoadState("networkidle");
      const before = PNG.sync.read(
        await original.screenshot({ fullPage: true, animations: "disabled" }),
      );
      await originalContext.close();
      // Compare fresh documents sequentially, avoiding background-tab changes
      // and concurrent screencasts affecting the screenshot compositor.
      await page.reload();
      await ready(page);
      expect(await loadImages(page)).toEqual([]);
      await page.waitForLoadState("networkidle");
      const after = PNG.sync.read(
        await page.screenshot({ fullPage: true, animations: "disabled" }),
      );
      expect({ width: after.width, height: after.height }).toEqual({
        width: before.width,
        height: before.height,
      });
      const diff = new PNG({ width: before.width, height: before.height });
      const changedPixels = pixelmatch(
        before.data,
        after.data,
        diff.data,
        before.width,
        before.height,
        { threshold: 0.1 },
      );
      const ratio = changedPixels / (before.width * before.height);
      if (ratio > 0.001) {
        await testInfo.attach("visual-difference", {
          body: PNG.sync.write(diff),
          contentType: "image/png",
        });
      }
      expect(ratio).toBeLessThanOrEqual(0.001);
    }
  });
}

test("blog checklist marks use a centered icon treatment", async ({ page }) => {
  await page.goto("/blog/planning-video-launch-week-checklist/");
  await ready(page);
  const marker = await page
    .locator(".article-body ul.checklist li")
    .first()
    .evaluate((item) => {
      const style = window.getComputedStyle(item, "::before");
      return {
        width: style.width,
        height: style.height,
        backgroundImage: style.backgroundImage,
      };
    });
  expect(marker.width).toBe(marker.height);
  expect(marker.backgroundImage).toContain("data:image/svg+xml");
});

test("desktop blog table of contents stays sticky while reading", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop");
  await page.goto("/blog/planning-video-launch-week-checklist/");
  await ready(page);
  const tableOfContents = page.locator('nav[aria-label="Table of contents"]');
  await expect(tableOfContents).toBeVisible();
  await page.evaluate(() =>
    window.scrollTo({ top: 1200, behavior: "instant" }),
  );
  await page.waitForTimeout(50);
  const [tocBounds, buttonBounds] = await Promise.all([
    tableOfContents.boundingBox(),
    page
      .locator('aside[aria-label="Article sidebar"] .btn-primary')
      .boundingBox(),
  ]);
  expect(tocBounds.y).toBeGreaterThanOrEqual(90);
  expect(tocBounds.y).toBeLessThan(125);
  expect(buttonBounds.y).toBeGreaterThanOrEqual(
    tocBounds.y + tocBounds.height + 12,
  );
});

test("mobile navigation opens, closes and works after navigating", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "mobile");
  await page.goto("/");
  await ready(page);
  await page.locator("#menu-toggle").click();
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await page.locator('#mobile-menu a[href="/about/"]').click();
  await ready(page);
  await expect(page).toHaveURL(/\/about\/$/);
  await page.locator("#menu-toggle").click();
  await expect(page.locator("#mobile-menu")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mobile-menu")).toBeHidden();
});

test("header scroll state stays stable around its threshold", async ({
  page,
}) => {
  await page.goto("/");
  await ready(page);
  const header = page.locator(".site-header");
  const nav = page.locator(".nav-inner");
  const scrollTo = async (top) => {
    await page.evaluate(
      (scrollTop) => window.scrollTo({ top: scrollTop, behavior: "instant" }),
      top,
    );
    await page.evaluate(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve)),
        ),
    );
  };

  await scrollTo(30);
  await expect(header).not.toHaveClass(/is-compact/);
  await scrollTo(50);
  await expect(header).toHaveClass(/is-compact/);
  await expect(nav).toHaveCSS("height", "76px");
  await scrollTo(30);
  await expect(header).toHaveClass(/is-compact/);
  await scrollTo(0);
  await expect(header).not.toHaveClass(/is-compact/);
});

test("home navigation updates the route without a hash or full reload", async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop");
  await page.goto("/about/");
  await ready(page);
  const documentStart = await page.evaluate(() => performance.timeOrigin);

  await page.getByRole("link", { name: "Home", exact: true }).click();

  await expect(page).toHaveURL(/\/$/);
  expect(new URL(page.url()).hash).toBe("");
  expect(await page.evaluate(() => performance.timeOrigin)).toBe(documentStart);
});

test("home service tabs and FAQ still respond", async ({ page }) => {
  await page.goto("/");
  await ready(page);
  await page.locator("#service-tab-instagram").click();
  await expect(page.locator("#service-picker-title")).toContainText(
    "Instagram",
  );
  await expect(page.locator("#service-tab-instagram")).toHaveAttribute(
    "aria-selected",
    "true",
  );
  const question = page.locator(".faq-trigger").nth(1);
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "true");
  await expect(page.locator("#faq-a2")).toHaveAttribute("aria-hidden", "false");
  await question.click();
  await expect(question).toHaveAttribute("aria-expanded", "false");
});

test("platform search, empty state, and detail links work", async ({
  page,
}) => {
  await page.goto("/services/");
  await ready(page);
  await page.locator("#platform-search").fill("instagram");
  await expect(page.locator("[data-platform-card]:visible")).toHaveCount(1);
  await page.locator("#platform-search").fill("no-such-platform");
  await expect(page.locator("#platform-empty-state")).toBeVisible();
  await page.locator("#clear-platform-search").click();
  await expect(page.locator("[data-platform-card]:visible")).toHaveCount(11);
  await page.locator("#platform-search").fill("instagram");
  await page.locator("[data-platform-card]:visible a").click();
  await ready(page);
  await expect(page.locator("#platform-detail-title")).toHaveText(
    "Instagram services",
  );
  await expect(page.locator(".platform-service-card")).toHaveCount(3);
  await expect(page).toHaveTitle("Instagram Services | Growoxa");
});

test("catalog hero CTA starts smooth scrolling on its first click", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/services/catalog/", { waitUntil: "domcontentloaded" });
  const catalogSection = page.locator("#service-catalog");
  await page.getByRole("link", { name: /Browse the catalog/ }).click();
  await page.waitForTimeout(100);
  const firstClickPosition = await page.evaluate(() => ({
    scrollY: window.scrollY,
    sectionTop: document
      .querySelector("#service-catalog")
      .getBoundingClientRect().top,
  }));
  expect(firstClickPosition.scrollY).toBeGreaterThan(0);
  expect(firstClickPosition.sectionTop).toBeLessThan(650);
  await expect(catalogSection).toBeInViewport();
});

test("service catalog filters, details, and platform shortcuts work", async ({
  page,
}) => {
  await page.goto("/services/catalog/?platform=instagram");
  await ready(page);
  await expect(page.locator("#catalog-result-count")).toHaveText(
    "Showing 3 of 3 example services",
  );
  await expect(
    page.locator(".catalog-service-table .catalog-service-row"),
  ).toHaveCount(3);

  await page.locator("#catalog-search").fill("reels");
  await expect(page.locator("#catalog-result-count")).toHaveText(
    "Showing 1 of 1 example service",
  );
  await page.locator("#catalog-search").fill("no-such-service");
  await expect(page.locator(".catalog-empty-state")).toBeVisible();
  await page.locator(".catalog-results-summary .catalog-reset-button").click();
  await expect(page.locator("#catalog-result-count")).toHaveText(
    "Showing 12 of 33 example services",
  );

  await page.locator(".catalog-details-toggle:visible").first().click();
  await expect(
    page.locator(".catalog-expanded-details:visible").first(),
  ).toContainText("No order can be placed from this page");

  await page.goto("/services/platform/?platform=instagram");
  await page.locator(".platform-service-link").first().click();
  await expect(page).toHaveURL(/\/services\/catalog\/\?platform=instagram$/);
  await expect(page.locator("#catalog-result-count")).toHaveText(
    "Showing 3 of 3 example services",
  );
});

test("login validation, password visibility, and demo response work", async ({
  page,
}) => {
  await page.goto("/login/");
  await ready(page);
  await page.locator('#login-form button[type="submit"]').click();
  await expect(page.locator("#login-email-error")).toBeVisible();
  await page.locator("#login-email").fill("test@example.com");
  await page.locator("#login-password").fill("test-password");
  await page.locator("[data-password-toggle]").click();
  await expect(page.locator("#login-password")).toHaveAttribute("type", "text");
  await page.locator('#login-form button[type="submit"]').click();
  await expect(page.locator("#login-status")).toBeVisible();
  await expect(page.locator("#login-status")).toContainText(
    /demo|not connected/i,
  );
});

test("legacy index.html addresses redirect to Next.js routes", async ({
  page,
}) => {
  await page.goto("/about/index.html");
  await ready(page);
  await expect(page).toHaveURL(/\/about\/$/);
  await page.goto("/index.html");
  await ready(page);
  await expect(page).toHaveURL(/\/$/);
});

test("platform details are server-rendered without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto(
    "http://127.0.0.1:3000/services/platform/?platform=instagram",
  );
  await expect(page.locator("#platform-detail-title")).toHaveText(
    "Instagram services",
  );
  await expect(page.locator(".platform-service-card")).toHaveCount(3);
  await context.close();
});

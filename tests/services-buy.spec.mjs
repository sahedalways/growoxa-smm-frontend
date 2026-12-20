import { test, expect } from "@playwright/test";

import {
  MOCK_SERVICES,
  setupDashboardMocks,
} from "./helpers/dashboard-mocks.mjs";

async function buyRow(page, id) {
  const row = page.locator(".no-table-row").filter({
    has: page.locator(".no-service-id", { hasText: new RegExp(`^${id}$`) }),
  });
  await expect(row).toBeVisible();
  await row.locator("a.no-catalog-buy").click();
  await expect(page).toHaveURL(
    new RegExp(`/dashboard/new-order/\\?service=${id}$`),
  );
}

async function expectPreselected(page, { id, type, rateText, minText, maxText }) {
  await expect(page.locator('[data-platform-filter="instagram"]')).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator("#order-category")).toContainText(type);
  await expect(page.locator("#order-service")).toContainText(String(id));
  if (rateText) {
    await expect(page.locator("#order-service")).toContainText(rateText);
    // Service Details shows the same rate without the "per 1000" suffix.
    await expect(page.locator(".no-selected-metrics")).toContainText(
      rateText.replace(" per 1000", ""),
    );
  }
  if (minText) {
    await expect(page.locator("#order-quantity-meta")).toContainText(`Min: ${minText}`);
    await expect(page.locator(".no-selected-metrics")).toContainText(minText);
  }
  if (maxText) {
    await expect(page.locator("#order-quantity-meta")).toContainText(`Max: ${maxText}`);
    await expect(page.locator(".no-selected-metrics")).toContainText(maxText);
  }
  // Preselection is finished, so the Link field is ready for the user.
  await expect(page.locator("#order-link")).toBeFocused();
}

test("table Buy is a real link that preselects the service and focuses Link", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  await setupDashboardMocks(page);
  await page.goto("/dashboard/services/");

  await buyRow(page, 3101);
  await expectPreselected(page, {
    id: 3101,
    type: "Followers",
    rateText: "$0.9 per 1000",
    minText: "50",
    maxText: "50,000",
  });
  await expect(page.locator("#order-link")).toHaveAttribute(
    "placeholder",
    "https://www.instagram.com/username/",
  );
  // Clicking Buy from the table must not open the old inline order dialog.
  await expect(page.getByRole("dialog")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("Buy this service in the View modal closes it and lands on the preselected form", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  await setupDashboardMocks(page);
  await page.goto("/dashboard/services/");

  const row = page.locator(".no-table-row").filter({
    has: page.locator(".no-service-id", { hasText: /^3101$/ }),
  });
  await row.locator("button.no-catalog-view").click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toContainText("Service details");
  await expect(dialog).toContainText("Rate / 1,000");

  await Promise.all([
    page.waitForURL(/\/dashboard\/new-order\/\?service=3101$/),
    dialog.getByRole("link", { name: "Buy this service" }).click(),
  ]);

  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expectPreselected(page, { id: 3101, type: "Followers" });
  expect(errors).toEqual([]);
});

test("order placed from the Buy landing uses New Order validation and posts once", async ({ page }) => {
  const state = await setupDashboardMocks(page);
  await page.goto("/dashboard/services/");
  await buyRow(page, 3101);
  await expectPreselected(page, { id: 3101, type: "Followers" });

  // Below-minimum quantity is rejected by the New Order page before any POST.
  await page.locator("#order-link").fill("https://www.instagram.com/p/ABC123/");
  await page.locator("#order-quantity").fill("10");
  await page.locator(".no-submit-btn").click();
  await expect(
    page.getByRole("alert").filter({ hasText: "Quantity must be between" }),
  ).toBeVisible();
  expect(state.orderPosts).toHaveLength(0);

  await page.locator("#order-quantity").fill("2000");
  await expect(page.locator("#order-charge")).toHaveValue("$1.80");
  await page.locator(".no-submit-btn").click();

  await expect(page.getByRole("dialog")).toContainText("#88412");
  expect(state.orderPosts).toHaveLength(1);
  expect(state.orderPosts[0]).toMatchObject({
    service_id: 3101,
    link: "https://www.instagram.com/p/ABC123/",
    quantity: 2000,
  });
});

test("unknown service id shows an inline notice and falls back cleanly", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  await setupDashboardMocks(page);
  await page.goto("/dashboard/new-order/?service=999999");

  await expect(page.locator(".no-deeplink-notice")).toContainText(
    "That service is no longer available. Pick another service below.",
  );
  await expect(page.locator("#order-category")).toContainText("Followers");
  await expect(page.locator("#order-service")).toContainText("3101");
  await expect(page.locator(".no-submit-btn")).toBeEnabled();
  expect(errors).toEqual([]);
});

test("garbage service id is ignored without a notice", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  await setupDashboardMocks(page);
  await page.goto("/dashboard/new-order/?service=abc");

  await expect(page.locator(".no-deeplink-notice")).toHaveCount(0);
  await expect(page.locator("#order-category")).toContainText("Followers");
  await expect(page.locator("#order-service")).toContainText("3101");
  await expect(page.locator(".no-submit-btn")).toBeEnabled();
  expect(errors).toEqual([]);
});

test("Custom Comments and Drip Feed services bought from the list show their extra fields", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  await setupDashboardMocks(page);
  await page.goto("/dashboard/services/");

  await buyRow(page, 3401);
  await expectPreselected(page, { id: 3401, type: "Comments" });
  await expect(page.locator("#order-comments")).toBeVisible();

  await page.goto("/dashboard/services/");
  await buyRow(page, 3701);
  await expectPreselected(page, { id: 3701, type: "Other" });
  await expect(page.locator("#order-runs")).toBeVisible();
  await expect(page.locator("#order-interval")).toBeVisible();
  expect(errors).toEqual([]);
});

test("services table shows four decimals for sub-cent rates and labels per 1,000", async ({ page }) => {
  await setupDashboardMocks(page, {
    services: [
      ...MOCK_SERVICES,
      {
        id: 3801,
        name: "Instagram Views Tiny Rate",
        category: "Instagram Views",
        category_slug: "instagram-views",
        type: "Default",
        rate: "0.0035",
        min: 100,
        max: 100000,
      },
    ],
  });
  await page.goto("/dashboard/services/");

  const row = page.locator(".no-table-row").filter({
    has: page.locator(".no-service-id", { hasText: /^3801$/ }),
  });
  await expect(row).toContainText("$0.0035");
  await expect(page.locator("th.no-table-rate")).toContainText("Rate / 1,000");
});

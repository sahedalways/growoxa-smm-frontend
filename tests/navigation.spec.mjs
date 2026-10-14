import { test, expect } from "@playwright/test";

async function ready(page, path) {
  await expect(page.locator("html")).toHaveAttribute("data-site-ready", "true");
  await expect(page.locator("html")).toHaveAttribute("data-site-path", path);
}

// Exercise the converted links with real clicks, not page.goto, to catch
// interactions that only break when Next reuses the existing document.
test("internal links preserve the document and initialize each destination", async ({ page }) => {
  test.setTimeout(90000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await ready(page, "/");
  const documentStart = await page.evaluate(() => performance.timeOrigin);

  for (const path of ["/services/", "/blog/", "/contact/", "/register/", "/login/", "/privacy-policy/", "/refund-policy/", "/terms-of-service/", "/api/", "/about/", "/"]) {
    // Includes footer and CTA links, so this runs on mobile as well as desktop.
    await page.locator(`a[href="${path}"]:visible`).first().click();
    await expect(page).toHaveURL(new RegExp(`${path}$`));
    await ready(page, path);
    expect(await page.evaluate(() => performance.timeOrigin)).toBe(documentStart);
    await expect(page.locator("h1:visible").first()).toBeVisible();

    if (path === "/services/") {
      await page.locator("#platform-search").fill("instagram");
      await expect(page.locator("[data-platform-card]:visible")).toHaveCount(1);
    }
    if (path === "/blog/") {
      await page.locator("#article-search").fill("not-an-article");
      await expect(page.locator("#articles-empty")).toBeVisible();
    }
    if (path === "/contact/") {
      await page.locator('#contact-form button[type="submit"]').click();
      await expect(page.locator("#contact-subject-error")).toBeVisible();
    }
  }
  expect(errors).toEqual([]);
});

import { test, expect } from "@playwright/test";

async function open(page, route) {
  await page.goto(route);
  await page.locator('html[data-site-ready="true"]').waitFor();
}

test("contact validation, topic selection and demo submission", async ({
  page,
}) => {
  await open(page, "/contact/");
  await expect(page.locator("#contact-subject")).toHaveValue("");
  await page.locator('#contact-form button[type="submit"]').click();
  await expect(page.locator("#contact-subject-error")).toBeVisible();
  await page.locator("#contact-name").fill("Test Person");
  await page.locator("#contact-email").fill("test@example.com");
  await page.locator("#contact-subject").selectOption("service");
  await page
    .locator("#contact-message")
    .fill("A test question about your services.");
  await page.locator('#contact-form button[type="submit"]').click();
  await expect(page.locator("#contact-success-copy")).toBeVisible();
  await expect(page.locator("#contact-success-copy")).toContainText(
    "did not send",
  );
  await page.locator("#contact-success [data-contact-retry]").click();
  await expect(page.locator("#contact-form")).toBeVisible();
});

test("registration validates matching passwords and preserves the demo response", async ({
  page,
}) => {
  await open(page, "/register/");
  await page.locator("#register-name").fill("Test Person");
  await page.locator("#register-email").fill("test@example.com");
  await page.locator("#register-password").fill("Test-password-123");
  await page.locator("#register-confirm-password").fill("different-password");
  await page.locator("#register-terms").check();
  await page.locator('#register-form button[type="submit"]').click();
  await expect(page.locator("#register-confirm-password-error")).toBeVisible();
  await page.locator("#register-confirm-password").fill("Test-password-123");
  await page.locator('#register-form button[type="submit"]').click();
  await expect(page.locator("#register-status")).toContainText(
    "no account was created",
  );
});

test("password reset keeps its honest demo response", async ({ page }) => {
  await open(page, "/forgot-password/");
  await page.locator("#reset-email").fill("test@example.com");
  await page.locator('#reset-form button[type="submit"]').click();
  await expect(page.locator("#reset-status")).toContainText(
    "no reset email was sent",
  );
});

test("blog category filters, search and empty state", async ({ page }) => {
  await open(page, "/blog/");
  await page.locator('[data-filter-chip="For resellers"]').click();
  await expect(page.locator("#article-grid .blog-card:visible")).toHaveCount(2);
  await page.locator('[data-filter-chip="All"]').click();
  await page.locator("#article-search").fill("metrics");
  await expect(page.locator("#article-grid .blog-card:visible")).toHaveCount(1);
  await page.locator("#article-search").fill("not-an-article");
  await expect(page.locator("#articles-empty")).toBeVisible();
});

test("API reference service-type dropdown remains usable", async ({ page }) => {
  await open(page, "/api/");
  const types = page.locator("#api-docs select");
  await types.selectOption({ label: "Custom Comments" });
  await expect(types).toHaveValue("Custom Comments");
});

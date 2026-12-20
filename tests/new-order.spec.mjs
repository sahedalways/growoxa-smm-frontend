import { test, expect } from "@playwright/test";

const MOCK_CATEGORIES = [
  {
    id: "1",
    attributes: {
      name: "YouTube Views | No Refill",
      slug: "youtube-views-no-refill",
    },
  },
  {
    id: "2",
    attributes: {
      name: "YouTube Subscribers | Guaranteed",
      slug: "youtube-subscribers",
    },
  },
  {
    id: "3",
    attributes: {
      name: "Instagram Followers | Refill",
      slug: "instagram-followers",
    },
  },
  {
    id: "4",
    attributes: {
      name: "Instagram Reels Views",
      slug: "instagram-reels-views",
    },
  },
  {
    id: "5",
    attributes: {
      name: "TikTok Video Views",
      slug: "tiktok-video-views",
    },
  },
];

const MOCK_SERVICES = [
  {
    id: 2559,
    name: "YouTube Views [ Instant ] [ 20K/Day ] No Refill",
    category: "YouTube Views | No Refill",
    category_slug: "youtube-views-no-refill",
    type: "Default",
    rate: "0.35",
    min: 100,
    max: 1000000,
    refill: false,
    cancel: false,
    average_time: "4 minutes",
    description:
      "Link: https://www.youtube.com/video_link\nStart: Instant\nSpeed: 20K/Day\nDrop Ratio: 90-100%\nQuality: Bot Quality\nRefill: No Refill\n* No guaranteed services\n* Enable embedding on your video.\n* Ensure that no country is restricted\n* Any kind of issue, no support is available",
  },
  {
    id: 2604,
    name: "YouTube Views [ High Retention ] [ 30 Days Refill ]",
    category: "YouTube Views | No Refill",
    category_slug: "youtube-views-no-refill",
    type: "Default",
    rate: "1.20",
    min: 500,
    max: 500000,
    refill: true,
    cancel: true,
    average_time: "18 minutes",
  },
  {
    id: 3101,
    name: "Instagram Followers | High Quality | 30 Days Refill",
    category: "Instagram Followers | Refill",
    category_slug: "instagram-followers",
    type: "Default",
    rate: "0.90",
    min: 50,
    max: 50000,
    refill: true,
    cancel: true,
    average_time: "12 minutes",
  },
  {
    id: 3205,
    name: "Instagram Reels Views [ Instant ] [ 50K/Day ]",
    category: "Instagram Reels Views",
    category_slug: "instagram-reels-views",
    type: "Default",
    rate: "0.18",
    min: 100,
    max: 2000000,
    refill: false,
    cancel: false,
    average_time: "3 minutes",
  },
];

async function setupDashboardMocks(page) {
  await page.context().addCookies([
    {
      name: "pg_auth",
      value: "test-session-token",
      domain: "127.0.0.1",
      path: "/",
    },
    {
      name: "pg_auth",
      value: "test-session-token",
      domain: "localhost",
      path: "/",
    },
  ]);

  await page.route("**/api/settings**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        data: {
          site_name: "Growoxa",
          telegram_url: "https://t.me/growoxa_updates",
        },
      }),
    });
  });

  await page.route("**/api/auth/me/**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        data: {
          id: 7,
          username: "reseller_pro",
          balance: "24.50",
          currency: "USD",
          tier: "Pro",
        },
      }),
    });
  });

  await page.route("**/api/wallet/**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        data: {
          balance: "24.50",
          currency: "USD",
        },
      }),
    });
  });

  await page.route("**/api/categories/**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ data: MOCK_CATEGORIES }),
    });
  });

  await page.route("**/api/services/**", async (route) => {
    const url = new URL(route.request().url());
    const id = url.searchParams.get("id");
    const cat = url.searchParams.get("category");
    const search = (url.searchParams.get("search") || "").toLowerCase();
    const perPage = url.searchParams.get("per_page");

    if (perPage === "1" && !cat && !search && !id) {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: [MOCK_SERVICES[0]],
          meta: { total: 2331, current_page: 1, last_page: 2331 },
        }),
      });
      return;
    }

    let rows = MOCK_SERVICES;
    if (id) {
      rows = MOCK_SERVICES.filter((s) => String(s.id) === String(id));
    } else if (search) {
      rows = MOCK_SERVICES.filter(
        (s) =>
          String(s.id).includes(search) ||
          s.name.toLowerCase().includes(search) ||
          s.category.toLowerCase().includes(search),
      );
    } else if (cat) {
      rows = MOCK_SERVICES.filter((s) => s.category_slug === cat);
    }

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        data: rows,
        meta: { total: rows.length, current_page: 1, last_page: 1 },
      }),
    });
  });

  await page.route("**/api/quote/**", async (route) => {
    const body = JSON.parse(route.request().postData() || "{}");
    const svc =
      MOCK_SERVICES.find((s) => Number(s.id) === Number(body.service_id)) ||
      MOCK_SERVICES[0];
    const qty = Number(body.quantity) || 0;
    const charge = ((Number(svc.rate) * qty) / 1000).toFixed(2);
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({
        data: {
          service_id: svc.id,
          rate: svc.rate,
          quantity: qty,
          charge,
          currency: "USD",
        },
      }),
    });
  });

  await page.route("**/api/orders/**", async (route) => {
    if (route.request().method() === "POST") {
      const body = JSON.parse(route.request().postData() || "{}");
      const svc =
        MOCK_SERVICES.find((s) => Number(s.id) === Number(body.service_id)) ||
        MOCK_SERVICES[0];
      const charge = ((Number(svc.rate) * Number(body.quantity)) / 1000).toFixed(
        2,
      );
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({
          data: {
            id: 88412,
            service_id: svc.id,
            service: svc.name,
            quantity: body.quantity,
            link: body.link,
            charge,
            currency: "USD",
            status: "pending",
          },
        }),
      });
      return;
    }
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ data: [], meta: { total: 0 } }),
    });
  });
}

test("new order page renders summary cards, platform filters, service details, and places an order", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));

  await setupDashboardMocks(page);
  await page.goto("/dashboard/new-order/");

  /* 1. Top 4 quick cards + generated PNG icons */
  await expect(page.locator(".no-top-stats")).toContainText("My Balance");
  await expect(page.locator(".no-top-stats")).toContainText("$24.50");
  await expect(page.locator(".no-top-stats")).toContainText("Total Services");
  await expect(page.locator(".no-top-stats")).toContainText("2,331");
  await expect(page.locator(".no-top-stats")).toContainText("Join Telegram");
  await expect(page.locator(".no-top-stats")).toContainText("Earn Rewards");
  await expect(page.locator(".no-stat-icon-img")).toHaveCount(4);
  const loadedIcons = await page
    .locator(".no-stat-icon-img")
    .evaluateAll((imgs) => imgs.every((img) => img.complete && img.naturalWidth > 0));
  expect(loadedIcons).toBe(true);

  /* Giveaway modal opens and closes cleanly */
  await page.getByRole("button", { name: /Giveaway.*Earn Rewards/i }).click();
  await expect(page.getByRole("dialog")).toContainText("Giveaways & Rewards");
  await page.getByRole("button", { name: "Close", exact: true }).click();

  /* 2. Platform filter bar starts collapsed (12). Expand to see all 23. */
  await expect(page.locator(".no-platform-btn")).toHaveCount(12);
  await page.getByRole("button", { name: /Show more platforms/i }).click();
  await expect(page.locator(".no-platform-btn")).toHaveCount(23);
  await expect(page.locator('[data-platform-filter="dribbble"]')).toBeVisible();
  await expect(page.locator('[data-platform-filter="all"]')).toHaveCount(0);
  await page.getByRole("button", { name: /Show fewer platforms/i }).click();
  await expect(page.locator(".no-platform-btn")).toHaveCount(12);
  await page.getByRole("button", { name: /Show more platforms/i }).click();
  await expect(page.locator(".no-platform-btn")).toHaveCount(23);

  /* Filtering by Instagram updates Category & Service + Service Details */
  await page.locator('[data-platform-filter="instagram"]').click();
  await expect(page.locator("#order-category")).toContainText(
    "Instagram Followers | Refill",
  );
  await expect(page.locator("#order-service")).toContainText("3101");
  await expect(page.locator("#order-average-time")).toHaveValue("12 minutes");

  /* Filtering back to YouTube loads YouTube service #2559 and structured description */
  await page.locator('[data-platform-filter="youtube"]').click();
  await expect(page.locator("#order-category")).toContainText(
    "YouTube Views | No Refill",
  );
  await expect(page.locator("#order-service")).toContainText("2559");
  await expect(page.locator("#order-service")).toContainText("$0.35 per 1000");
  await expect(page.locator("#order-average-time")).toHaveValue("4 minutes");
  await expect(page.locator(".no-description-box")).toContainText("20K/Day");
  await expect(page.locator(".no-description-box")).toContainText(
    "Enable embedding on your video.",
  );
  await expect(page.locator(".no-checklist-box")).toContainText(
    "Use a public, valid link",
  );

  /* 3. Quick search finds Reels service across categories */
  await page.locator("#order-service-search").fill("3205");
  await expect(page.locator(".no-search-results")).toContainText(
    "Instagram Reels Views",
  );
  await page
    .locator(".no-search-results button")
    .filter({ hasText: "3205" })
    .click();
  await expect(page.locator("#order-service")).toContainText("3205");

  /* Switch back to YouTube #2559 to place an order */
  await page.locator('[data-platform-filter="youtube"]').click();
  await expect(page.locator("#order-service")).toContainText("2559");

  /* 4. Live Charge quote & order submission */
  await expect(page.locator("#order-charge")).toHaveValue("$0.00");
  await page
    .locator("#order-link")
    .fill("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  await page.locator("#order-quantity").fill("2000");
  await expect(page.locator("#order-charge")).toHaveValue("$0.70");

  /* Check no horizontal overflow before submitting */
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBe(true);

  await page.locator(".no-submit-btn").click();
  await expect(page.getByRole("dialog")).toContainText("#88412");
  await expect(page.getByRole("dialog")).toContainText("$0.70");

  expect(errors).toEqual([]);
});

test("platform filters categories, empty category disables submit, and quote enables submit", async ({
  page,
}) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));

  await setupDashboardMocks(page);
  // Quote endpoint fails (HTTP 500) — local estimate should be used and submit must still work.
  await page.route("**/api/quote/**", async (route) => {
    await route.fulfill({
      status: 500,
      contentType: "application/json",
      body: JSON.stringify({ message: "Quote service unavailable." }),
    });
  });

  await page.goto("/dashboard/new-order/");
  await page.getByRole("button", { name: /Show more platforms/i }).click();

  // Pick YouTube; category list shows YouTube categories only.
  await page.locator('[data-platform-filter="youtube"]').click();
  await page.locator("#order-category").click();
  const catOptions = page.locator('[role="option"].no-dropdown-option');
  await expect(catOptions).toHaveCount(2);
  await expect(page.locator(".no-dropdown-menu")).toContainText("YouTube Views | No Refill");
  await expect(page.locator(".no-dropdown-menu")).toContainText("YouTube Subscribers | Guaranteed");
  await expect(page.locator(".no-dropdown-menu")).not.toContainText("Instagram");

  // Select category with no services => shows message and disables submit.
  await page.getByRole("option", { name: /YouTube Subscribers \| Guaranteed/i }).click();
  await expect(page.locator("#order-category")).toContainText("YouTube Subscribers | Guaranteed");
  await expect(page.locator("#order-service")).toContainText("No services in this category");
  await expect(page.locator(".no-submit-btn")).toBeDisabled();

  // Go back to category with services: service 2559, $0.35 per 1000.
  await page.locator("#order-category").click();
  await page.getByRole("option", { name: /YouTube Views \| No Refill/i }).click();
  await expect(page.locator("#order-service")).toContainText("2559");
  await expect(page.locator("#order-service")).toContainText("$0.35 per 1000");

  // Quote fails (500); local estimate (0.35*2000/1000) shows $0.70 and submit still works.
  await page.locator("#order-link").fill("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
  await page.locator("#order-quantity").fill("2000");
  await expect(page.locator("#order-charge")).toHaveValue("$0.70");
  await expect(page.locator(".no-submit-btn")).toBeEnabled();
  await page.locator(".no-submit-btn").click();
  await expect(page.getByRole("dialog")).toContainText("#88412");

  expect(errors).toEqual([]);
});

import { test, expect } from "@playwright/test";

const MOCK_CATEGORIES = [
  { id: "1", attributes: { name: "Instagram Followers | Refill", slug: "instagram-followers-refill" } },
  { id: "2", attributes: { name: "Instagram Followers | No Refill", slug: "instagram-followers-no-refill" } },
  { id: "3", attributes: { name: "Instagram Likes", slug: "instagram-likes" } },
  { id: "4", attributes: { name: "Instagram Views", slug: "instagram-views" } },
  { id: "5", attributes: { name: "Instagram Comments", slug: "instagram-comments" } },
  { id: "6", attributes: { name: "Instagram Poll", slug: "instagram-poll" } },
  { id: "7", attributes: { name: "Instagram Mentions", slug: "instagram-mentions" } },
  { id: "8", attributes: { name: "Instagram DripFeed", slug: "instagram-dripfeed" } },
];

const MOCK_SERVICES = [
  { id: 3101, name: "Instagram Followers | High Quality | 30 Days Refill", category: "Instagram Followers | Refill", category_slug: "instagram-followers-refill", type: "Default", rate: "0.90", min: 50, max: 50000, refill: true, cancel: true, average_time: "12 minutes" },
  { id: 3102, name: "Instagram Followers | Cheap | No Refill", category: "Instagram Followers | No Refill", category_slug: "instagram-followers-no-refill", type: "Default", rate: "0.35", min: 100, max: 100000, refill: false, cancel: false, average_time: "8 minutes" },
  { id: 3201, name: "Instagram Likes | Instant", category: "Instagram Likes", category_slug: "instagram-likes", type: "Default", rate: "0.20", min: 10, max: 20000, refill: false, cancel: false, average_time: "3 minutes" },
  { id: 3301, name: "Instagram Views | Fast", category: "Instagram Views", category_slug: "instagram-views", type: "Default", rate: "0.05", min: 100, max: 1000000, refill: false, cancel: false, average_time: "1 minute" },
  { id: 3401, name: "Instagram Custom Comments", category: "Instagram Comments", category_slug: "instagram-comments", type: "Custom Comments", rate: "2.00", min: 10, max: 5000, refill: false, cancel: false, average_time: "20 minutes" },
  { id: 3501, name: "Instagram Poll Votes", category: "Instagram Poll", category_slug: "instagram-poll", type: "Poll", rate: "1.50", min: 10, max: 10000, refill: false, cancel: false, average_time: "15 minutes" },
  { id: 3601, name: "Instagram Mentions", category: "Instagram Mentions", category_slug: "instagram-mentions", type: "Mentions", rate: "1.20", min: 10, max: 10000, refill: false, cancel: false, average_time: "30 minutes" },
  { id: 3701, name: "Instagram Followers DripFeed", category: "Instagram DripFeed", category_slug: "instagram-dripfeed", type: "Drip Feed", rate: "1.00", min: 100, max: 100000, refill: false, cancel: false, average_time: "1 hour" },
];

async function setupDashboardMocks(page, options = {}) {
  const {
    balance = "24.50",
    quoteStatus = 200,
    quoteChargeOverride = null,
    orderStatus = 201,
    orderBodyOverride = null,
    services = MOCK_SERVICES,
    categories = MOCK_CATEGORIES,
    categoryStatus = 200,
    platformDelayMs = 0,
    pagedServices = null,
    totalServices = 2331,
  } = options;

  const state = {
    orderPosts: [],
    walletGets: 0,
    quoteCalls: [],
    serviceCalls: [],
    quoteStatus,
    orderStatus,
    orderBodyOverride,
  };

  await page.context().addCookies([
    { name: "pg_auth", value: "test-session-token", domain: "127.0.0.1", path: "/" },
    { name: "pg_auth", value: "test-session-token", domain: "localhost", path: "/" },
  ]);

  await page.route("**/api/settings**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ data: { site_name: "Growoxa", telegram_url: "https://t.me/growoxa_updates" } }),
    });
  });

  await page.route("**/api/auth/me/**", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ data: { id: 7, username: "reseller_pro", balance, currency: "USD", tier: "Pro" } }),
    });
  });

  await page.route("**/api/wallet/**", async (route) => {
    state.walletGets += 1;
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ data: { balance, currency: "USD" } }),
    });
  });

  await page.route("**/api/categories/**", async (route) => {
    await route.fulfill({
      status: categoryStatus,
      contentType: "application/json",
      body: JSON.stringify({ data: categories }),
    });
  });

  await page.route("**/api/service-platforms**", async (route) => {
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ data: [] }) });
  });

  await page.route("**/api/services/**", async (route) => {
    const url = new URL(route.request().url());
    const id = url.searchParams.get("id");
    const cat = url.searchParams.get("category");
    const platform = (url.searchParams.get("platform") || "").toLowerCase();
    const search = (url.searchParams.get("search") || "").toLowerCase();
    const perPage = url.searchParams.get("per_page");
    const pageNo = Number(url.searchParams.get("page") || 1);

    state.serviceCalls.push(url.toString());

    if (perPage === "1" && !cat && !search && !id && !platform) {
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({
          data: [services[0]],
          meta: { total: totalServices, current_page: 1, last_page: Math.ceil(totalServices / 100) },
        }),
      });
      return;
    }

    if (pagedServices && platform && pagedServices[platform]) {
      if (platformDelayMs) await new Promise((resolve) => setTimeout(resolve, platformDelayMs));
      const pages = pagedServices[platform];
      const rows = pages[pageNo - 1] || [];
      await route.fulfill({
        status: 200,
        contentType: "application/json",
        body: JSON.stringify({ data: rows, meta: { total: pages.flat().length, current_page: pageNo, last_page: pages.length } }),
      });
      return;
    }

    if (platformDelayMs && platform) {
      await new Promise((resolve) => setTimeout(resolve, platformDelayMs));
    }

    let rows = services;
    if (id) rows = services.filter((s) => String(s.id) === String(id));
    else if (search) rows = services.filter((s) => String(s.id).includes(search) || String(s.name || "").toLowerCase().includes(search) || String(s.category || "").toLowerCase().includes(search));
    else if (cat) rows = services.filter((s) => s.category_slug === cat);
    else if (platform) rows = services.filter((s) => String(s.category || "").toLowerCase().includes(platform) || String(s.name || "").toLowerCase().includes(platform));

    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ data: rows, meta: { total: rows.length, current_page: 1, last_page: 1 } }),
    });
  });

  await page.route("**/api/quote/**", async (route) => {
    const body = JSON.parse(route.request().postData() || "{}");
    state.quoteCalls.push(body);
    if (state.quoteStatus !== 200) {
      await route.fulfill({ status: state.quoteStatus, contentType: "application/json", body: JSON.stringify({ message: "Quote service unavailable." }) });
      return;
    }
    const svc = services.find((s) => Number(s.id) === Number(body.service_id)) || services[0];
    const qty = Number(body.quantity) || 0;
    const charge = quoteChargeOverride || ((Number(svc.rate) * qty) / 1000).toFixed(2);
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify({ data: { service_id: svc.id, rate: svc.rate, quantity: qty, charge, currency: "USD" } }),
    });
  });

  await page.route("**/api/orders/**", async (route) => {
    if (route.request().method() === "POST") {
      const body = JSON.parse(route.request().postData() || "{}");
      state.orderPosts.push(body);
      if (state.orderStatus !== 201) {
        const errorBody = state.orderBodyOverride || { message: "Validation failed.", errors: {} };
        await route.fulfill({ status: state.orderStatus, contentType: "application/json", body: JSON.stringify(errorBody) });
        return;
      }
      const svc = services.find((s) => Number(s.id) === Number(body.service_id)) || services[0];
      const charge = ((Number(svc.rate) * Number(body.quantity)) / 1000).toFixed(2);
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({ data: { id: 88412, service_id: svc.id, service: svc.name, quantity: body.quantity, link: body.link, charge, currency: "USD", status: "pending" } }),
      });
      return;
    }
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ data: [], meta: { total: 0 } }) });
  });

  return state;
}

async function expandPlatforms(page) {
  await page.getByRole("button", { name: /Show more platforms/i }).click();
}

async function selectInstagram(page) {
  await expandPlatforms(page);
  await page.locator('[data-platform-filter="instagram"]').click();
}

async function selectType(page, name) {
  await page.keyboard.press("Escape");
  await page.locator("#order-category").click();
  const menu = page.locator('.no-dropdown-menu[aria-labelledby="order-category-label"]');
  await menu.getByRole("option", { name: new RegExp(`^${name}`) }).click();
}

async function pickServiceBySearch(page, id) {
  await page.locator("#order-service-search").fill(String(id));
  await page.locator(".no-search-results button").filter({ hasText: String(id) }).click();
}

async function fillValidOrder(page, { link = "https://www.instagram.com/p/ABC123/", quantity = "2000" } = {}) {
  await page.locator("#order-link").fill(link);
  await page.locator("#order-quantity").fill(quantity);
}

test("page chrome renders 12 collapsed platforms, 23 expanded, and four stat-card icons", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  await setupDashboardMocks(page);
  await page.goto("/dashboard/new-order/");

  await expect(page.locator(".no-top-stats")).toContainText("My Balance");
  await expect(page.locator(".no-top-stats")).toContainText("$24.50");
  await expect(page.locator(".no-top-stats")).toContainText("2,331");
  await expect(page.locator(".no-stat-icon-img")).toHaveCount(4);

  await expect(page.locator(".no-platform-btn")).toHaveCount(12);
  await expandPlatforms(page);
  await expect(page.locator(".no-platform-btn")).toHaveCount(23);
  await expect(page.locator('[data-platform-filter="instagram"]')).toBeVisible();
  expect(errors).toEqual([]);
});

test("type dropdown is above service, groups backend categories by type, and switches without refetching", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  const state = await setupDashboardMocks(page);
  await page.goto("/dashboard/new-order/");
  await selectInstagram(page);

  const categoryBeforeService = await page.evaluate(() => {
    const category = document.getElementById("order-category");
    const service = document.getElementById("order-service");
    return Boolean(category && service && (category.compareDocumentPosition(service) & Node.DOCUMENT_POSITION_FOLLOWING));
  });
  expect(categoryBeforeService).toBe(true);

  await expect(page.locator("#order-category")).toContainText("Followers (2)");
  await expect(page.locator("#order-service")).toContainText("3101");
  await expect(page.locator("#order-service")).toContainText("$0.9 per 1000");

  await page.locator("#order-category").click();
  const typeMenu = page.locator('.no-dropdown-menu[aria-labelledby="order-category-label"]');
  await expect(typeMenu).toContainText("Followers");
  await expect(typeMenu).toContainText("Likes");
  await expect(typeMenu).toContainText("Views");
  await expect(typeMenu).toContainText("Comments");
  await expect(typeMenu).toContainText("Other");
  // Raw backend categories are not shown as type options.
  await expect(typeMenu).not.toContainText("Instagram Followers | Refill");
  await expect(typeMenu).not.toContainText("Instagram Followers | No Refill");

  await page.keyboard.press("Escape");
  await page.locator("#order-service").click();
  const serviceMenu = page.locator('.no-dropdown-menu[aria-labelledby="order-service-label"]');
  await expect(serviceMenu).toContainText("3101");
  await expect(serviceMenu).toContainText("3102");
  // Real backend categories remain visible in service option subtitles.
  await expect(serviceMenu).toContainText("Instagram Followers | Refill");
  await expect(serviceMenu).toContainText("Instagram Followers | No Refill");

  const callsAfterLoad = state.serviceCalls.filter((url) => url.includes("platform=instagram")).length;
  await selectType(page, "Likes");
  await expect(page.locator("#order-category")).toContainText("Likes");
  await expect(page.locator("#order-service")).toContainText("3201");
  await page.locator("#order-service").click();
  await expect(page.locator('.no-dropdown-menu[aria-labelledby="order-service-label"]')).toContainText("3201");
  await expect(page.locator('.no-dropdown-menu[aria-labelledby="order-service-label"]')).not.toContainText("3101");

  await selectType(page, "Comments");
  await expect(page.locator("#order-service")).toContainText("3401");
  await selectType(page, "Followers");
  await expect(page.locator("#order-service")).toContainText("3101");

  expect(state.serviceCalls.filter((url) => url.includes("platform=instagram")).length).toBe(callsAfterLoad);
  expect(errors).toEqual([]);
});

test("platform switching shows loading, clears selection, then selects the first service", async ({ page }) => {
  await setupDashboardMocks(page, { platformDelayMs: 700 });
  await page.goto("/dashboard/new-order/");
  await expandPlatforms(page);
  await page.locator('[data-platform-filter="instagram"]').click();

  await expect(page.locator("#order-category")).toContainText("Loading categories");
  await expect(page.locator("#order-service")).toContainText("Loading services");
  await expect(page.locator(".no-submit-btn")).toBeDisabled();

  await expect(page.locator("#order-category")).toContainText("Followers", { timeout: 10000 });
  await expect(page.locator("#order-service")).toContainText("3101");
  await expect(page.locator(".no-submit-btn")).toBeEnabled();
});

test("empty platform shows empty states and disables submit", async ({ page }) => {
  const state = await setupDashboardMocks(page);
  state.serviceCalls.length = 0;
  await page.route("**/api/services/**", async (route) => {
    const url = new URL(route.request().url());
    const platform = (url.searchParams.get("platform") || "").toLowerCase();
    const perPage = url.searchParams.get("per_page");
    if (platform === "discord") {
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ data: [], meta: { total: 0, current_page: 1, last_page: 1 } }) });
      return;
    }
    if (perPage === "1" && !platform) {
      await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ data: [MOCK_SERVICES[0]], meta: { total: 2331, current_page: 1, last_page: 24 } }) });
      return;
    }
    await route.fallback();
  });

  await page.goto("/dashboard/new-order/");
  await expandPlatforms(page);
  await page.locator('[data-platform-filter="discord"]').click();

  await expect(page.locator("#order-category")).toContainText("No categories available");
  await expect(page.locator("#order-service")).toContainText("No services available");
  await expect(page.locator(".no-submit-btn")).toBeDisabled();
});

test("all service pages are loaded and grouped, not just the first 100", async ({ page }) => {
  const firstPage = Array.from({ length: 100 }, (_, index) => ({
    id: 5000 + index,
    name: `Instagram Followers Paged ${index}`,
    category: "Instagram Followers | Refill",
    category_slug: "instagram-followers-refill",
    type: "Default",
    rate: "0.10",
    min: 10,
    max: 100000,
    refill: false,
    cancel: false,
    average_time: "5 minutes",
  }));
  const lastPage = [
    { id: 5999, name: "Instagram Followers From Last Page", category: "Instagram Followers | Refill", category_slug: "instagram-followers-refill", type: "Default", rate: "0.10", min: 10, max: 100000, refill: false, cancel: false, average_time: "5 minutes" },
  ];
  const state = await setupDashboardMocks(page, { pagedServices: { instagram: [firstPage, lastPage] } });
  await page.goto("/dashboard/new-order/");
  await selectInstagram(page);

  await expect(page.locator("#order-category")).toContainText("Followers (101)");
  await page.locator("#order-service").click();
  await page.locator(".no-dropdown-search input").fill("5999");
  await expect(page.locator('.no-dropdown-menu[aria-labelledby="order-service-label"]')).toContainText("From Last Page");

  expect(state.serviceCalls.filter((url) => url.includes("platform=instagram") && url.includes("page=2"))).toHaveLength(1);
});

test("categories API failure still loads services by platform search fallback", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (err) => errors.push(err.message));
  await setupDashboardMocks(page, { categoryStatus: 500 });
  await page.goto("/dashboard/new-order/");
  await selectInstagram(page);

  await expect(page.locator("#order-category")).toContainText("Followers (2)");
  await expect(page.locator("#order-service")).toContainText("3101");
  expect(errors).toEqual([]);
});

test("quick search pick sets platform, type, and service consistently", async ({ page }) => {
  await setupDashboardMocks(page);
  await page.goto("/dashboard/new-order/");
  await pickServiceBySearch(page, 3201);

  await expect(page.locator('[data-platform-filter="instagram"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#order-category")).toContainText("Likes");
  await expect(page.locator("#order-service")).toContainText("3201");
});

test("?platform and ?service deep links restore platform, type, and service", async ({ page }) => {
  await setupDashboardMocks(page);
  await page.goto("/dashboard/new-order/?platform=instagram");
  await expect(page.locator('[data-platform-filter="instagram"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#order-category")).toContainText("Followers");
  await expect(page.locator("#order-service")).toContainText("3101");

  await page.goto("/dashboard/new-order/?service=3701");
  await expect(page.locator('[data-platform-filter="instagram"]')).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#order-category")).toContainText("Other");
  await expect(page.locator("#order-service")).toContainText("3701");
});

test("happy path places one order with per-1000 charge and refreshes wallet", async ({ page }) => {
  const state = await setupDashboardMocks(page);
  await page.goto("/dashboard/new-order/");
  await selectInstagram(page);
  await fillValidOrder(page);

  await expect(page.locator("#order-charge")).toHaveValue("$1.80");
  await expect(page.locator(".no-submit-btn")).toBeEnabled();
  await page.locator(".no-submit-btn").click();

  await expect(page.getByRole("dialog")).toContainText("#88412");
  await expect(page.getByRole("dialog")).toContainText("$1.80");
  expect(state.orderPosts).toHaveLength(1);
  expect(state.orderPosts[0]).toMatchObject({ service_id: 3101, link: "https://www.instagram.com/p/ABC123/", quantity: 2000 });
  expect(state.walletGets).toBeGreaterThanOrEqual(2);
});

test("server quote overrides local estimate for displayed charge", async ({ page }) => {
  const state = await setupDashboardMocks(page, { quoteChargeOverride: "1.23" });
  await page.goto("/dashboard/new-order/");
  await selectInstagram(page);
  await fillValidOrder(page);

  await expect(page.locator("#order-charge")).toHaveValue("$1.23");
  await page.locator(".no-submit-btn").click();
  // The success modal shows the backend's final order charge, not the quote.
  await expect(page.getByRole("dialog")).toContainText("#88412");
  expect(state.orderPosts).toHaveLength(1);
});

test("double-click submit sends only one POST", async ({ page }) => {
  const state = await setupDashboardMocks(page);
  await page.route("**/api/orders/**", async (route) => {
    if (route.request().method() === "POST") {
      state.orderPosts.push(JSON.parse(route.request().postData() || "{}"));
      await new Promise((resolve) => setTimeout(resolve, 500));
      await route.fulfill({
        status: 201,
        contentType: "application/json",
        body: JSON.stringify({ data: { id: 99991, service_id: 3101, service: "Instagram Followers", quantity: 2000, link: "https://www.instagram.com/p/ABC/", charge: "1.80", currency: "USD", status: "pending" } }),
      });
      return;
    }
    await route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ data: [], meta: { total: 0 } }) });
  });

  await page.goto("/dashboard/new-order/");
  await selectInstagram(page);
  await fillValidOrder(page, { link: "https://www.instagram.com/p/ABC/" });
  await page.locator(".no-submit-btn").evaluate((button) => {
    button.click();
    button.click();
  });

  await expect(page.getByRole("dialog")).toContainText("#99991");
  expect(state.orderPosts).toHaveLength(1);
});

test("quote 500 falls back to per-1000 estimate and order is still placeable", async ({ page }) => {
  const state = await setupDashboardMocks(page, { quoteStatus: 500 });
  await page.goto("/dashboard/new-order/");
  await selectInstagram(page);
  await fillValidOrder(page);

  await expect(page.locator("#order-charge")).toHaveValue("$1.80");
  await expect(page.locator(".no-submit-btn")).toBeEnabled();
  await page.locator(".no-submit-btn").click();
  await expect(page.getByRole("dialog")).toContainText("#88412");
  expect(state.orderPosts).toHaveLength(1);
});

test("custom comments send comments and line-count quantity", async ({ page }) => {
  const state = await setupDashboardMocks(page);
  await page.goto("/dashboard/new-order/");
  await selectInstagram(page);
  await selectType(page, "Comments");
  await expect(page.locator("#order-service")).toContainText("3401");

  const comments = Array.from({ length: 10 }, (_, index) => `Nice post ${index + 1}`).join("\n");
  await page.locator("#order-link").fill("https://www.instagram.com/p/ABC/");
  await page.locator("#order-comments").fill(comments);
  await expect(page.locator("#order-quantity")).toHaveValue("10");
  await page.locator(".no-submit-btn").click();

  await expect(page.getByRole("dialog")).toContainText("#88412");
  expect(state.orderPosts[0]).toMatchObject({ service_id: 3401, comments, quantity: 10 });
});

test("mentions, polls, and drip feed send their service-specific request bodies", async ({ page }) => {
  const mentionsState = await setupDashboardMocks(page);
  await page.goto("/dashboard/new-order/");
  await pickServiceBySearch(page, 3601);
  await expect(page.locator("#order-usernames")).toBeVisible();
  await page.locator("#order-link").fill("https://www.instagram.com/p/ABC/");
  await page.locator("#order-usernames").fill("@friend_one\n@friend_two");
  await page.locator("#order-quantity").fill("10");
  await page.locator(".no-submit-btn").click();
  await expect(page.getByRole("dialog")).toContainText("#88412");
  expect(mentionsState.orderPosts[0]).toMatchObject({ service_id: 3601, usernames: "@friend_one\n@friend_two", quantity: 10 });
  await page.getByRole("button", { name: "Place another order" }).click();

  await pickServiceBySearch(page, 3501);
  await expect(page.locator("#order-answer-number")).toBeVisible();
  await page.locator("#order-link").fill("https://www.instagram.com/p/ABC/");
  await page.locator("#order-answer-number").fill("2");
  await page.locator("#order-quantity").fill("10");
  await page.locator(".no-submit-btn").click();
  await expect(page.getByRole("dialog")).toContainText("#88412");
  expect(mentionsState.orderPosts[1]).toMatchObject({ service_id: 3501, answer_number: 2, quantity: 10 });
  await page.getByRole("button", { name: "Place another order" }).click();

  await pickServiceBySearch(page, 3701);
  await expect(page.locator("#order-runs")).toBeVisible();
  await page.locator("#order-link").fill("https://www.instagram.com/p/ABC/");
  await page.locator("#order-quantity").fill("100");
  await page.locator("#order-runs").fill("3");
  await page.locator("#order-interval").fill("60");
  await page.locator(".no-submit-btn").click();
  await expect(page.getByRole("dialog")).toContainText("#88412");
  // Existing backend behavior: drip feed sends quantity * runs plus runs/interval.
  expect(mentionsState.orderPosts[2]).toMatchObject({ service_id: 3701, runs: 3, interval: 60, quantity: 300 });
});

test("client validation errors do not POST", async ({ page }) => {
  const state = await setupDashboardMocks(page);
  await page.goto("/dashboard/new-order/");
  await selectInstagram(page);
  await page.locator("#order-link").fill("not-a-url");
  await page.locator("#order-quantity").fill("1");
  await page.locator(".no-submit-btn").click();

  await expect(page.locator("#order-link-error")).toContainText("Enter a valid link");
  await expect(page.getByRole("alert").filter({ hasText: "Quantity must be between" })).toBeVisible();
  expect(state.orderPosts).toHaveLength(0);
});

test("insufficient balance disables submit and does not POST", async ({ page }) => {
  const state = await setupDashboardMocks(page, { balance: "0.01" });
  await page.goto("/dashboard/new-order/");
  await selectInstagram(page);
  await fillValidOrder(page);

  await expect(page.locator("#order-charge")).toHaveValue("$1.80");
  await expect(page.getByText("Not enough balance for this order.")).toBeVisible();
  await expect(page.locator(".no-submit-btn")).toBeDisabled();
  expect(state.orderPosts).toHaveLength(0);
});

test("server 422 field errors are shown and form values are kept", async ({ page }) => {
  const state = await setupDashboardMocks(page, {
    orderStatus: 422,
    orderBodyOverride: { message: "Validation failed.", errors: { link: ["The link is invalid."], quantity: ["Quantity is too large."] } },
  });
  await page.goto("/dashboard/new-order/");
  await selectInstagram(page);
  await fillValidOrder(page);
  await page.locator(".no-submit-btn").click();

  await expect(page.locator("#order-link-error")).toContainText("The link is invalid.");
  await expect(page.getByRole("alert").filter({ hasText: "Quantity is too large." })).toBeVisible();
  await expect(page.locator("#order-link")).toHaveValue("https://www.instagram.com/p/ABC123/");
  await expect(page.locator("#order-quantity")).toHaveValue("2000");
  expect(state.orderPosts).toHaveLength(1);
});

test("server 500 error keeps values and can be retried successfully", async ({ page }) => {
  const state = await setupDashboardMocks(page, {
    orderStatus: 500,
    orderBodyOverride: { message: "Server temporarily unavailable." },
  });
  await page.goto("/dashboard/new-order/");
  await selectInstagram(page);
  await fillValidOrder(page);
  await page.locator(".no-submit-btn").click();

  await expect(page.locator(".pg-status[data-tone='error']")).toContainText("Server temporarily unavailable.");
  await expect(page.locator("#order-link")).toHaveValue("https://www.instagram.com/p/ABC123/");
  await expect(page.locator("#order-quantity")).toHaveValue("2000");

  // Close the global error notice before retrying.
  await page.getByRole("button", { name: "OK", exact: true }).click();
  state.orderStatus = 201;
  await expect(page.locator(".no-submit-btn")).toBeEnabled();
  await page.locator(".no-submit-btn").click();
  await expect(page.getByRole("dialog")).toContainText("#88412");
  expect(state.orderPosts).toHaveLength(2);
});

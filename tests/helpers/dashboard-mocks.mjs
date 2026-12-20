/* Shared dashboard API mocks for New Order / Buy deep-link Playwright specs.
 * Kept in one place so both specs exercise exactly the same /api/* contract. */

export const MOCK_CATEGORIES = [
  { id: "1", attributes: { name: "Instagram Followers | Refill", slug: "instagram-followers-refill" } },
  { id: "2", attributes: { name: "Instagram Followers | No Refill", slug: "instagram-followers-no-refill" } },
  { id: "3", attributes: { name: "Instagram Likes", slug: "instagram-likes" } },
  { id: "4", attributes: { name: "Instagram Views", slug: "instagram-views" } },
  { id: "5", attributes: { name: "Instagram Comments", slug: "instagram-comments" } },
  { id: "6", attributes: { name: "Instagram Poll", slug: "instagram-poll" } },
  { id: "7", attributes: { name: "Instagram Mentions", slug: "instagram-mentions" } },
  { id: "8", attributes: { name: "Instagram DripFeed", slug: "instagram-dripfeed" } },
];

export const MOCK_SERVICES = [
  { id: 3101, name: "Instagram Followers | High Quality | 30 Days Refill", category: "Instagram Followers | Refill", category_slug: "instagram-followers-refill", type: "Default", rate: "0.90", min: 50, max: 50000, refill: true, cancel: true, average_time: "12 minutes" },
  { id: 3102, name: "Instagram Followers | Cheap | No Refill", category: "Instagram Followers | No Refill", category_slug: "instagram-followers-no-refill", type: "Default", rate: "0.35", min: 100, max: 100000, refill: false, cancel: false, average_time: "8 minutes" },
  { id: 3201, name: "Instagram Likes | Instant", category: "Instagram Likes", category_slug: "instagram-likes", type: "Default", rate: "0.20", min: 10, max: 20000, refill: false, cancel: false, average_time: "3 minutes" },
  { id: 3301, name: "Instagram Views | Fast", category: "Instagram Views", category_slug: "instagram-views", type: "Default", rate: "0.05", min: 100, max: 1000000, refill: false, cancel: false, average_time: "1 minute" },
  { id: 3401, name: "Instagram Custom Comments", category: "Instagram Comments", category_slug: "instagram-comments", type: "Custom Comments", rate: "2.00", min: 10, max: 5000, refill: false, cancel: false, average_time: "20 minutes" },
  { id: 3501, name: "Instagram Poll Votes", category: "Instagram Poll", category_slug: "instagram-poll", type: "Poll", rate: "1.50", min: 10, max: 10000, refill: false, cancel: false, average_time: "15 minutes" },
  { id: 3601, name: "Instagram Mentions", category: "Instagram Mentions", category_slug: "instagram-mentions", type: "Mentions", rate: "1.20", min: 10, max: 10000, refill: false, cancel: false, average_time: "30 minutes" },
  { id: 3701, name: "Instagram Followers DripFeed", category: "Instagram DripFeed", category_slug: "instagram-dripfeed", type: "Drip Feed", rate: "1.00", min: 100, max: 100000, refill: false, cancel: false, average_time: "1 hour" },
];

export async function setupDashboardMocks(page, options = {}) {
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
    const charge = quoteChargeOverride || String(Math.round(Number(svc.rate) * qty * 1000) / 1e6);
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
      const charge = String(Math.round(Number(svc.rate) * Number(body.quantity) * 1000) / 1e6);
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

export async function expandPlatforms(page) {
  await page.getByRole("button", { name: /Show more platforms/i }).click();
}

export async function selectInstagram(page) {
  await expandPlatforms(page);
  await page.locator('[data-platform-filter="instagram"]').click();
}

export async function selectType(page, name) {
  await page.keyboard.press("Escape");
  await page.locator("#order-category").click();
  const menu = page.locator('.no-dropdown-menu[aria-labelledby="order-category-label"]');
  await menu.getByRole("option", { name: new RegExp(`^${name}`) }).click();
}

export async function pickServiceBySearch(page, id) {
  await page.locator("#order-service-search").fill(String(id));
  await page.locator(".no-search-results button").filter({ hasText: String(id) }).click();
}

export async function fillValidOrder(page, { link = "https://www.instagram.com/p/ABC123/", quantity = "2000" } = {}) {
  await page.locator("#order-link").fill(link);
  await page.locator("#order-quantity").fill(quantity);
}

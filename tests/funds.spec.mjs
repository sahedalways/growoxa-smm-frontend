import { test, expect } from "@playwright/test";

/* The Add Funds page must enforce a 1,000 Taka minimum in whichever currency
 * the customer picks:
 *   - BDT methods: minimum ৳1,000 (even when the API says 500)
 *   - USD methods: minimum = 1,000 Taka in dollars, rounded UP to the cent
 *     (1,000 ÷ 120 = 8.3333 → $8.34)
 * The mocked methods deliberately carry the old minima (500 Taka, $5) so the
 * test proves the storefront applies the floor itself, before/independently
 * of the backend. */

const METHODS = [
  { id: 1, name: "bKash", type: "bkash", currency: "BDT", min: "500", max: "100000", instructions: "Send money.", fields: { transaction_id: true, sender_account: true, crypto: false }, details: { payment_type: "send_money", account_number: "01711111111" }, brand: null },
  { id: 2, name: "Crypto", type: "crypto", currency: "USD", min: "5", max: "10000", instructions: "Send USDT.", fields: { transaction_id: false, sender_account: false, crypto: true }, details: { wallets: [{ asset: "USDT", network: "TRC20", address: "TTestAddress" }] }, brand: null },
];

async function mockFunds(page) {
  await page.context().addCookies([
    { name: "pg_auth", value: "test-session-token", domain: "127.0.0.1", path: "/" },
    { name: "pg_auth", value: "test-session-token", domain: "localhost", path: "/" },
  ]);

  await page.route(/\/api\/settings\/?(\?.*)?$/, (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ data: { site_name: "Growoxa" } }) }),
  );
  await page.route(/\/api\/auth\/me\/?(\?.*)?$/, (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ data: { id: 7, username: "reseller_pro", balance: "24.50", currency: "USD", tier: "Pro" } }) }),
  );
  await page.route(/\/api\/wallet\/?(\?.*)?$/, (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ data: { balance: "24.50", currency: "USD", deposits: [] } }) }),
  );
  await page.route(/\/api\/deposit-methods\/?(\?.*)?$/, (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ data: METHODS }) }),
  );
  await page.route(/\/api\/exchange-rates\/?(\?.*)?$/, (route) =>
    route.fulfill({ status: 200, contentType: "application/json", body: JSON.stringify({ data: [{ base: "USD", target: "BDT", rate: 120 }] }) }),
  );
}

test("funds: method cards show 1,000 Taka and its $8.34 dollar equivalent", async ({ page }) => {
  await mockFunds(page);
  await page.goto("/dashboard/funds/");

  const bkash = page.locator(".dash-service", { hasText: "bKash" });
  const crypto = page.locator(".dash-service", { hasText: "Crypto" });
  await expect(bkash).toContainText("Min ৳1000.00");
  await expect(crypto).toContainText("Min $8.34");
});

test("funds: bKash with USD selected shows only the $8.34 minimum and rejects $8.33", async ({ page }) => {
  await mockFunds(page);
  await page.goto("/dashboard/funds/");

  await page.locator(".dash-service", { hasText: "bKash" }).click();
  await page.getByRole("button", { name: /Continue/ }).click();

  // Taka selected: the minimum is written in Taka only.
  await expect(page.locator("#deposit-min-help")).toHaveText("Minimum deposit: ৳1000.00");

  await page.getByRole("button", { name: "$ USD", exact: true }).click();

  // Dollar selected: the minimum is written in dollars only — no Taka beside it.
  await expect(page.locator("#deposit-min-help")).toHaveText("Minimum deposit: $8.34");
  await expect(page.locator("#deposit-min-help")).not.toContainText("৳");
  await expect(page.locator(".dash-qty-chips")).not.toContainText("৳");
  await expect(page.locator("#deposit-amount-help")).toHaveCount(0);

  // The limit line above the field follows the selected currency too.
  await expect(page.locator(".dash-selected-service")).toContainText("Min $8.34");
  await expect(page.locator(".dash-selected-service")).not.toContainText("৳");

  // Quick chips must not offer amounts below the floor.
  const chips = (await page.locator(".dash-qty-chip").allInnerTexts()).map((text) => text.trim());
  expect(chips).toEqual(["$ 8.34", "$ 10", "$ 25", "$ 50"]);

  await page.locator("#deposit-amount").fill("8.33");
  await page.locator('button[type="submit"]').click();
  await expect(page.locator("#deposit-amount-error")).toHaveText("The minimum deposit for bKash is $8.34.");

  // $8.34 × 120 = 1,000.80 Taka — clears the 1,000 Taka floor.
  await page.locator("#deposit-amount").fill("8.34");
  await page.locator('button[type="submit"]').click();
  await expect(page.locator("#deposit-amount-error")).toHaveCount(0);
  // Other required fields are still validated.
  await expect(page.locator("#deposit-transaction-error")).toBeVisible();
});

test("funds: crypto (USD method) shows $8.34 and rejects 8.33; in Taka the floor is ৳1,001", async ({ page }) => {
  await mockFunds(page);
  await page.goto("/dashboard/funds/");

  await page.locator(".dash-service", { hasText: "Crypto" }).click();
  await page.getByRole("button", { name: /Continue/ }).click();

  // Picking the USD gateway switches the amount field to dollars; no Taka shown.
  await expect(page.locator("#deposit-min-help")).toHaveText("Minimum deposit: $8.34");
  await expect(page.locator("#deposit-min-help")).not.toContainText("৳");
  await expect(page.locator(".dash-qty-chips")).not.toContainText("৳");
  await expect(page.locator(".dash-selected-service")).not.toContainText("৳");
  await expect(page.locator("#deposit-amount-help")).toHaveCount(0);
  const chips = (await page.locator(".dash-qty-chip").allInnerTexts()).map((text) => text.trim());
  expect(chips).toEqual(["$ 8.34", "$ 10", "$ 25", "$ 50"]);

  await page.locator("#deposit-amount").fill("8.33");
  await page.locator('button[type="submit"]').click();
  await expect(page.locator("#deposit-amount-error")).toHaveText("The minimum deposit for Crypto is $8.34.");

  // $8.34 clears the floor; the crypto fields are what is missing next.
  await page.locator("#deposit-amount").fill("8.34");
  await page.locator('button[type="submit"]').click();
  await expect(page.locator("#deposit-amount-error")).toHaveCount(0);
  // USD gateway into a USD wallet: no exchange-rate note about Taka.
  await expect(page.locator(".dash-quote")).toContainText("$8.34");
  await expect(page.locator(".dash-quote")).not.toContainText("Taka");

  // Switch to Taka: the smallest amount that still covers $8.34 is 1,001.
  await page.getByRole("button", { name: "৳ Taka", exact: true }).click();
  await expect(page.locator("#deposit-min-help")).toHaveText("Minimum deposit: ৳1001.00");
  await page.locator("#deposit-amount").fill("1000");
  await page.locator('button[type="submit"]').click();
  await expect(page.locator("#deposit-amount-error")).toHaveText("The minimum deposit for Crypto is ৳1001.00.");

  await page.locator("#deposit-amount").fill("1001");
  await page.locator('button[type="submit"]').click();
  await expect(page.locator("#deposit-amount-error")).toHaveCount(0);
});

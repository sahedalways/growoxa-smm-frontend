import assert from "node:assert/strict";
import test from "node:test";

import {
  MIN_DEPOSIT_TAKA,
  amountChips,
  depositMinimums,
  takaToUsdMinimum,
} from "../lib/deposit.js";

test("1,000 Taka minimum is converted to dollars, rounded UP to the cent", () => {
  assert.equal(MIN_DEPOSIT_TAKA, 1000);
  // 1000 / 120 = 8.3333… → $8.34 (paying $8.33 would be 999.60 Taka).
  assert.equal(takaToUsdMinimum(1000, 120), 8.34);
  // Exact conversions are not bumped by a cent.
  assert.equal(takaToUsdMinimum(1000, 100), 10);
  assert.equal(takaToUsdMinimum(1000, 125), 8);
  // 1000 / 130 = 7.6923… → $7.70.
  assert.equal(takaToUsdMinimum(1000, 130), 7.7);
  // 1000 / 122 = 8.1967… → $8.20.
  assert.equal(takaToUsdMinimum(1000, 122), 8.2);
  // Float noise: 1000 / 0.1 style values must not add a phantom cent.
  assert.equal(takaToUsdMinimum(1000, 10), 100);
  assert.equal(takaToUsdMinimum(1000, 0), null);
  assert.equal(takaToUsdMinimum(1000, "abc"), null);
});

test("BDT methods floor at 1,000 Taka even when the method says less", () => {
  assert.deepEqual(
    depositMinimums({ methodCurrency: "BDT", methodMin: 500, takaPerUsd: 120 }),
    { method: 1000, taka: 1000, usd: 8.34 },
  );
  assert.deepEqual(
    depositMinimums({ methodCurrency: "BDT", methodMin: null, takaPerUsd: 120 }),
    { method: 1000, taka: 1000, usd: 8.34 },
  );
});

test("a method minimum above the floor is kept, in both currencies", () => {
  assert.deepEqual(
    depositMinimums({ methodCurrency: "BDT", methodMin: 2500, takaPerUsd: 120 }),
    { method: 2500, taka: 2500, usd: 20.84 },
  );
  assert.deepEqual(
    depositMinimums({ methodCurrency: "USD", methodMin: 20, takaPerUsd: 120 }),
    { method: 20, taka: 2400, usd: 20 },
  );
});

test("USD methods floor at the dollar value of 1,000 Taka", () => {
  // Crypto configured at $5 must enforce $8.34 at 120 Taka/USD.
  assert.deepEqual(
    depositMinimums({ methodCurrency: "USD", methodMin: 5, takaPerUsd: 120 }),
    { method: 8.34, taka: 1001, usd: 8.34 },
  );
  // 8.34 × 120 = 1000.8 Taka, so the smallest whole-Taka amount that
  // covers the dollar floor is 1,001.
  assert.equal(Math.ceil(8.34 * 120 - 1e-9), 1001);
  assert.equal(8.33 * 120 < 1000, true);
  assert.deepEqual(
    depositMinimums({ methodCurrency: "USD", methodMin: null, takaPerUsd: 120 }),
    { method: 8.34, taka: 1001, usd: 8.34 },
  );
});

test("minimums scale with the live exchange rate", () => {
  const bdt = depositMinimums({ methodCurrency: "BDT", methodMin: 500, takaPerUsd: 100 });
  assert.deepEqual(bdt, { method: 1000, taka: 1000, usd: 10 });
  const usd = depositMinimums({ methodCurrency: "USD", methodMin: 5, takaPerUsd: 100 });
  assert.deepEqual(usd, { method: 10, taka: 1000, usd: 10 });
  // 1000 / 130 = 7.6923… → $7.70, and 7.70 × 130 = 1001 Taka.
  const usd130 = depositMinimums({ methodCurrency: "USD", methodMin: 5, takaPerUsd: 130 });
  assert.deepEqual(usd130, { method: 7.7, taka: 1001, usd: 7.7 });
});

test("quick-amount chips never fall below the minimum", () => {
  const bdt = depositMinimums({ methodCurrency: "BDT", methodMin: 500, takaPerUsd: 120 });
  assert.deepEqual(amountChips("BDT", bdt), [1000, 2500, 5000, 10000]);

  const usd = depositMinimums({ methodCurrency: "USD", methodMin: 5, takaPerUsd: 120 });
  assert.deepEqual(amountChips("USD", usd), [8.34, 10, 25, 50]);

  const high = depositMinimums({ methodCurrency: "USD", methodMin: 20, takaPerUsd: 120 });
  assert.deepEqual(amountChips("USD", high), [20, 25, 50]);
});

import assert from "node:assert/strict";
import test from "node:test";

import {
  calcCharge,
  formatCharge,
  formatRatePer1k,
  quantityBounds,
  quantityInRange,
  quantityRangeMessage,
} from "../lib/charge.js";

/* Spec table: rate is price per 1,000 units, charge = rate × qty ÷ 1000. */
const CASES = [
  [1.5, 100, 0.15],
  [1.5, 1000, 1.5],
  [1.5, 2000, 3.0],
  [1.5, 2500, 3.75],
  [0.15, 100, 0.015],
  [0.15, 1000, 0.15],
  [0.15, 2000, 0.3],
  [0.15, 10000, 1.5],
  [0.9, 2000, 1.8],
  [0.0035, 1000, 0.0035],
];

test("calcCharge matches the rate × quantity ÷ 1000 table exactly", () => {
  for (const [rate, quantity, expected] of CASES) {
    assert.equal(calcCharge(rate, quantity), expected, `rate ${rate} qty ${quantity}`);
    assert.equal(calcCharge(String(rate), String(quantity)), expected, `string rate ${rate} qty ${quantity}`);
  }
});

test("calcCharge has no float drift and rejects invalid input", () => {
  assert.equal(calcCharge(0.15, 3000), 0.45);
  assert.equal(calcCharge(0.1, 3000), 0.3);
  assert.equal(calcCharge("abc", 1000), null);
  assert.equal(calcCharge(1, 0), null);
  assert.equal(calcCharge(1, -5), null);
  assert.equal(calcCharge(1, ""), null);
  assert.equal(calcCharge(0, 1000), 0);
});

test("formatCharge: 2 decimals minimum, up to 4 when meaningful, never $0.00 for non-zero", () => {
  assert.equal(formatCharge(0.15), "$0.15");
  assert.equal(formatCharge(1.5), "$1.50");
  assert.equal(formatCharge(3), "$3.00");
  assert.equal(formatCharge(0.015), "$0.015");
  assert.equal(formatCharge(0.0035), "$0.0035");
  assert.equal(formatCharge(0), "$0.00");
  assert.notEqual(formatCharge(0.0035), "$0.00");
  assert.equal(formatCharge("0.27819"), "$0.2782");
  assert.equal(formatRatePer1k(0.9), "$0.9");
  assert.equal(formatRatePer1k(1.5), "$1.50");
  assert.equal(formatRatePer1k(0.0035), "$0.0035");
});

test("quantityBounds: min defaults to 100, max 0/missing means no limit", () => {
  assert.deepEqual(quantityBounds({ min: 100, max: 5000 }), { min: 100, max: 5000 });
  assert.deepEqual(quantityBounds({}), { min: 100, max: null });
  assert.deepEqual(quantityBounds({ min: 0, max: 0 }), { min: 100, max: null });
  assert.deepEqual(quantityBounds(null), { min: null, max: null });
  assert.equal(quantityInRange(99, { min: 100, max: 5000 }), false);
  assert.equal(quantityInRange(100, { min: 100, max: 5000 }), true);
  assert.equal(quantityInRange(5001, { min: 100, max: 5000 }), false);
  assert.equal(quantityInRange(999999, {}), true);
  assert.equal(quantityRangeMessage({ min: 100, max: 5000 }), "Quantity must be between 100 and 5,000.");
});

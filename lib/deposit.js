/* Deposit minimums for the Add Funds page.
 *
 * The platform minimum is 1,000 Taka. A customer paying in dollars sees and
 * is held to the dollar value of that minimum, rounded UP to the next cent
 * (1,000 ÷ 120 = 8.3333 → $8.34) so paying the minimum shown still covers
 * 1,000 Taka after conversion. A payment method may ask for more, never less.
 *
 * Kept free of React so the rules can be unit-tested in plain Node.
 */

export const MIN_DEPOSIT_TAKA = 1000;

const isPositive = (value) => Number.isFinite(value) && value > 0;

/** Taka → dollars, rounded UP to the next cent (so the Taka floor is covered). */
export function takaToUsdMinimum(taka, takaPerUsd) {
  const value = Number(taka);
  const rate = Number(takaPerUsd);
  if (!isPositive(value) || !isPositive(rate)) return null;
  // Guard against float noise like 10.000000000000002 turning into 10.01.
  return Math.ceil((value / rate) * 100 - 1e-9) / 100;
}

/**
 * Minimum deposit for one payment method, in every currency the form shows.
 *
 * @param {object} options
 * @param {string} options.methodCurrency  currency the gateway takes (BDT/USD)
 * @param {number|string|null} options.methodMin  the method's own minimum, in that currency
 * @param {number} options.takaPerUsd  1 USD = rate Taka
 * @param {number} [options.floorTaka]  platform floor in Taka (1,000)
 * @returns {{ method: number|null, taka: number|null, usd: number|null }}
 *   `method` is the amount to validate against, in the gateway's currency.
 */
export function depositMinimums({
  methodCurrency,
  methodMin,
  takaPerUsd,
  floorTaka = MIN_DEPOSIT_TAKA,
}) {
  const currency = String(methodCurrency || "USD").toUpperCase();
  const rate = Number(takaPerUsd);
  const floor = isPositive(Number(floorTaka)) ? Number(floorTaka) : MIN_DEPOSIT_TAKA;
  const own =
    methodMin !== null && methodMin !== undefined && methodMin !== "" && isPositive(Number(methodMin))
      ? Number(methodMin)
      : 0;

  if (currency === "BDT") {
    const taka = Math.max(own, floor);
    return { method: taka, taka, usd: takaToUsdMinimum(taka, rate) };
  }

  if (currency === "USD") {
    const floorUsd = takaToUsdMinimum(floor, rate);
    const usd = Math.max(own, floorUsd ?? 0);
    // The Taka side is the smallest whole Taka that covers the dollar floor.
    const taka = isPositive(rate) ? Math.ceil(usd * rate - 1e-9) : null;
    return { method: usd, taka, usd };
  }

  return { method: own || null, taka: null, usd: null };
}

/** Quick-amount chips that are never below the method's minimum. */
export function amountChips(currency, minimum) {
  const code = String(currency || "BDT").toUpperCase();
  const min = code === "BDT" ? minimum?.taka : minimum?.usd;
  const base = code === "BDT" ? [min, 2500, 5000, 10000] : [min, 10, 25, 50];
  const floor = Number.isFinite(min) ? min : 0;

  return [...new Set(base)].filter(
    (value) => isPositive(Number(value)) && Number(value) >= floor - 1e-9,
  );
}

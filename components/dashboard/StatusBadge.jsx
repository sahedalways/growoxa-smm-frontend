"use client";

/* Status pill for orders and deposits. Tones map onto the site palette:
 * lime = good, mint = moving, amber = waiting, red = stopped, slate = ended. */

const ORDER_TONES = {
  pending: "amber",
  processing: "mint",
  partial: "amber",
  completed: "lime",
  canceled: "slate",
  refunded: "slate",
  failed: "red",
};

const DEPOSIT_TONES = {
  pending: "amber",
  approved: "lime",
  rejected: "red",
};

export default function StatusBadge({ status, kind = "order" }) {
  const tones = kind === "deposit" ? DEPOSIT_TONES : ORDER_TONES;
  const tone = tones[status] || "slate";

  return (
    <span className={`pg-badge pg-badge-${tone}`}>
      {status ? status.charAt(0).toUpperCase() + status.slice(1) : "Unknown"}
    </span>
  );
}

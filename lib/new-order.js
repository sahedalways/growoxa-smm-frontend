/* Shared entry-point helpers for the dashboard New Order page.
 *
 * Every dashboard "Buy"/"Order this service" action should build its URL here
 * so the link keeps the trailing slash required by next.config.mjs and stays
 * consistent if the deep-link contract changes later. */

/* Ordering is on: the "New order" buttons link to the form. Set this to false
 * to show them disabled instead (for a temporary pause). */
export const NEW_ORDER_ENABLED = true;

export function newOrderHref(serviceId) {
  return `/dashboard/new-order/?service=${encodeURIComponent(serviceId)}`;
}

/* Provider rows do not use one consistent disabled flag. Treat the common
 * variants as unavailable so deep links never preselect a dead service. */
export function isServiceUnavailable(service) {
  if (!service) return true;
  if (
    service.disabled === true ||
    service.is_disabled === true ||
    service.isDisabled === true ||
    service.active === false ||
    service.is_active === false ||
    service.enabled === false ||
    service.enable === false
  ) {
    return true;
  }
  const status = String(service.status ?? "").trim().toLowerCase();
  return ["inactive", "disabled", "off", "closed", "unavailable"].includes(status);
}

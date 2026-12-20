/* The API reference, as data.
 *
 * The page renders this; it does not hard-code the prose. Every endpoint
 * listed here is implemented by the backend at `POST {baseUrl}` with an
 * `action` field, so the two can never drift apart quietly: if an action is
 * added to the controller it has to be added here too, and the endpoint table
 * below is what a customer reads before writing their first call.
 *
 * `baseUrl` is injected by the page so the address shown is the one the
 * running backend actually serves.
 */

export const API_ACTIONS = [
  {
    id: "services",
    action: "services",
    title: "Service list",
    summary:
      "Returns every service available on your account, with the ID you use when placing an order.",
    params: [
      { name: "key", type: "string", required: true, description: "Your API key." },
      { name: "action", type: "string", required: true, description: "Must be `services`." },
      { name: "limit", type: "integer", required: false, description: "How many services to return. Defaults to everything." },
    ],
    request: "action=services",
    response: `[
  {
    "service": 1,
    "name": "Instagram Followers | High Quality | Max 50K | Instant",
    "type": "Default",
    "category": "Instagram - Followers",
    "rate": "0.90",
    "min": "100",
    "max": "50000",
    "refill": true,
    "cancel": true
  }
]`,
    fields: [
      { name: "service", description: "Service ID. Send this in the `service` parameter when you place an order." },
      { name: "name", description: "Human-readable service name, as shown on the panel." },
      { name: "type", description: "Service type — it decides which extra fields an order needs (`Default`, `Drip Feed`, `Custom Comments`, `Mentions`, `Poll`, …)." },
      { name: "category", description: "Category and platform the service belongs to." },
      { name: "rate", description: "Price per 1,000 units, as a string. The total is `rate × quantity / 1000`." },
      { name: "min", description: "Minimum quantity for one order." },
      { name: "max", description: "Maximum quantity for one order." },
      { name: "refill", description: "Whether the service supports refills." },
      { name: "cancel", description: "Whether the service can be cancelled through the API." },
    ],
    notes: [
      "Cache this list on your server and refresh it on a schedule instead of requesting it before every order.",
      "Check the `type` value before you send `runs`, `interval`, `comments`, `usernames` or `answer_number`.",
    ],
  },
  {
    id: "add",
    action: "add",
    title: "Add order",
    summary:
      "Creates a new order and returns the order ID you use to track it.",
    params: [
      { name: "key", type: "string", required: true, description: "Your API key." },
      { name: "action", type: "string", required: true, description: "Must be `add`." },
      { name: "service", type: "integer", required: true, description: "Service ID from the service list." },
      { name: "link", type: "string", required: true, description: "The page or profile the service should be delivered to." },
      { name: "quantity", type: "integer", required: true, description: "Amount to order, within the service `min` and `max`." },
      { name: "runs", type: "integer", required: false, description: "Number of separate deliveries. Required for **Drip Feed** service types." },
      { name: "interval", type: "integer", required: false, description: "Minutes between deliveries. Required for **Drip Feed** service types." },
      { name: "comments", type: "string", required: false, description: "Custom comments, one per line. Required for **Custom Comments** service types." },
      { name: "usernames", type: "string", required: false, description: "Usernames, one per line. Required for **Mentions** service types." },
      { name: "answer_number", type: "integer", required: false, description: "Poll answer number. Required for **Poll** service types." },
    ],
    request: `action=add&service=1&link=https://instagram.com/p/CwXyZ12345/&quantity=1000`,
    response: `{ "order": 23501 }`,
    notes: [
      "Only `key`, `action`, `service`, `link` and `quantity` are always required. Which extra fields you must send depends on the service `type`.",
      "The price is calculated on our side — the numbers you send never decide what you pay.",
      "If a request times out, check the order status before sending it again so you do not create a duplicate.",
    ],
  },
  {
    id: "status",
    action: "status",
    title: "Order status",
    summary: "Returns the charge, progress and current status of one order.",
    params: [
      { name: "key", type: "string", required: true, description: "Your API key." },
      { name: "action", type: "string", required: true, description: "Must be `status`." },
      { name: "order", type: "integer", required: true, description: "The order ID returned by `action=add`." },
    ],
    request: "action=status&order=23501",
    response: `{
  "charge": "0.90",
  "start_count": "120",
  "status": "In progress",
  "remains": "880",
  "currency": "USD",
  "quantity": "1000"
}`,
    fields: [
      { name: "charge", description: "Amount deducted for this order, as a string." },
      { name: "start_count", description: "Count on the link when the order started." },
      { name: "status", description: "One of the order statuses — see **Order statuses** below." },
      { name: "remains", description: "Amount still to be delivered. `0` usually means the order is finished." },
      { name: "currency", description: "Currency the charge is quoted in." },
      { name: "quantity", description: "The quantity that was ordered." },
    ],
    notes: [
      "Poll at a reasonable interval. For batches, use the multiple-orders status endpoint instead of one call per order.",
    ],
  },
  {
    id: "multiple-status",
    action: "status",
    title: "Multiple orders status",
    summary:
      "Returns the status of up to 100 orders in one call, keyed by order ID.",
    params: [
      { name: "key", type: "string", required: true, description: "Your API key." },
      { name: "action", type: "string", required: true, description: "Must be `status`." },
      { name: "orders", type: "string", required: true, description: "Up to **100** order IDs, comma separated with no spaces." },
    ],
    request: "action=status&orders=23501,23502,23503",
    response: `{
  "23501": {
    "charge": "0.90",
    "start_count": "120",
    "status": "Completed",
    "remains": "0",
    "currency": "USD"
  },
  "23502": {
    "charge": "2.70",
    "start_count": "40",
    "status": "In progress",
    "remains": "960",
    "currency": "USD"
  },
  "23503": {
    "error": "Incorrect order ID"
  }
}`,
    notes: [
      "Send the IDs as one comma-separated string, not as an array parameter.",
      "Always handle a per-order `error` key: one bad ID must not break your whole batch.",
      "Split larger batches rather than sending them all at once.",
    ],
  },
  {
    id: "refill",
    action: "refill",
    title: "Create refill",
    summary: "Requests a refill for one order, or for several orders at once.",
    params: [
      { name: "key", type: "string", required: true, description: "Your API key." },
      { name: "action", type: "string", required: true, description: "Must be `refill`." },
      { name: "order", type: "integer", required: false, description: "Order ID to refill. Required for a single refill." },
      { name: "orders", type: "string", required: false, description: "Order IDs, comma separated. Required for a bulk refill." },
    ],
    request: "action=refill&order=23501",
    response: `{ "refill": 1 }`,
    extra: {
      title: "Bulk refill",
      request: "action=refill&orders=23501,23502,23503",
      response: `[
  { "refill": 1 },
  { "refill": 2 },
  { "order": 23503, "error": "Refill not available" }
]`,
    },
    notes: [
      "Send either `order` or `orders`, not both.",
      "Only services with `refill: true` in the service list can be refilled, and only inside their refill window.",
    ],
  },
  {
    id: "refill-status",
    action: "refill_status",
    title: "Refill status",
    summary: "Checks the status of one refill, or of several refills at once.",
    params: [
      { name: "key", type: "string", required: true, description: "Your API key." },
      { name: "action", type: "string", required: true, description: "Must be `refill_status`." },
      { name: "refill", type: "integer", required: false, description: "Refill ID returned by `action=refill`. Required for a single lookup." },
      { name: "refills", type: "string", required: false, description: "Refill IDs, comma separated. Use for a bulk lookup." },
    ],
    request: "action=refill_status&refill=1",
    response: `{ "status": "Completed" }`,
    extra: {
      title: "Bulk refill status",
      request: "action=refill_status&refills=1,2",
      response: `{
  "1": { "status": "Completed" },
  "2": { "status": "Pending" },
  "3": { "error": "Refill not found" }
}`,
    },
    notes: [
      "Poll refills far less often than orders — a refill usually takes much longer to resolve.",
    ],
  },
  {
    id: "cancel",
    action: "cancel",
    title: "Cancel orders",
    summary: "Cancels one or more orders that are still cancellable.",
    params: [
      { name: "key", type: "string", required: true, description: "Your API key." },
      { name: "action", type: "string", required: true, description: "Must be `cancel`." },
      { name: "orders", type: "string", required: true, description: "Order IDs to cancel, comma separated." },
    ],
    request: "action=cancel&orders=23501,23502",
    response: `[
  { "order": 23501, "cancel": 1 },
  { "order": 23502, "cancel": 1 }
]`,
    notes: [
      "Only services with `cancel: true` in the service list can be cancelled, and only while the order is still running.",
      "Cancelling never refunds delivered quantity. Check the order status afterwards to confirm what stopped.",
    ],
  },
  {
    id: "balance",
    action: "balance",
    title: "Balance",
    summary: "Returns your current account balance and currency.",
    params: [
      { name: "key", type: "string", required: true, description: "Your API key." },
      { name: "action", type: "string", required: true, description: "Must be `balance`." },
    ],
    request: "action=balance",
    response: `{ "balance": "100.84292", "currency": "USD" }`,
    fields: [
      { name: "balance", description: "Available balance, as a string. Parse it as a decimal, not as a float, if you do accounting with it." },
      { name: "currency", description: "Currency code the balance is held in." },
    ],
    notes: [
      "Check your balance before a batch of orders so you fail fast instead of part-way through a run.",
    ],
  },
];

/** The order statuses the `status` field can come back as. */
export const ORDER_STATUSES = [
  { label: "Pending", tone: "amber", meaning: "The order has been accepted and is waiting to start." },
  { label: "In progress", tone: "mint", meaning: "The order is being delivered right now." },
  { label: "Completed", tone: "lime", meaning: "The full quantity has been delivered." },
  { label: "Partial", tone: "violet", meaning: "Only part of the order could be delivered; the remainder is usually refunded." },
  { label: "Canceled", tone: "error", meaning: "The order was cancelled and will not continue." },
  { label: "Refunded", tone: "muted", meaning: "The order was refunded because the provider could not deliver it." },
  { label: "Failed", tone: "muted", meaning: "The order could not be started at all and was not charged." },
];

/** The error responses the API answers with. */
export const API_ERRORS = [
  { response: '{ "error": "Incorrect API key" }', meaning: "The key is missing, wrong, or the key was revoked.", action: "Check the key stored on your server. Generate a new one if it may have leaked." },
  { response: '{ "error": "Unknown action" }', meaning: "The `action` value is not one this API knows.", action: "Use one of the actions listed above." },
  { response: '{ "error": "Not enough funds on balance" }', meaning: "Your balance is lower than the cost of the order.", action: "Add funds, then retry. Check the balance endpoint first." },
  { response: '{ "error": "Incorrect service ID" }', meaning: "The `service` value is not in your service list.", action: "Refresh the service list and use a current `service` ID." },
  { response: '{ "error": "Quantity is less than the minimum" }', meaning: "The `quantity` is below the service `min`.", action: "Clamp the quantity to the service range before sending." },
  { response: '{ "error": "Quantity is more than the maximum" }', meaning: "The `quantity` is above the service `max`.", action: "Split the order, or clamp it to the service range." },
  { response: '{ "error": "Incorrect order ID" }', meaning: "The order does not exist on your account.", action: "Check the ID you stored when the order was created." },
  { response: '{ "error": "Refill not available" }', meaning: "The service has no refill, or the refill window has closed.", action: "Only refill services with `refill: true`, inside the window." },
  { response: '{ "error": "Cancel not available" }', meaning: "The order already finished, or the service cannot be cancelled.", action: "Check the order status before cancelling." },
];

/** The three ways a key may travel with a request. */
export const AUTH_METHODS = [
  {
    title: "As a form field",
    description:
      "The classic panel way. Every request is a POST with `application/x-www-form-urlencoded`, and the key travels as `key`.",
    sample: "key=YOUR_API_KEY&action=services",
  },
  {
    title: "As a bearer token",
    description:
      "Works with any HTTP client that can set headers — `curl`, `fetch`, `axios` and most libraries for PHP, Python and Node.",
    sample: "Authorization: Bearer YOUR_API_KEY",
  },
  {
    title: "As a header of its own",
    description:
      "Useful when a client insists on sending the key in a dedicated header rather than in the query or the body.",
    sample: "X-API-Key: YOUR_API_KEY",
  },
];

/** Ready-made snippets, one per language. */
export function codeExamples(baseUrl) {
  return [
    {
      id: "curl",
      label: "cURL",
      code: `curl -X POST "${baseUrl}" \\
  -H "Content-Type: application/x-www-form-urlencoded" \\
  -H "Authorization: Bearer $GROWOXA_API_KEY" \\
  -d "action=services"`,
    },
    {
      id: "php",
      label: "PHP",
      code: `$ch = curl_init('${baseUrl}');

curl_setopt_array($ch, [
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_POST           => true,
    CURLOPT_POSTFIELDS     => http_build_query([
        'key'    => getenv('GROWOXA_API_KEY'),
        'action' => 'services',
    ]),
]);

$response = curl_exec($ch);
curl_close($ch);

$services = json_decode($response, true);`,
    },
    {
      id: "python",
      label: "Python",
      code: `import os
import requests

response = requests.post(
    "${baseUrl}",
    headers={"Authorization": f"Bearer {os.environ['GROWOXA_API_KEY']}"},
    data={"action": "services"},
)

services = response.json()`,
    },
    {
      id: "node",
      label: "Node.js",
      code: `const response = await fetch("${baseUrl}", {
  method: "POST",
  headers: {
    "Content-Type": "application/x-www-form-urlencoded",
    Authorization: \`Bearer \${process.env.GROWOXA_API_KEY}\`,
  },
  body: new URLSearchParams({ action: "services" }),
});

const services = await response.json();`,
    },
  ];
}

/** The steps a customer follows, in order. */
export const QUICKSTART = [
  {
    step: "1",
    title: "Create an account",
    body: "Sign up with your email. Add funds from the dashboard once you are in — the API spends the same wallet the panel does.",
    cta: { label: "Create an account", href: "/register/" },
  },
  {
    step: "2",
    title: "Generate an API key",
    body: "Open Account → API keys, name the key after the tool that will use it and press Generate. The key is shown once, so copy it straight into your server's environment.",
    cta: { label: "Open your account", href: "/dashboard/account/" },
  },
  {
    step: "3",
    title: "Make your first call",
    body: "Send a request with action=services and your key. You get back every service you can order, with the ID, the price and the limits.",
    cta: { label: "See the endpoints", href: "#services" },
  },
];

/** The house rules that keep an integration healthy. */
export const BEST_PRACTICES = [
  "Store the key in an environment variable on your server, never in your source code.",
  "Give every key a name that says what uses it, so you can revoke one without guessing.",
  "Cache the service list instead of requesting it on every order.",
  "Poll order status at reasonable intervals; use the multiple-status endpoint for batches.",
  "If a request times out, check the order status before sending the same order again, to avoid duplicates.",
  "Validate quantity against the service `min` and `max` before sending.",
];

/** The questions people ask before their first order. */
export const API_FAQ = [
  {
    question: "Where do I find my API key?",
    answer:
      "Log in, open Account and switch to the API keys tab. Generate a key there and copy it — it is shown once and never again. Keep it in an environment variable on your server.",
  },
  {
    question: "Can I use one key for several tools?",
    answer:
      "Yes, and we recommend it. Generate one key per tool — a cron script, a reseller panel, a bot — and revoke them one at a time if one leaks.",
  },
  {
    question: "Is there a rate limit?",
    answer:
      "The quote endpoint accepts 60 requests per minute, and creating a deposit is capped at 10 because each one is reviewed by a human. Cache the service list, batch your status calls and back off if you receive a throttling response.",
  },
  {
    question: "How do I avoid duplicate orders?",
    answer:
      "If a request times out, do not resend it straight away. Call the order status endpoint, or check your order list, to see whether the order was created first. Store the order ID as soon as it comes back.",
  },
  {
    question: "Can I test without spending money?",
    answer:
      "There is no sandbox. The cheapest safe test is a single small order on the lowest-minimum service, placed from your server with the key held in an environment variable.",
  },
  {
    question: "Who do I contact for API help?",
    answer:
      "Send your request, the endpoint and the order ID to the support team and we will help you trace it. Never paste your API key into a support ticket.",
  },
];

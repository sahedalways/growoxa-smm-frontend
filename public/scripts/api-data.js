window.API_PAGE_DATA = {
        config: {
          // Base URL of the real panel API. The page overwrites this with the
          // live address the server knows; the value here is the fallback.
          API_BASE_URL: 'https://panel.example.com/api',
          API_VERSION: 'v1',
          HTTP_METHOD: 'POST',
          CONTENT_TYPE: 'application/x-www-form-urlencoded',
          // Shown in the parameters table. Never a real key.
          API_KEY_PLACEHOLDER: 'YOUR_API_KEY',
          // Environment variable used by the PHP / Python / Node.js examples.
          API_KEY_ENV_VAR: 'GROWOXA_API_KEY',
          // Maximum order IDs accepted by `action=status` with the `orders` parameter.
          MAX_ORDERS_PER_STATUS_REQUEST: 100,
          // The quote endpoint accepts 60 a minute; creating a deposit is
          // capped at 10 because each one is reviewed by a human.
          RATE_LIMIT: '60 requests per minute',
          SANDBOX_MODE:
            'There is no sandbox. The cheapest safe test is one small order on the lowest-minimum service, placed from your server with the key held in an environment variable.',
          RELEASE_DATE: '22 October 2026',
          LOGIN_URL: '/login/',
          REGISTER_URL: '/register/',
          CONTACT_URL: '/contact/',
          // Where the customer generates and revokes their keys.
          ACCOUNT_URL: '/dashboard/account/',
          DOCS_URL: '/api/docs/'
        },

        audiences: [
          {
            icon: 'pg-audience-reseller',
            title: 'Resellers',
            copy: 'Plug Growoxa services straight into your own panel and keep your margin under your control.'
          },
          {
            icon: 'pg-audience-agency',
            title: 'Agencies',
            copy: 'Automate orders for several client campaigns at once and report on every one from a single place.'
          },
          {
            icon: 'pg-audience-developer',
            title: 'Developers',
            copy: 'Build tools, bots and dashboards on top of endpoints that behave the same way every time.'
          }
        ],

        faq: [
          {
            question: 'Where do I find my API key?',
            answer: 'Log in, open **Account** and switch to the **API keys** tab. Generate a key there, copy it — it is shown once and never again — and store it in an environment variable on your server.'
          },
          {
            question: 'Is there a rate limit?',
            answer:
              'Yes — the quote endpoint accepts 60 requests per minute, and creating a deposit is capped at 10 because each one is reviewed by a human. Cache the service list, batch your status calls with the multiple-orders endpoint and back off if you receive a throttling response.'
          },
          {
            question: 'How do I avoid duplicate orders?',
            answer: 'If a request times out, do not resend it straight away. Call the order status endpoint, or check your order list, to see whether the order was created first. Store the order ID as soon as it comes back so a retry can never create a second order for the same job.'
          },
          {
            question: 'Can I test without spending money?',
            answer:
              'There is no sandbox or test mode. The cheapest safe test is a single small order on the lowest-minimum service, placed from your server with your key held in an environment variable.'
          },
          {
            question: 'Who do I contact for API help?',
            answer: 'Send your request, the endpoint and the order ID to the support team and we will help you trace it. Never paste your API key into a support ticket. [[Contact support|/contact/]]'
          }
        ],

        sections: [
          {
            id: 'getting-started',
            label: 'Getting started',
            eyebrow: 'GETTING STARTED',
            title: 'Everything you need to make a call.',
            blocks: [
              {
                type: 'api-info'
              },
              {
                type: 'keycard'
              }
            ]
          },

          {
            id: 'services',
            label: 'Service list',
            eyebrow: 'ENDPOINT',
            title: 'Service list',
            blocks: [
              {
                type: 'endpoint',
                action: 'services',
                method: 'POST',
                title: 'Service list',
                description: 'Returns every service available on your account, with the ID you use when placing an order.',
                params: [
                  { name: 'key', type: 'string', required: true, description: 'Your API key, shown as `YOUR_API_KEY` in these docs. Read it from an environment variable on your server.' },
                  { name: 'action', type: 'string', required: true, description: 'Must be `services`.' }
                ],
                fields: { action: 'services' },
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
                responseFields: [
                  { name: 'service', description: 'Service ID. Send this in the `service` parameter when you place an order.' },
                  { name: 'name', description: 'Human-readable service name, as shown on the panel.' },
                  { name: 'type', description: 'Service type — decides which extra fields an order needs (`Default`, `Drip Feed`, `Custom Comments`, `Mentions`, `Poll`, …).' },
                  { name: 'category', description: 'Category and platform the service belongs to.' },
                  { name: 'rate', description: 'Price per unit, as a string. The total is `rate` × `quantity`.' },
                  { name: 'min', description: 'Minimum quantity for one order.' },
                  { name: 'max', description: 'Maximum quantity for one order.' },
                  { name: 'refill', description: 'Whether the service supports refills.' },
                  { name: 'cancel', description: 'Whether the service can be cancelled through the API.' }
                ],
                notes: [
                  'Example response only — the services, IDs, rates and limits on your account will differ.',
                  'Cache this list on your server and refresh it on a schedule (for example every few hours) instead of requesting it before every order.',
                  'The `type` value tells you which optional fields an order needs. Check it before you send `runs`, `interval`, `comments`, `usernames` or `answer_number`.'
                ]
              }
            ]
          },

          {
            id: 'add-order',
            label: 'Add order',
            eyebrow: 'ENDPOINT',
            title: 'Add order',
            blocks: [
              {
                type: 'endpoint',
                action: 'add',
                method: 'POST',
                title: 'Add order',
                description: 'Creates a new order and returns the order ID you use to track it.',
                params: [
                  { name: 'key', type: 'string', required: true, description: 'Your API key, shown as `YOUR_API_KEY` in these docs. Read it from an environment variable on your server.' },
                  { name: 'action', type: 'string', required: true, description: 'Must be `add`.' },
                  { name: 'service', type: 'integer', required: true, description: 'Service ID from the service list.' },
                  { name: 'link', type: 'string', required: true, description: 'The page or profile the service should be delivered to.' },
                  { name: 'quantity', type: 'integer', required: true, description: 'Amount to order, within the service `min` and `max`.' },
                  { name: 'runs', type: 'integer', required: false, description: 'Number of separate deliveries. Required for **Drip Feed** service types.' },
                  { name: 'interval', type: 'integer', required: false, description: 'Minutes between deliveries. Required for **Drip Feed** service types.' },
                  { name: 'comments', type: 'string', required: false, description: 'Custom comments, one per line. Required for **Custom Comments** service types.' },
                  { name: 'usernames', type: 'string', required: false, description: 'Usernames, one per line. Required for **Mentions** service types.' },
                  { name: 'answer_number', type: 'integer', required: false, description: 'Poll answer number. Required for **Poll** service types.' }
                ],
                fields: { action: 'add', service: 1, link: 'https://instagram.com/p/CwXyZ12345/', quantity: 1000 },
                response: '{ "order": 23501 }',
                notes: [
                  'Example response only — `order` is an illustrative sample ID.',
                  'Only `key`, `action`, `service`, `link` and `quantity` are always required. Which extra fields you must send depends on the service `type` shown in the service list.',
                  'Validate `quantity` against the service `min` and `max` before sending, so the call never fails on limits.',
                  'If the request times out, check the order status or your order list before sending it again so you do not create a duplicate.'
                ]
              }
            ]
          },

          {
            id: 'order-status',
            label: 'Order status',
            eyebrow: 'ENDPOINT',
            title: 'Order status',
            blocks: [
              {
                type: 'endpoint',
                action: 'status',
                method: 'POST',
                title: 'Order status',
                description: 'Returns the charge, progress and current status of one order.',
                params: [
                  { name: 'key', type: 'string', required: true, description: 'Your API key, shown as `YOUR_API_KEY` in these docs. Read it from an environment variable on your server.' },
                  { name: 'action', type: 'string', required: true, description: 'Must be `status`.' },
                  { name: 'order', type: 'integer', required: true, description: 'The order ID returned by `action=add`.' }
                ],
                fields: { action: 'status', order: 23501 },
                response: `{
  "charge": "0.90",
  "start_count": "120",
  "status": "In progress",
  "remains": "880",
  "currency": "USD"
}`,
                responseFields: [
                  { name: 'charge', description: 'Amount deducted for this order, as a string.' },
                  { name: 'start_count', description: 'Count on the link when the order started.' },
                  { name: 'status', description: 'One of the order statuses — see **Order statuses** below.' },
                  { name: 'remains', description: 'Amount still to be delivered. `0` usually means the order is finished.' },
                  { name: 'currency', description: 'Currency the charge is quoted in.' }
                ],
                notes: [
                  'Example response only — values above are illustrative sample data.',
                  'Poll at a reasonable interval. For batches, use the multiple-orders status endpoint instead of one call per order.'
                ]
              }
            ]
          },

          {
            id: 'multiple-orders-status',
            label: 'Multiple orders status',
            eyebrow: 'ENDPOINT',
            title: 'Multiple orders status',
            blocks: [
              {
                type: 'endpoint',
                action: 'status',
                method: 'POST',
                title: 'Multiple orders status',
                description: 'Returns the status of up to 100 orders in one call, keyed by order ID.',
                params: [
                  { name: 'key', type: 'string', required: true, description: 'Your API key, shown as `YOUR_API_KEY` in these docs. Read it from an environment variable on your server.' },
                  { name: 'action', type: 'string', required: true, description: 'Must be `status`.' },
                  { name: 'orders', type: 'string', required: true, description: 'Up to **100** order IDs, comma separated with no spaces.' }
                ],
                fields: { action: 'status', orders: '23501,23502,23503' },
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
                  'Example response only — including one order that returns an error, so you can see the shape.',
                  'Send the IDs as one comma-separated string, not as an array parameter.',
                  'Always handle a per-order `error` key: one bad ID must not break your whole batch.',
                  'The endpoint accepts up to 100 order IDs in one call. Split larger batches rather than sending them all at once.'
                ]
              }
            ]
          },

          {
            id: 'create-refill',
            label: 'Create refill',
            eyebrow: 'ENDPOINT',
            title: 'Create refill',
            blocks: [
              {
                type: 'endpoint',
                action: 'refill',
                method: 'POST',
                title: 'Create refill',
                description: 'Requests a refill for one order, or for several orders at once.',
                params: [
                  { name: 'key', type: 'string', required: true, description: 'Your API key, shown as `YOUR_API_KEY` in these docs. Read it from an environment variable on your server.' },
                  { name: 'action', type: 'string', required: true, description: 'Must be `refill`.' },
                  { name: 'order', type: 'integer', required: false, description: 'Order ID to refill. Required for a single refill.' },
                  { name: 'orders', type: 'string', required: false, description: 'Order IDs, comma separated. Required for a bulk refill.' }
                ],
                fields: { action: 'refill', order: 23501 },
                response: '{ "refill": 1 }',
                moreExamples: [
                  {
                    title: 'Bulk refill',
                    fields: { action: 'refill', orders: '23501,23502,23503' },
                    response: `[
  { "refill": 1 },
  { "refill": 2 },
  { "order": 23503, "error": "Refill not available" }
]`
                  }
                ],
                notes: [
                  'Example response only — `refill` is an illustrative sample ID.',
                  'Send either `order` or `orders`, not both.',
                  'Only services with `refill: true` in the service list can be refilled, and only inside their refill window.',
                  'A bulk refill answers with one row per order, each carrying its own `status` and `error`.'
                ]
              }
            ]
          },

          {
            id: 'refill-status',
            label: 'Refill status',
            eyebrow: 'ENDPOINT',
            title: 'Refill status',
            blocks: [
              {
                type: 'endpoint',
                action: 'refill_status',
                method: 'POST',
                title: 'Refill status',
                description: 'Checks the status of one refill, or of several refills at once.',
                params: [
                  { name: 'key', type: 'string', required: true, description: 'Your API key, shown as `YOUR_API_KEY` in these docs. Read it from an environment variable on your server.' },
                  { name: 'action', type: 'string', required: true, description: 'Must be `refill_status`.' },
                  { name: 'refill', type: 'integer', required: false, description: 'Refill ID returned by `action=refill`. Required for a single lookup.' },
                  { name: 'refills', type: 'string', required: false, description: 'Refill IDs, comma separated. Use for a bulk lookup.' }
                ],
                fields: { action: 'refill_status', refill: 1 },
                response: '{ "status": "Completed" }',
                moreExamples: [
                  {
                    title: 'Bulk refill status',
                    fields: { action: 'refill_status', refills: '1,2' },
                    response: `{
  "1": { "status": "Completed" },
  "2": { "status": "Pending" },
  "3": { "error": "Refill not found" }
}`
                  }
                ],
                notes: [
                  'Example response only — statuses above are illustrative sample data.',
                  'The statuses below are the ones the panel actually returns, in the order a refill moves through them.',
                  'Poll refills far less often than orders; a refill usually takes much longer to resolve.'
                ]
              }
            ]
          },

          {
            id: 'cancel-orders',
            label: 'Cancel orders',
            eyebrow: 'ENDPOINT',
            title: 'Cancel orders',
            blocks: [
              {
                type: 'endpoint',
                action: 'cancel',
                method: 'POST',
                title: 'Cancel orders',
                description: 'Cancels one or more orders that are still cancellable.',
                params: [
                  { name: 'key', type: 'string', required: true, description: 'Your API key, shown as `YOUR_API_KEY` in these docs. Read it from an environment variable on your server.' },
                  { name: 'action', type: 'string', required: true, description: 'Must be `cancel`.' },
                  { name: 'orders', type: 'string', required: true, description: 'Order IDs to cancel, comma separated.' }
                ],
                fields: { action: 'cancel', orders: '23501,23502' },
                response: `[
  { "order": 23501, "cancel": 1 },
  { "order": 23502, "cancel": 1 }
]`,
                notes: [
                  'Example response only — IDs above are illustrative sample data.',
                  'Only services with `cancel: true` in the service list can be cancelled, and only while the order is still running.',
                  'Cancelling never refunds delivered quantity. Check the order status afterwards to confirm what stopped.'
                ]
              }
            ]
          },

          {
            id: 'balance',
            label: 'Balance',
            eyebrow: 'ENDPOINT',
            title: 'Balance',
            blocks: [
              {
                type: 'endpoint',
                action: 'balance',
                method: 'POST',
                title: 'Balance',
                description: 'Returns your current account balance and currency.',
                params: [
                  { name: 'key', type: 'string', required: true, description: 'Your API key, shown as `YOUR_API_KEY` in these docs. Read it from an environment variable on your server.' },
                  { name: 'action', type: 'string', required: true, description: 'Must be `balance`.' }
                ],
                fields: { action: 'balance' },
                response: '{ "balance": "100.84292", "currency": "USD" }',
                responseFields: [
                  { name: 'balance', description: 'Available balance, as a string. Parse it as a decimal, not as a float, if you do accounting with it.' },
                  { name: 'currency', description: 'Currency code the balance is held in.' }
                ],
                notes: [
                  'Example response only — the balance figure is illustrative sample data.',
                  'Check your balance before a batch of orders so you fail fast instead of part-way through a run.'
                ]
              }
            ]
          },

          {
            id: 'order-statuses',
            label: 'Order statuses',
            eyebrow: 'REFERENCE',
            title: 'Order statuses',
            blocks: [
              {
                type: 'prose',
                paragraphs: [
                  'The `status` field returned by the status endpoints uses the values below. Treat it as a display string first and a machine value second.'
                ]
              },
              {
                type: 'status-table',
                rows: [
                  { label: 'Pending', tone: 'amber', meaning: 'The order has been accepted and is waiting to start.' },
                  { label: 'In progress', tone: 'mint', meaning: 'The order is being delivered right now.' },
                  { label: 'Completed', tone: 'lime', meaning: 'The full quantity has been delivered.' },
                  { label: 'Partial', tone: 'violet', meaning: 'Only part of the order could be delivered; the remainder is usually refunded.' },
                  { label: 'Canceled', tone: 'error', meaning: 'The order was cancelled and will not continue.' },
                  { label: 'Refunded', tone: 'muted', meaning: 'The order was refunded because the provider could not deliver it.' },
                  { label: 'Failed', tone: 'muted', meaning: 'The order could not be started at all and was not charged.' }
                ]
              }
            ]
          },

          {
            id: 'errors',
            label: 'Errors',
            eyebrow: 'REFERENCE',
            title: 'Errors',
            blocks: [
              {
                type: 'prose',
                paragraphs: [
                  'Failed calls answer with a non-2xx status and a JSON object carrying an `error` key instead of the data you asked for. Handle it on every call.'
                ]
              },
              {
                type: 'table',
                caption: 'Common error responses',
                columns: ['Example response', 'Meaning', 'What to do'],
                rows: [
                  ['`{ "error": "Incorrect API key" }`', 'The `key` parameter is missing, wrong, or the key was regenerated.', 'Check the key stored on your server. Regenerate it if it may have leaked.'],
                  ['`{ "error": "Not enough funds on balance" }`', 'Your balance is lower than the cost of the order.', 'Add funds, then retry. Check the balance endpoint first.'],
                  ['`{ "error": "Incorrect service ID" }`', 'The `service` value is not in your service list.', 'Refresh the service list and use a current `service` ID.'],
                  ['`{ "error": "Incorrect link" }`', 'The `link` does not match the format the service expects.', 'Validate the URL against the service description before ordering.'],
                  ['`{ "error": "Quantity is less than the minimum" }`', 'The `quantity` is below the service `min`.', 'Clamp the quantity to the service range before sending.'],
                  ['`{ "error": "Quantity is more than the maximum" }`', 'The `quantity` is above the service `max`.', 'Split the order, or clamp it to the service range.'],
                  ['`{ "error": "Incorrect order ID" }`', 'The order does not exist on your account.', 'Check the ID you stored when the order was created.'],
                  ['`{ "error": "Refill not available" }`', 'The service has no refill, or the refill window has closed.', 'Only refill services with `refill: true`, inside the window.']
                ]
              },
              {
                type: 'callout',
                tone: 'info',
                title: 'Match on the code, not the wording',
                copy:
                  'The panel answers with the usual SMM panel wording. Match on the `code` field rather than the message text, so a rewording never breaks your integration.'
              }
            ]
          },

          {
            id: 'best-practices',
            label: 'Best practices & limits',
            eyebrow: 'REFERENCE',
            title: 'Best practices & limits',
            blocks: [
              {
                type: 'checklist',
                items: [
                  'Cache the service list instead of requesting it on every order.',
                  'Poll order status at reasonable intervals; use the multiple-status endpoint for batches.',
                  'If a request times out, check the order status or your order list before sending the same order again, to avoid duplicates.',
                  'Validate quantity, minimum and maximum before sending.',
                  'Store your key in an environment variable on your server.'
                ]
              },
              {
                type: 'callout',
                tone: 'info',
                title: 'Rate limits',
                copy:
                  'Quote requests are limited to 60 per minute and creating a deposit to 10 per minute. Space out your polling, batch your status calls and back off if you are throttled.'
              }
            ]
          },

          {
            id: 'changelog',
            label: 'Changelog',
            eyebrow: 'CHANGELOG',
            title: 'Changelog',
            blocks: [
              {
                type: 'timeline',
                items: [
                  {
                    version: 'v1',
                    date: '22 October 2026',
                    title: 'Initial public API',
                    copy: 'Service list, add order, order status, multiple orders status, refills, cancel and balance — following the common SMM panel API format.'
                  },
                  {
                    version: 'Next',
                    date: 'Coming soon',
                    title: 'Planned',
                    copy: 'Webhooks for order updates and a single endpoint for deposit quotes across every payment method.'
                  }
                ]
              },
              {
                type: 'callout',
                tone: 'info',
                title: 'Versioning',
                copy: 'Breaking changes will ship under a new version in the base URL. Additive changes — new fields in a response, new optional parameters — can ship at any time, so parse responses defensively.'
              }
            ]
          }
        ]
      };

/* The page injects the live panel address and support address before these
   scripts run. They win over the fallbacks above, so the docs never point
   at a domain that is not serving. */
if (window.GROWOXA_SITE && window.GROWOXA_SITE.apiBaseUrl) {
  window.API_PAGE_DATA.config.API_BASE_URL = window.GROWOXA_SITE.apiBaseUrl;
}

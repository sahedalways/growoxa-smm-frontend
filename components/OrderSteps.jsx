import Image from "next/image";

const STEPS = [
  {
    number: "01",
    side: "step-card--left",
    title: "Create your account",
    copy: "Sign up in seconds — no setup fee, no commitments. Your dashboard opens straight away, with everything on one screen.",
    action: "Start free",
    icon: "/assets/step-icons/step-1-account-3d.webp",
  },
  {
    number: "02",
    side: "step-card--right",
    title: "Add funds securely",
    copy: "Top up your balance with bKash, Nagad or crypto. You only add what you plan to spend, and orders start the moment the payment lands.",
    action: "Flexible options",
    icon: "/assets/step-icons/step-2-funds-3d.webp",
  },
  {
    number: "03",
    side: "step-card--left",
    title: "Choose a service",
    copy: "Browse the catalog for your platform and check the service details — start time, average delivery time, order limits, refill terms and the rate per 1,000 are all listed before you order.",
    action: "1,200+ choices",
    icon: "/assets/step-icons/step-3-service-3d.webp",
  },
  {
    number: "04",
    side: "step-card--right",
    title: "Place your order",
    copy: "Add your link, confirm the quantity, and follow the order from your dashboard as the status moves along.",
    action: "That's it",
    icon: "/assets/step-icons/step-4-order-3d.webp",
    complete: true,
  },
];

export default function OrderSteps() {
  return (
    <div className="step-timeline-wrap relative mt-12">
      <div className="step-line" aria-hidden="true">
        <span id="step-line-fill" />
      </div>
      <ol
        id="step-timeline"
        className="step-timeline grid"
        aria-label="Four steps to place an order"
      >
        {STEPS.map((step) => (
          <li key={step.number} className={`step-card ${step.side}`}>
            <span className="step-number" aria-hidden="true">
              {step.number}
            </span>
            <div className="step-content premium-card rounded-2xl border border-white/[0.07] bg-[#0b1711] p-5 sm:p-6">
              <div className="step-title-row">
                <span className="shrink-0 flex items-center justify-center">
                  <Image
                    src={step.icon}
                    alt=""
                    aria-hidden="true"
                    className="h-14 w-14 object-contain drop-shadow-[0_8px_20px_rgba(71,223,160,0.2)] sm:h-16 sm:w-16"
                    width={64}
                    height={64}
                    quality={90}
                  />
                </span>
                <h3 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
                  {step.title}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                {step.copy}
              </p>
              <span className="step-action mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-mint sm:text-[13px]">
                {step.action}
                {step.complete ? (
                  <span aria-hidden="true">✓</span>
                ) : (
                  <svg
                    className="h-4 w-4"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 10h12m-5-5 5 5-5 5"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </span>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

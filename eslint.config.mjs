import coreWebVitals from "eslint-config-next/core-web-vitals";

/** @type {import("eslint").Linter.Config[]} */
const eslintConfig = [
  {
    ignores: [
      ".next/**",
      "out/**",
      "node_modules/**",
      "playwright-report/**",
      "test-results/**",
      "public/styles.css",
    ],
  },
  // Next 16 ships flat configs directly. Nothing here relaxes a Next rule;
  // `@next/next/no-html-link-for-pages` stays on, which is what reports anchors
  // that still bypass client-side navigation.
  ...coreWebVitals,
];

export default eslintConfig;

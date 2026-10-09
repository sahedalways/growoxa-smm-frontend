# PulseGrow — Premium Overlay Layer

## Changes

- **4.0 API documentation page (`/api/`):** New page documenting the SMM panel API v2 endpoints for resellers, agencies and developers. Reuses every home-page token, component and motion value. Includes the hero with a real HTML/CSS code window, a four-card quick-facts strip with a copyable base URL, and a two-column docs layout: sticky sidebar with scroll-spy, a moving active indicator and a section filter, plus 14 content sections. Eight endpoint cards share one reusable component (method badge, parameters table, cURL/PHP/Python/Node.js tabs with ARIA keyboard support and a shared language choice, example response and notes), followed by order-status and error reference tables, a best-practices checklist and a changelog timeline. Added an API key card in its logged-out state (masked, no fake key), a "who is it for" row, five FAQs and the shared CTA banner. Minimal custom syntax highlighter reuses the existing `.syntax-*` palette; copy buttons announce state to screen readers. Five new assets: `pulsegrow-api-hero.png`, `pulsegrow-api-flow.svg`, `pulsegrow-api-key.svg`, `pulsegrow-api-audiences.svg` (icon sprite) and `og-api.png`. **API** was added to the navbar and footer of every page. Backend-dependent values live in one `API_PAGE_DATA.config` object; no live API is called.
- **3.14 Final CTA:** Expanded the closing callout with clearer campaign benefits and a custom, optimized glass-dashboard illustration; rebalanced the panel into a responsive copy-and-art layout.
- **3.13 How it works:** Rebuilt the four order steps as a responsive vertical timeline with alternating desktop cards, a single-rail mobile layout, circular milestones, and scroll-filled progress.
- **3.12 Growth journal:** Replaced CSS-only blog thumbnails with three optimized WebP campaign, reseller-workflow, and social-metrics images. Added a section intro and fuller article summaries, with aligned card layouts and accessible image treatment.
- **3.11 Services showcase:** Reworked the platform selector into a polished 12-platform switcher with a crisp active state, animated icon feedback, and accessible keyboard focus. Added a live example-rate panel with a hand-built animated growth chart, staggered service cards, platform-specific rates, and a contextual pricing link; animations respect reduced-motion preferences.
- **3.1 Hero:** Replaced the dashboard screenshot with an abstract emerald-glass growth illustration, retaining the separate live **Orders today** overlay. Added a campaign-launch SVG motif (paper plane, engagement bubbles, and a pulsing route), animated analytics badge glyph, and gentle artwork float.
- **3.2 Cards:** Added distinct low-contrast, category-matched backgrounds for service, feature, process, review, blog, and FAQ cards. Pointer-triggered hover treatments were later removed; keyboard focus styling remains.
- **3.3 Section depth:** Added four `aria-hidden` ghost headings with small scroll parallax offsets.
- **3.4 Payments:** Replaced the static strip with an inline-SVG dotted map, decorative location markers and neutral badges, plus one two-row payment marquee moving in opposite directions.
- **3.5 Reviews:** Added one two-row desktop review marquee with hover/focus pause; retained the existing small-screen carousel and controls.
- **3.6 Timeline:** Added active-step pulses and a scroll-filled progress line.
- **3.7 Service picker:** Added keyboard-operable platform tabs with click, arrow-key, Home/End navigation and an updating example-rate panel; expanded to 12 platform options in the latest pass.
- **3.8 Footer:** Added an oversized, low-contrast PulseGrow wordmark without changing the existing logo lockup.
- **3.9 Stats strip:** Replaced the per-cell patterns with a unified deep-green gradient, soft mint glow, and restrained inset/shadow depth.
- **3.10 Platform browser:** Expanded the picker to 12 responsive platform tabs with monochrome inline glyphs, a dynamic detail/rates panel, and click plus arrow/Home/End keyboard support. Added an original emerald-green image-and-copy CTA beneath it; reference colors/artwork were not reused.
- **Finishing touches:** Added a once-per-session hero intro, rolling stat digits, motion tokens, and hidden-tab pause behavior. Pointer-triggered visual hover effects were removed while keyboard focus styling and marquee pause behavior remain. Existing mobile menu, account modal, pricing/search/calculator, API copy/tabs, FAQ, newsletter, and other interactions remain in place.

## Baseline and verification

- The referenced `UI_IMPROVEMENT_BRIEF.md` was not in the workspace; implementation proceeded using the existing UI work as the P0 baseline, as authorized.
- `npm run build:css` completed; `node --check app.js` passed; static HTML checks found no duplicate IDs or broken in-page links. The hero image returns HTTP 200.
- No items from sections 3.1–3.8 were skipped. Browser-based visual review, 375px overflow testing, reduced-motion interaction testing, console/layout-shift checks, and a performance trace were not available in this workspace and still need a browser QA pass.

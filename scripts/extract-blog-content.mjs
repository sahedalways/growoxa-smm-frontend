/**
 * Extracts the blog posts that are hardcoded in the marketing pages and
 * writes them as JSON, ready to be seeded into the Laravel backend.
 *
 * Run: node scripts/extract-blog-content.mjs
 */
import { chromium } from "playwright";
import { writeFile } from "node:fs/promises";

const BASE = process.env.BLOG_BASE_URL || "http://localhost:3000";

const SLUGS = [
  "planning-video-launch-week-checklist",
  "repeatable-short-form-content-rhythm",
  "plan-instagram-campaign",
  "simple-profitable-reseller-workflow",
  "meaningful-metrics-audience-growth",
  "clear-service-descriptions-clients-trust",
];

/** The listing page holds the card art and the tag; the post page the body. */
const CARD = {
  "planning-video-launch-week-checklist": {
    excerpt:
      "A calm, day-by-day plan for release week: what to prepare, when to post, and how to keep momentum after launch day.",
    image: "/assets/blog/pulsegrow-blog-youtube-launch.png",
    alt: "Illustration of a video player with a play button, a launch-week calendar and a rising views chart.",
    category: "Social strategy",
    kind: "Guide",
    readingTime: 5,
  },
  "repeatable-short-form-content-rhythm": {
    excerpt:
      "Batch ideas, film in focused sessions, and publish on a steady rhythm you can actually keep up with.",
    image: "/assets/blog/pulsegrow-blog-tiktok-rhythm.png",
    alt: "Illustration of a vertical phone screen with a short-video timeline and a repeating schedule loop.",
    category: "Social strategy",
    kind: "Guide",
    readingTime: 5,
  },
  "plan-instagram-campaign": {
    excerpt:
      "Set a clear objective, build a realistic posting rhythm, and use simple checkpoints to learn what resonates with your audience.",
    image: "/assets/blog/pulsegrow-blog-instagram-campaign.png",
    alt: "Illustration of a phone with a photo grid and planning calendar, floating heart icons and a checklist card.",
    category: "Instagram Growth",
    kind: "Guide",
    readingTime: 6,
  },
  "simple-profitable-reseller-workflow": {
    excerpt:
      "Shape a reliable offer with predictable margins, a repeatable order flow, and clear tracking for every client request.",
    image: "/assets/blog/pulsegrow-blog-reseller-workflow.png",
    alt: "Illustration of a workflow diagram with request, order, tracking and delivery stages plus a dashboard card.",
    category: "For resellers",
    kind: "Playbook",
    readingTime: 4,
  },
  "meaningful-metrics-audience-growth": {
    excerpt:
      "Look beyond vanity counts with a simple scorecard for reach, saves, engagement, and signals of lasting audience growth.",
    image: "/assets/blog/pulsegrow-blog-metrics.png",
    alt: "Illustration of an analytics scorecard dashboard with charts trending upward.",
    category: "Social strategy",
    kind: "Insights",
    readingTime: 5,
  },
  "clear-service-descriptions-clients-trust": {
    excerpt:
      "Say what clients get, how delivery works, and what happens next — in words they understand at a glance.",
    image: "/assets/blog/pulsegrow-blog-service-descriptions.png",
    alt: "Illustration of a clean service card with checklist lines, a pricing tag and a speech bubble.",
    category: "For resellers",
    kind: "Playbook",
    readingTime: 4,
  },
};

const browser = await chromium.launch();
const page = await browser.newPage();

const posts = [];

for (const slug of SLUGS) {
  await page.goto(`${BASE}/blog/${slug}/`, { waitUntil: "networkidle" });

  const data = await page.evaluate(() => {
    const body = document.querySelector(".article-body");
    const header = document.querySelector("article header");
    const h1 = document.getElementById("article-title");
    const time = header?.querySelector("time");
    const spans = Array.from(header?.querySelectorAll("span") || []).map((s) =>
      s.textContent.trim(),
    );
    const avatar = header?.querySelector("img")?.getAttribute("src") || "";

    // Every heading in the body gets an id so the table of contents can
    // link to it, the same way the backend stores them.
    const toc = [];
    for (const heading of body?.querySelectorAll("h2, h3") || []) {
      if (!heading.id) {
        heading.id = heading.textContent
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "");
      }
      toc.push({
        id: heading.id,
        text: heading.textContent.trim(),
        level: heading.tagName === "H2" ? 2 : 3,
      });
    }

    // Images inside the body point at the marketing assets; the backend
    // stores the plain path, not the optimiser's URL.
    const clean = (html) =>
      html
        .replace(/src="\/_next\/image\?url=([^&"]*)[^"]*"/g, "src=\"$1\"")
        .replace(/&amp;/g, "&")
        // JSX leaves comment markers between adjacent text nodes.
        .replace(/<!--\s*-->/g, "");

    return {
      title: h1?.textContent.trim() || "",
      summary: document
        .querySelector('meta[name="description"]')
        ?.getAttribute("content") || "",
      bodyHTML: clean(body?.innerHTML || ""),
      toc,
      kind: spans.find((t) => /^(Guide|Playbook|Insights|Checklist)$/.test(t)) || "Guide",
      author: spans.find((t) => t === "Growoxa Team") || "Growoxa Team",
      authorAvatar: decodeURIComponent(
        avatar.match(/[?&]url=([^&"]*)/)?.[1] ||
          avatar.match(/src="([^"]*)"/)?.[1] ||
          "",
      ),
      publishedAt: time?.getAttribute("datetime") || null,
    };
  });

  const card = CARD[slug];

  posts.push({
    slug,
    title: data.title,
    summary:
      card.excerpt ||
      data.summary ||
      "",
    content: data.bodyHTML,
    table_of_contents: data.toc,
    featured_image: card.image,
    featured_image_alt: card.alt,
    category: card.category,
    kind: card.kind,
    reading_time: card.readingTime,
    author: data.author,
    author_avatar: data.authorAvatar,
    published_at: data.publishedAt,
  });

  console.log(
    `  ${slug}: ${data.title} (${data.bodyHTML.length} chars, ${data.toc.length} headings)`,
  );
}

await browser.close();
await writeFile(
  new URL("../blog-posts.seed.json", import.meta.url),
  JSON.stringify(posts, null, 2),
  "utf8",
);
console.log(`\nWrote ${posts.length} posts to blog-posts.seed.json`);

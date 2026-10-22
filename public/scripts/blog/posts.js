/* Growoxa Blog: single source of truth for article metadata.
   Mirrors the project's page-data convention (see window.API_PAGE_DATA).
   Detail pages embed their own content statically for SEO; this module powers
   the listing page (filtering, search incl. tags, counts) and stays CMS-ready:
   each entry maps 1:1 to a future CMS record or Markdown front-matter block. */
function initBlogPosts() {
  const POSTS = [
    {
      slug: "planning-video-launch-week-checklist",
      title: "Planning a video launch week: a simple checklist",
      excerpt:
        "A calm, day-by-day plan for release week: what to prepare, when to post, and how to keep momentum after launch day.",
      category: "Social strategy",
      format: "Guide",
      readTime: 5,
      datePublished: "2026-10-06",
      dateLabel: "Oct 6, 2026",
      author: "Growoxa Team",
      coverImage: "/assets/blog/pulsegrow-blog-youtube-launch.png",
      coverAlt:
        "Illustration of a video player with a play button, a launch-week calendar and a rising views chart.",
      tags: ["youtube", "video", "launch", "campaign-planning"],
      featured: true,
    },
    {
      slug: "repeatable-short-form-content-rhythm",
      title: "Building a repeatable short-form content rhythm",
      excerpt:
        "Batch ideas, film in focused sessions, and publish on a steady rhythm you can actually keep up with.",
      category: "Social strategy",
      format: "Guide",
      readTime: 5,
      datePublished: "2026-09-29",
      dateLabel: "Sep 29, 2026",
      author: "Growoxa Team",
      coverImage: "/assets/blog/pulsegrow-blog-tiktok-rhythm.png",
      coverAlt:
        "Illustration of a vertical phone screen with a short-video timeline and a repeating schedule loop.",
      tags: ["tiktok", "short-form-video", "content-calendar", "consistency"],
      featured: false,
    },
    {
      slug: "plan-instagram-campaign",
      title: "A better way to plan your next Instagram campaign",
      excerpt:
        "Set a clear objective, build a realistic posting rhythm, and use simple checkpoints to learn what resonates with your audience.",
      category: "Instagram Growth",
      format: "Guide",
      readTime: 6,
      datePublished: "2026-09-22",
      dateLabel: "Sep 22, 2026",
      author: "Growoxa Team",
      coverImage: "/assets/blog/pulsegrow-blog-instagram-campaign.png",
      coverAlt:
        "Illustration of a phone with a photo grid and planning calendar, floating heart icons and a checklist card.",
      tags: [
        "instagram",
        "campaign-planning",
        "content-calendar",
        "engagement",
      ],
      featured: false,
    },
    {
      slug: "simple-profitable-reseller-workflow",
      title: "How to build a simple, profitable reseller workflow",
      excerpt:
        "Shape a reliable offer with predictable margins, a repeatable order flow, and clear tracking for every client request.",
      category: "For resellers",
      format: "Playbook",
      readTime: 4,
      datePublished: "2026-09-15",
      dateLabel: "Sep 15, 2026",
      author: "Growoxa Team",
      coverImage: "/assets/blog/pulsegrow-blog-reseller-workflow.png",
      coverAlt:
        "Illustration of a workflow diagram with request, order, tracking and delivery stages plus a dashboard card.",
      tags: ["reseller", "workflow", "pricing", "clients"],
      featured: false,
    },
    {
      slug: "meaningful-metrics-audience-growth",
      title: "Meaningful metrics to watch as your audience grows",
      excerpt:
        "Look beyond vanity counts with a simple scorecard for reach, saves, engagement, and signals of lasting audience growth.",
      category: "Social strategy",
      format: "Insights",
      readTime: 5,
      datePublished: "2026-09-08",
      dateLabel: "Sep 8, 2026",
      author: "Growoxa Team",
      coverImage: "/assets/blog/pulsegrow-blog-metrics.png",
      coverAlt:
        "Illustration of an analytics scorecard dashboard with charts trending upward.",
      tags: ["analytics", "metrics", "engagement", "reporting"],
      featured: false,
    },
    {
      slug: "clear-service-descriptions-clients-trust",
      title: "How to write clear service descriptions your clients trust",
      excerpt:
        "Say what clients get, how delivery works, and what happens next — in words they understand at a glance.",
      category: "For resellers",
      format: "Playbook",
      readTime: 4,
      datePublished: "2026-09-01",
      dateLabel: "Sep 1, 2026",
      author: "Growoxa Team",
      coverImage: "/assets/blog/pulsegrow-blog-service-descriptions.png",
      coverAlt:
        "Illustration of a clean service card with checklist lines, a pricing tag and a speech bubble.",
      tags: ["reseller", "service-descriptions", "trust", "clients"],
      featured: false,
    },
  ];

  const CATEGORIES = [
    "All",
    "Instagram Growth",
    "For resellers",
    "Social strategy",
  ];

  const bySlug = (slug) => POSTS.find((post) => post.slug === slug);

  window.BLOG_POSTS = Object.freeze({
    posts: POSTS,
    categories: CATEGORIES,
    bySlug,
    urlFor: (slug) => `/blog/${slug}/`,
  });
}

/* Route-aware bootstrap: next/link reuses the document, so this script
   registers its initializer with the shared interaction runtime instead of
   running exactly once at evaluation time. A classic full document load still
   runs it directly. */
(function registerWithRuntime() {
  const source = document.currentScript ? document.currentScript.src : null;
  if (source && window.__siteRuntime)
    window.__siteRuntime.register(source, initBlogPosts);
  else if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", initBlogPosts, {
      once: true,
    });
  else initBlogPosts();
})();

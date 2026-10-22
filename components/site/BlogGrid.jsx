"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const PLACEHOLDER_IMAGE = "/assets/blog/pulsegrow-blog-metrics.png";

/** "2026-09-22" → "22 Sep 2026". */
function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/**
 * The blog directory, rendered from the panel's catalogue.
 *
 * The cards used to be hardcoded in the page; they now come from
 * /api/blogs, so a post written in the admin shows up here — with its own
 * image, category, author and reading time — without a redeploy. The topic
 * chips and the search box are driven by the same list.
 */
export default function BlogGrid() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    let cancelled = false;

    fetch("/api/blogs?per_page=12", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (cancelled) return;
        const rows = Array.isArray(json?.data) ? json.data : [];
        setPosts(rows);
        setFailed(false);
      })
      .catch((error) => {
        console.error("Failed to fetch blog posts:", error);
        if (!cancelled) setFailed(true);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  /* The chips list the topics the catalogue actually has. */
  const categories = useMemo(() => {
    const found = new Map();
    for (const post of posts) {
      const name = post.relationships?.category?.attributes?.name;
      if (name) found.set(name, (found.get(name) || 0) + 1);
    }
    return ["All", ...Array.from(found.keys())];
  }, [posts]);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();

    return posts.filter((post) => {
      const { title, summary } = post.attributes;
      const postCategory = post.relationships?.category?.attributes?.name ?? "";
      const categoryMatch = category === "All" || postCategory === category;
      const termMatch =
        !term ||
        `${title} ${summary}`.toLowerCase().includes(term);
      return categoryMatch && termMatch;
    });
  }, [posts, search, category]);

  const count = loading
    ? ""
    : search || category !== "All"
      ? `Showing ${filtered.length} of ${posts.length} articles`
      : `${posts.length} article${posts.length === 1 ? "" : "s"}`;

  return (
    <>
      <div data-about-reveal className="mt-8 flex flex-col gap-5">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter articles by category"
        >
          {categories.map((name) => (
            <button
              key={name}
              type="button"
              className="filter-chip"
              data-filter-chip={name}
              aria-pressed={category === name}
              onClick={() => setCategory(name)}
            >
              {name}
            </button>
          ))}
        </div>

        <div className="max-w-md">
          <label className="pg-label" htmlFor="article-search">
            Search articles
          </label>
          <input
            className="pg-control"
            id="article-search"
            name="search"
            type="search"
            autoComplete="off"
            placeholder="Try “launch”, “reseller” or “metrics”…"
            aria-describedby="articles-count"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <p
          id="articles-count"
          className="text-[11px] text-muted"
          role="status"
          aria-live="polite"
        >
          {count}
        </p>
      </div>

      {loading ? (
        <div
          className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          aria-busy="true"
        >
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="blog-card-skeleton" />
          ))}
        </div>
      ) : (
        <>
          <div
            id="article-grid"
            className="mt-6 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filtered.map((post) => {
              const {
                title,
                slug,
                summary,
                featuredImage,
                readingTime,
                publishedAt,
              } = post.attributes;
              const postCategory =
                post.relationships?.category?.attributes?.name ?? "";
              const author = post.relationships?.author?.attributes?.name ?? "";
              const image = featuredImage || PLACEHOLDER_IMAGE;
              const published = formatDate(publishedAt);

              return (
                <Link
                  key={post.id}
                  href={`/blog/${slug}/`}
                  aria-label={`Read article: ${title}`}
                  className="blog-card soft-card group flex flex-col overflow-hidden"
                  data-post-slug={slug}
                  data-category={postCategory}
                  data-title={title}
                  data-excerpt={summary}
                >
                  <div className="blog-card-art relative h-56 overflow-hidden">
                    <Image
                      className="blog-card-image"
                      src={image}
                      width={1200}
                      height={675}
                      alt={title}
                      loading="lazy"
                      decoding="async"
                      quality={90}
                    />
                    {postCategory && (
                      <span className="blog-card-tag">{postCategory}</span>
                    )}
                  </div>

                  <div className="blog-card-body p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-muted">
                      {published && <span>{published}</span>}
                      {published && readingTime > 0 && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{readingTime} min read</span>
                        </>
                      )}
                    </div>

                    <h3 className="blog-card-title mt-3 text-[15px] font-semibold leading-6">
                      {title}
                    </h3>

                    {summary && (
                      <p className="blog-card-excerpt mt-2 text-xs leading-6">
                        {summary}
                      </p>
                    )}

                    {author && (
                      <p className="blog-card-author mt-3 text-[11px] text-muted">
                        By {author}
                      </p>
                    )}

                    <span className="blog-read-link mt-auto inline-flex items-center gap-2 pt-5 text-[11px] font-bold text-mint">
                      Read article{" "}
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
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div
              id="articles-empty"
              className="mt-6 rounded-2xl border border-white/[0.08] bg-[#0d1a13] p-10 text-center"
            >
              <p className="text-lg font-semibold text-white">
                {failed
                  ? "The blog could not be loaded right now."
                  : "No articles match your search"}
              </p>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted">
                {failed
                  ? "Please try again shortly."
                  : "Try a different keyword or browse another topic — new guides land here regularly."}
              </p>
              {(search || category !== "All") && (
                <button
                  id="clear-filters"
                  type="button"
                  className="btn-secondary mt-6 min-h-11 px-5 text-xs"
                  onClick={() => {
                    setSearch("");
                    setCategory("All");
                  }}
                >
                  Clear filters
                </button>
              )}
            </div>
          )}
        </>
      )}
    </>
  );
}

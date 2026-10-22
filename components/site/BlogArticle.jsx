"use client";

import { useEffect, useState } from "react";
import { fetchBlogPost } from "../../lib/blogApi";

/**
 * The body of a blog post, straight from the panel.
 *
 * The article body and the table of contents used to be hardcoded into every
 * post page. They now come from /api/blogs/{slug}, so editing a post in the
 * admin changes what the page shows — no redeploy, and one copy of the body
 * instead of six.
 */
export default function BlogArticle({ slug }) {
  const [post, setPost] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetchBlogPost(slug)
      .then((json) => {
        if (cancelled) return;
        setPost(json?.data ?? json ?? null);
        setFailed(false);
      })
      .catch((error) => {
        console.error("Failed to fetch blog post:", error);
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  /* The table of contents and the reading progress are built from the DOM,
     so the page has to be told once the body has actually been rendered. */
  useEffect(() => {
    if (!post) return;
    window.dispatchEvent(new CustomEvent("blog:body-ready"));
  }, [post]);

  if (failed) {
    return (
      <div className="article-body min-w-0" data-toc-source>
        <p className="text-muted">
          This article could not be loaded right now. Please try again shortly.
        </p>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="article-body min-w-0" data-toc-source aria-busy="true">
        <div className="article-skeleton" />
        <div className="article-skeleton" />
        <div className="article-skeleton" />
      </div>
    );
  }

  const attributes = post.attributes ?? {};
  const html = attributes.htmlContent ?? "";
  return (
    <div
      className="article-body min-w-0"
      data-toc-source
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

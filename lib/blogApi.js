/**
 * One request per post, shared by the pieces of a post page.
 *
 * The article body and the author card both need the same record, and the
 * body is a few kilobytes, so the promise is kept here instead of being
 * fetched twice.
 */
const pending = new Map();

export function fetchBlogPost(slug) {
  if (!pending.has(slug)) {
    pending.set(
      slug,
      fetch(`/api/blogs/${encodeURIComponent(slug)}`, { cache: "no-store" })
        .then((res) => {
          if (!res.ok) throw new Error(`HTTP ${res.status}`);
          return res.json();
        })
        .catch((error) => {
          // Let a later call try again rather than caching the failure.
          pending.delete(slug);
          throw error;
        }),
    );
  }

  return pending.get(slug);
}

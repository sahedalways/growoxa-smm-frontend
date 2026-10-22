"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { fetchBlogPost } from "../../lib/blogApi";

/**
 * The author of a post, taken from the panel.
 *
 * The name, avatar and bio live with the post in the admin, so editing the
 * author there updates every article they wrote — the page has no hardcoded
 * copy to fall out of step.
 */
export default function BlogAuthorCard({ slug }) {
  const [author, setAuthor] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;

    fetchBlogPost(slug)
      .then((json) => {
        if (cancelled) return;
        setAuthor(json?.data?.relationships?.author?.attributes ?? null);
        setFailed(false);
      })
      .catch((error) => {
        console.error("Failed to fetch post author:", error);
        if (!cancelled) setFailed(true);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  if (failed) return null;

  const name = author?.name || "Growoxa Team";
  const designation = author?.designation || "";
  const bio = author?.bio || "";
  const avatar = author?.avatar || "/assets/blog/pulsegrow-author.jpg";

  return (
    <section
      className="mt-8 max-w-3xl rounded-2xl border border-white/[0.08] bg-[#0d1a13] p-6 sm:p-8"
      aria-labelledby="author-title"
    >
      <div className="flex items-start gap-4">
        <Image
          src={avatar}
          width={56}
          height={56}
          alt={`Portrait of ${name}`}
          className="h-14 w-14 shrink-0 rounded-2xl object-cover"
          loading="lazy"
          decoding="async"
          quality={90}
        />
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[.14em] text-muted">
            Written by
          </p>
          <h2
            id="author-title"
            className="mt-1 text-lg font-semibold text-white"
          >
            {name}
          </h2>
          {designation && (
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-[.12em] text-mint">
              {designation}
            </p>
          )}
          {bio && <p className="mt-2 text-sm leading-7 text-muted">{bio}</p>}
        </div>
      </div>
    </section>
  );
}

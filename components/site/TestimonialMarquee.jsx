"use client";

import { useEffect, useState } from "react";

/** One review, as the panel serves it. */
function initials(name) {
  const parts = String(name || "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (!parts.length) return "?";

  // "Ava M." → "AM", "Growoxa Team" → "GT".
  if (parts.length === 1) {
    return parts[0].slice(0, 2).toUpperCase();
  }

  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** The avatar colours the cards cycle through. */
const TINTS = ["", "review-initials-blue", "review-initials-pink"];

function ReviewCard({ review, index }) {
  const rating = Math.max(0, Math.min(5, review.rating ?? 5));

  return (
    <article className="marquee-review-card premium-card">
      <div className="flex items-center justify-between">
        <span
          className="text-[11px] tracking-[.12em] text-lime"
          aria-label={`${rating} out of 5 stars`}
        >
          {"★".repeat(rating)}
          {"☆".repeat(5 - rating)}
        </span>
        {review.reviewerCompany && (
          <span className="review-platform">{review.reviewerCompany}</span>
        )}
      </div>

      <blockquote>“{review.content}”</blockquote>

      <p>
        <span className={`review-initials ${TINTS[index % TINTS.length]}`}>
          {initials(review.reviewerName)}
        </span>{" "}
        {review.reviewerName}
        {review.reviewerPosition && (
          <>
            {" "}
            <small>{review.reviewerPosition}</small>
          </>
        )}
      </p>
    </article>
  );
}

/**
 * The customer review marquee.
 *
 * The reviews come from the panel, so a new one added in Admin → Testimonials
 * appears on the home page without a redeploy. The two rows carry the same
 * reviews in a different order, and each row repeats its group once so the
 * scroll has something to come back to.
 */
export default function TestimonialMarquee() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/testimonials/", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (cancelled) return;
        const rows = Array.isArray(json?.data) ? json.data : [];
        setReviews(
          rows.map((row) => ({
            id: row.id,
            reviewerName: row.attributes?.reviewerName ?? "",
            reviewerPosition: row.attributes?.reviewerPosition ?? "",
            reviewerCompany: row.attributes?.reviewerCompany ?? "",
            content: row.attributes?.content ?? "",
            rating: row.attributes?.rating ?? 5,
          })),
        );
      })
      .catch((error) => {
        console.error("Failed to fetch testimonials:", error);
        if (!cancelled) setReviews([]);
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  if (loading) {
    return (
      <div className="review-marquee-pair mt-9 hidden gap-3 lg:grid" aria-busy="true">
        <div className="review-marquee-row" />
        <div className="review-marquee-row" />
      </div>
    );
  }

  if (!reviews.length) {
    return null;
  }

  // The second row starts a step further along so the two rows never show
  // the same review next to each other.
  const bottom = [...reviews.slice(1), reviews[0]];

  const row = (list, position) => (
    <div
      className={`review-marquee-row review-marquee-${position}`}
      tabIndex={0}
      aria-label={`Customer reviews, ${position} row`}
    >
      <div className="review-marquee-track">
        <div className="review-marquee-group">
          {list.map((review, index) => (
            <ReviewCard key={`${position}-${review.id}`} review={review} index={index} />
          ))}
        </div>
        {/* The copy the loop scrolls back to. */}
        <div className="review-marquee-group" aria-hidden="true">
          {list.map((review, index) => (
            <ReviewCard key={`${position}-dup-${review.id}`} review={review} index={index} />
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div
      className="review-marquee-pair mt-9 hidden gap-3 lg:grid"
      role="group"
      aria-label="Customer review marquee"
    >
      {row(reviews, "top")}
      {row(bottom, "bottom")}
    </div>
  );
}

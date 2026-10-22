"use client";

/* Laravel paginator controls: reads `meta` + `links` from the API response
 * and offers prev / page indicator / next, exactly like the backend renders
 * them — no page-number maths duplicated on the client. */

export default function Pagination({ meta, links, onPage }) {
  if (!meta || (meta.last_page ?? 1) <= 1) return null;

  const page = meta.current_page ?? 1;
  const last = meta.last_page ?? 1;

  return (
    <nav className="pg-pagination" aria-label="Pagination">
      <button
        type="button"
        className="pg-pagination-btn"
        disabled={!links?.prev || page <= 1}
        onClick={() => onPage(page - 1)}
      >
        ← Prev
      </button>
      <span className="pg-pagination-status">
        Page <strong>{page}</strong> of <strong>{last}</strong>
        {meta.total != null ? <span className="pg-pagination-total"> · {meta.total} total</span> : null}
      </span>
      <button
        type="button"
        className="pg-pagination-btn"
        disabled={!links?.next || page >= last}
        onClick={() => onPage(page + 1)}
      >
        Next →
      </button>
    </nav>
  );
}

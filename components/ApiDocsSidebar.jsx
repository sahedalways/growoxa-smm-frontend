"use client";

import { useEffect, useRef, useState } from "react";

export function ApiDocsSidebar({ items }) {
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const sidebarRef = useRef(null);

  useEffect(() => {
    let frame = 0;
    const updateActive = () => {
      const sections = items
        .map(({ id }) => document.getElementById(id))
        .filter(Boolean);
      if (!sections.length) return;

      let currentId = sections[0].id;
      const activationLine = Math.min(190, window.innerHeight * 0.28);
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= activationLine) {
          currentId = section.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) {
        currentId = sections[sections.length - 1].id;
      }
      setActiveId(currentId);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        updateActive();
        frame = 0;
      });
    };

    updateActive();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateActive);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [items]);

  useEffect(() => {
    const sidebar = sidebarRef.current;
    const activeLink = sidebar?.querySelector(".doc-nav-link.is-active");
    if (!sidebar || !activeLink) return;

    const sidebarBounds = sidebar.getBoundingClientRect();
    const linkBounds = activeLink.getBoundingClientRect();
    if (linkBounds.top < sidebarBounds.top) {
      sidebar.scrollTop -= sidebarBounds.top - linkBounds.top;
    } else if (linkBounds.bottom > sidebarBounds.bottom) {
      sidebar.scrollTop += linkBounds.bottom - sidebarBounds.bottom;
    }
  }, [activeId]);

  return (
    <aside className="doc-sidebar" aria-label="Documentation navigation">
      <div ref={sidebarRef} className="doc-sidebar-inner">
        <p className="doc-nav-title">On this page</p>
        <ul className="doc-nav-list">
          {items.map((item, index) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id}>
                <a
                  className={`doc-nav-link${isActive ? " is-active" : ""}`}
                  href={`#${item.id}`}
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => setActiveId(item.id)}
                >
                  <span className="doc-nav-index" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </aside>
  );
}


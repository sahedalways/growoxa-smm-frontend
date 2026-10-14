/* Start the catalog jump before React hydrates the page. This keeps the first
   click responsive while allowing the rest of the site to retain native smooth
   scrolling for its other anchors. */
(function installCatalogScroll() {
  if (window.__catalogScrollInstalled) return;
  window.__catalogScrollInstalled = true;

  let animationFrame = 0;
  let activeRoot = null;
  let previousScrollBehavior = "";

  const restoreScrollBehavior = () => {
    if (animationFrame) window.cancelAnimationFrame(animationFrame);
    animationFrame = 0;
    if (activeRoot) {
      activeRoot.style.scrollBehavior = previousScrollBehavior;
      activeRoot = null;
    }
  };

  document.addEventListener(
    "click",
    (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const origin =
        event.target instanceof Element ? event.target : event.target?.parentElement;
      const link = origin?.closest("a[data-catalog-scroll]");
      if (!link || (link.target && link.target !== "_self")) return;

      const targetId = link.getAttribute("data-catalog-scroll");
      const target = targetId ? document.getElementById(targetId) : null;
      if (!target) return;

      event.preventDefault();
      restoreScrollBehavior();

      const hash = `#${target.id}`;
      if (window.location.hash !== hash) {
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${window.location.search}${hash}`,
        );
      }

      const scrollPadding =
        Number.parseFloat(
          window.getComputedStyle(document.documentElement).scrollPaddingTop,
        ) || 82;
      const startY = window.scrollY;
      const targetY = Math.max(
        0,
        startY + target.getBoundingClientRect().top - scrollPadding,
      );
      const distance = targetY - startY;
      const root = document.documentElement;
      const originalScrollBehavior = root.style.scrollBehavior;

      if (
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        Math.abs(distance) < 2
      ) {
        root.style.scrollBehavior = "auto";
        window.scrollTo({ top: targetY, left: 0, behavior: "auto" });
        root.style.scrollBehavior = originalScrollBehavior;
        return;
      }

      root.style.scrollBehavior = "auto";
      activeRoot = root;
      previousScrollBehavior = originalScrollBehavior;
      const startedAt = window.performance.now();
      const duration = Math.min(700, Math.max(420, Math.abs(distance) * 0.55));

      const animate = (now) => {
        const progress = Math.min((now - startedAt) / duration, 1);
        const easedProgress = 1 - (1 - progress) ** 3;
        window.scrollTo({
          top: startY + distance * easedProgress,
          left: 0,
          behavior: "auto",
        });

        if (progress < 1) {
          animationFrame = window.requestAnimationFrame(animate);
          return;
        }

        window.scrollTo({ top: targetY, left: 0, behavior: "auto" });
        root.style.scrollBehavior = originalScrollBehavior;
        activeRoot = null;
        animationFrame = 0;
      };

      animationFrame = window.requestAnimationFrame(animate);
    },
    true,
  );
})();

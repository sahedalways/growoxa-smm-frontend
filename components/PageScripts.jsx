"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  runRouteScripts,
  teardownRouteScripts,
} from "../lib/interaction-runtime.mjs";

/* The retained interactions mutate the DOM, so they run after hydration and in
 * their original dependency order. Unlike one-shot loading, the runtime is
 * route-owned: next/link navigation reuses the document, so the previous
 * route's listeners, timers and observers are disposed and the new route's
 * initializers run again. */
export default function PageScripts({ sources }) {
  const pathname = usePathname();
  // A stable key so a fresh array literal per render does not re-run the effect.
  const sourceKey = sources.join("|");

  useEffect(() => {
    let cancelled = false;
    // Read the live location so query-only differences are part of the route
    // identity, without pulling useSearchParams (and its Suspense requirement)
    // into statically rendered pages.
    const routeKey = `${window.location.pathname}${window.location.search}`;

    runRouteScripts(sources, routeKey, () => cancelled).catch(console.error);

    return () => {
      cancelled = true;
      teardownRouteScripts();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [sourceKey, pathname]);

  return null;
}

"use client";

import { useEffect } from "react";

// The existing interactions mutate the DOM. Run them only after hydration,
// in their original dependency order. Ordinary <a> navigation intentionally
// gives each page a fresh document (and clears listeners, timers and observers).
const loadedScripts = new Map();

function loadScript(source) {
  if (!loadedScripts.has(source)) {
    loadedScripts.set(
      source,
      new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = source;
        script.async = false;
        script.onload = resolve;
        script.onerror = () => reject(new Error(`Unable to load ${source}`));
        document.body.appendChild(script);
      }),
    );
  }
  return loadedScripts.get(source);
}

export default function PageScripts({ sources }) {
  useEffect(() => {
    let cancelled = false;
    async function initialize() {
      for (const source of sources) {
        if (cancelled) return;
        await loadScript(source);
      }
      if (!cancelled) document.documentElement.dataset.siteReady = "true";
    }
    initialize().catch(console.error);
    return () => {
      cancelled = true;
    };
  }, [sources]);

  return null;
}

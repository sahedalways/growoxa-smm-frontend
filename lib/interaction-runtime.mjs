/* Route-owned resource runtime for the retained legacy interaction scripts.
 *
 * The legacy browser scripts register an initializer instead of mutating the
 * DOM the moment they are evaluated. This module owns every listener, timer,
 * animation frame and observer created while an initializer runs and disposes
 * of all of them when the route changes, so a stale callback from a previous
 * page can never mutate the next one.
 *
 * One-shot script loading is not enough once internal navigation uses
 * next/link: the document is reused, so the previous route's observers would
 * keep watching detached nodes while the new route's elements stay
 * uninitialized. */

const loaded = new Map(); // source -> Promise<void>
const initializers = new Map(); // source -> initializer function

let activeRoute = null;
let activeStates = [];

/* Scripts report the resolved absolute URL from document.currentScript.src
 * while pages declare relative sources such as "/scripts/app.js?v=20261009-api".
 * Both sides are normalised to pathname + search so they match. */
function sourceKey(source) {
  try {
    const url = new URL(source, window.location.href);
    return `${url.pathname}${url.search}`;
  } catch {
    return source;
  }
}

export function installRuntime() {
  if (typeof window === "undefined") return;
  window.__siteRuntime = {
    register(source, init) {
      if (!source || typeof init !== "function") return;
      initializers.set(sourceKey(source), init);
    },
  };
}

function ensureScript(source) {
  const key = sourceKey(source);
  if (!loaded.has(key)) {
    loaded.set(
      key,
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
  return loaded.get(key);
}

const OBSERVED_CONSTRUCTORS = [
  "IntersectionObserver",
  "MutationObserver",
  "ResizeObserver",
];

/* Patches the global scheduling/observer APIs for the duration of one
 * initializer call so everything it creates is recorded, then restores the
 * originals. Listeners added later, from inside a deferred callback, are not
 * recorded; initializers are expected to set their resources up eagerly. */
function startRecording() {
  const state = {
    listeners: [],
    timeouts: new Set(),
    intervals: new Set(),
    frames: new Set(),
    observers: [],
  };

  const targetProto = EventTarget.prototype;
  const originalAdd = targetProto.addEventListener;
  const originalRemove = targetProto.removeEventListener;

  targetProto.addEventListener = function patchedAdd(type, listener, options) {
    if (
      listener &&
      (typeof listener === "function" ||
        typeof listener.handleEvent === "function")
    ) {
      state.listeners.push({ target: this, type, listener, options });
    }
    return originalAdd.call(this, type, listener, options);
  };

  targetProto.removeEventListener = function patchedRemove(
    type,
    listener,
    options,
  ) {
    for (let index = state.listeners.length - 1; index >= 0; index -= 1) {
      const entry = state.listeners[index];
      if (
        entry.target === this &&
        entry.type === type &&
        entry.listener === listener
      ) {
        state.listeners.splice(index, 1);
        break;
      }
    }
    return originalRemove.call(this, type, listener, options);
  };

  const originalTimeout = window.setTimeout;
  const originalInterval = window.setInterval;
  const originalFrame = window.requestAnimationFrame;

  window.setTimeout = function patchedTimeout(handler, delay, ...rest) {
    const id = originalTimeout.apply(window, [handler, delay, ...rest]);
    state.timeouts.add(id);
    return id;
  };
  window.setInterval = function patchedInterval(handler, delay, ...rest) {
    const id = originalInterval.apply(window, [handler, delay, ...rest]);
    state.intervals.add(id);
    return id;
  };
  if (typeof originalFrame === "function") {
    window.requestAnimationFrame = function patchedFrame(callback) {
      const id = originalFrame.call(window, callback);
      state.frames.add(id);
      return id;
    };
  }

  const originals = [];
  for (const name of OBSERVED_CONSTRUCTORS) {
    const Original = window[name];
    if (typeof Original !== "function") continue;
    originals.push([name, Original]);
    const Wrapped = function wrappedObserver(...args) {
      const instance = new Original(...args);
      state.observers.push(instance);
      return instance;
    };
    Wrapped.prototype = Original.prototype;
    window[name] = Wrapped;
  }

  return {
    state,
    restore() {
      targetProto.addEventListener = originalAdd;
      targetProto.removeEventListener = originalRemove;
      window.setTimeout = originalTimeout;
      window.setInterval = originalInterval;
      if (typeof originalFrame === "function") {
        window.requestAnimationFrame = originalFrame;
      }
      for (const [name, Original] of originals) window[name] = Original;
    },
  };
}

function dispose(state) {
  for (const { target, type, listener, options } of state.listeners) {
    try {
      target.removeEventListener(type, listener, options);
    } catch {
      /* target already gone */
    }
  }
  state.listeners.length = 0;
  state.timeouts.forEach((id) => window.clearTimeout(id));
  state.intervals.forEach((id) => window.clearInterval(id));
  state.frames.forEach((id) => {
    if (typeof window.cancelAnimationFrame === "function") {
      window.cancelAnimationFrame(id);
    }
  });
  state.timeouts.clear();
  state.intervals.clear();
  state.frames.clear();
  state.observers.forEach((observer) => {
    try {
      observer.disconnect();
    } catch {
      /* already disconnected */
    }
  });
  state.observers.length = 0;
}

function runOwned(init) {
  const { state, restore } = startRecording();
  try {
    init();
  } catch (error) {
    console.error("Interaction initializer failed", error);
  } finally {
    restore();
  }
  activeStates.push(state);
}

export function teardownRouteScripts() {
  const states = activeStates;
  activeStates = [];
  activeRoute = null;
  states.forEach(dispose);
  if (typeof document !== "undefined") {
    delete document.documentElement.dataset.siteReady;
  }
}

/* Loads `sources` in order (once each), then runs the initializers registered
 * for them in that same order. Dependency order matters: form-ui.js exposes
 * window.PulseGrowFormUI that page-forms.js reads during its own init. */
export async function runRouteScripts(sources, routeKey, isCancelled) {
  if (typeof window === "undefined") return;
  const cancelled = typeof isCancelled === "function" ? isCancelled : () => false;
  installRuntime();

  for (const source of sources) {
    await ensureScript(source);
    if (cancelled()) return;
  }
  if (activeRoute === routeKey) return;

  teardownRouteScripts();

  for (const source of sources) {
    if (cancelled()) return;
    const init = initializers.get(sourceKey(source));
    if (init) runOwned(init);
  }

  activeRoute = routeKey;
  const root = document.documentElement;
  root.dataset.sitePath = routeKey;
  root.dataset.siteReady = "true";
}

/* Growoxa Blog listing: category filters, client-side search and newsletter strip. */
function initBlogListing() {
  const ready = (callback) => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', callback, { once: true });
    else callback();
  };

  /* Newsletter signup (demo only — no backend yet).
     TODO: connect email service (e.g. Buttondown/ConvertKit/custom API) and
     replace this simulated request with a real subscription call. */
  async function subscribeToNewsletter(email) {
    // TODO: connect email service — currently simulates a request locally.
    await new Promise((resolve) => window.setTimeout(resolve, 650));
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error('Enter a valid email address.');
    }
    return { ok: true, demo: true };
  }
  window.subscribeToNewsletter = subscribeToNewsletter;

  ready(() => {
    initNewsletter();
  });

  function initNewsletter() {
    const form = document.querySelector('#blog-newsletter-form');
    if (!form) return;
    const formUI = window.GrowoxaFormUI;
    const button = form.querySelector('[data-submit-button]');
    const status = document.querySelector('#blog-newsletter-status');
    formUI?.attach(form);

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      formUI?.setStatus(status, '', 'neutral');
      if (formUI) {
        if (!formUI.validateForm(form)) return;
      } else if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      const email = new FormData(form).get('email');
      formUI?.setBusy(button, true);
      formUI?.setStatus(status, 'Subscribing…', 'pending');
      try {
        await subscribeToNewsletter(String(email || ''));
        form.reset();
        formUI?.clearFormErrors(form);
        // Demo only: never claim a real subscription happened.
        formUI?.setStatus(status, 'Thanks — this demo did not subscribe you. The email service is not connected yet.', 'success');
      } catch (error) {
        formUI?.setStatus(status, error?.message || 'Something went wrong. Please try again.', 'error');
      } finally {
        formUI?.setBusy(button, false);
      }
    });
  }
}

/* Route-aware bootstrap: next/link reuses the document, so this script
   registers its initializer with the shared interaction runtime instead of
   running exactly once at evaluation time. A classic full document load still
   runs it directly. */
(function registerWithRuntime() {
  const source = document.currentScript ? document.currentScript.src : null;
  if (source && window.__siteRuntime) window.__siteRuntime.register(source, initBlogListing);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initBlogListing, { once: true });
  else initBlogListing();
}());

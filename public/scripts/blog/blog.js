/* PulseGrow Blog listing: category filters, client-side search and newsletter strip. */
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
    initFilters();
    initNewsletter();
  });

  function initFilters() {
    const grid = document.querySelector('#article-grid');
    const chips = [...document.querySelectorAll('[data-filter-chip]')];
    const search = document.querySelector('#article-search');
    const emptyState = document.querySelector('#articles-empty');
    const clearButton = document.querySelector('#clear-filters');
    const count = document.querySelector('#articles-count');
    if (!grid || !chips.length) return;

    const cards = [...grid.querySelectorAll('[data-post-slug]')];
    const data = window.BLOG_POSTS;
    let activeCategory = 'All';

    const apply = () => {
      const term = (search?.value || '').trim().toLocaleLowerCase();
      let visible = 0;
      cards.forEach((card) => {
        const slug = card.dataset.postSlug;
        const post = data?.bySlug(slug);
        const haystack = [
          card.dataset.title || '',
          card.dataset.excerpt || '',
          (post?.tags || []).join(' ')
        ].join(' ').toLocaleLowerCase();
        const categoryMatch = activeCategory === 'All' || card.dataset.category === activeCategory;
        const termMatch = !term || haystack.includes(term);
        const show = categoryMatch && termMatch;
        card.hidden = !show;
        if (show) visible += 1;
      });
      if (emptyState) emptyState.hidden = visible > 0;
      if (count) {
        count.textContent = term || activeCategory !== 'All'
          ? `Showing ${visible} of ${cards.length} articles`
          : `${cards.length} articles`;
      }
    };

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        activeCategory = chip.dataset.filterChip;
        chips.forEach((other) => other.setAttribute('aria-pressed', String(other === chip)));
        apply();
      });
    });
    search?.addEventListener('input', apply);
    clearButton?.addEventListener('click', () => {
      activeCategory = 'All';
      chips.forEach((chip) => chip.setAttribute('aria-pressed', String(chip.dataset.filterChip === 'All')));
      if (search) search.value = '';
      apply();
      chips[0]?.focus();
    });
    apply();
  }

  function initNewsletter() {
    const form = document.querySelector('#blog-newsletter-form');
    if (!form) return;
    const formUI = window.PulseGrowFormUI;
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

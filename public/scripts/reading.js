/* Growoxa reading experience: shared by blog detail pages and the
   Privacy Policy page. Builds a sticky table of contents from headings,
   highlights the active section on scroll, drives the reading progress bar,
   and handles copy-link share buttons. All hooks are data attributes so the
   same script serves both page types. */
function initReading() {
  const ready = (callback) => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', callback, { once: true });
    else callback();
  };

  ready(() => {
    initProgress();
    initTableOfContents();
    initCopyLink();
  });

  /* The article body is rendered from the panel after the page has loaded, so
     the table of contents and the reading progress have to be built again
     once the content arrives. */
  window.addEventListener('blog:body-ready', () => {
    initProgress();
    initTableOfContents();
  });

  function initProgress() {
    const bar = document.querySelector('[data-reading-progress]');
    const source = document.querySelector('[data-toc-source]');
    if (!bar || !source) return;
    let queued = false;
    const update = () => {
      const rect = source.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight + 120);
      const done = Math.min(1, Math.max(0, -rect.top + 120) / total);
      bar.style.transform = `scaleX(${done.toFixed(4)})`;
      queued = false;
    };
    window.addEventListener('scroll', () => {
      if (queued) return;
      queued = true;
      window.requestAnimationFrame(update);
    }, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  function slugify(text) {
    return text.toLocaleLowerCase().trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/[\s-]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'section';
  }

  function initTableOfContents() {
    const source = document.querySelector('[data-toc-source]');
    const targets = [...document.querySelectorAll('[data-toc-list]')];
    if (!source || !targets.length) return;

    const headings = [...source.querySelectorAll('h2, h3')].filter((heading) => !heading.closest('[data-toc-skip]'));
    if (!headings.length) {
      document.querySelectorAll('[data-toc]').forEach((block) => { block.hidden = true; });
      return;
    }

    /* The body can arrive after the page does (it comes from the panel), so
       a block hidden on the first pass has to be shown again once the
       headings are there. */
    document.querySelectorAll('[data-toc]').forEach((block) => { block.hidden = false; });

    const usedIds = new Set();
    headings.forEach((heading) => {
      if (!heading.id) {
        let id = slugify(heading.textContent);
        let suffix = 2;
        while (usedIds.has(id) || document.getElementById(id)) {
          id = `${slugify(heading.textContent)}-${suffix}`;
          suffix += 1;
        }
        heading.id = id;
      }
      usedIds.add(heading.id);
    });

    targets.forEach((list) => {
      list.replaceChildren();
      headings.forEach((heading) => {
        const item = document.createElement('li');
        if (heading.tagName === 'H3') item.classList.add('toc-sub');
        const link = document.createElement('a');
        link.className = 'toc-link';
        link.href = `#${heading.id}`;
        link.textContent = heading.textContent;
        link.dataset.tocTarget = heading.id;
        item.append(link);
        list.append(item);
      });
    });

    const links = [...document.querySelectorAll('[data-toc-target]')];
    const setActive = (id) => {
      links.forEach((link) => {
        const active = link.dataset.tocTarget === id;
        link.classList.toggle('is-active', active);
        if (active) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
    };

    if (!('IntersectionObserver' in window)) {
      setActive(headings[0].id);
      return;
    }
    const visible = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.set(entry.target.id, entry);
        else visible.delete(entry.target.id);
      });
      const best = [...visible.values()].sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (best) setActive(best.target.id);
    }, { rootMargin: '-18% 0px -70% 0px', threshold: [0, 0.25, 0.5, 1] });
    headings.forEach((heading) => observer.observe(heading));
    setActive(headings[0].id);
  }

  function initCopyLink() {
    document.querySelectorAll('[data-copy-link]').forEach((button) => {
      const label = button.querySelector('[data-copy-label]');
      const defaultLabel = label?.textContent || 'Copy link';
      let timer = 0;
      button.addEventListener('click', async () => {
        const url = button.dataset.copyLink || window.location.href;
        let copied = false;
        try {
          if (navigator.clipboard?.writeText) {
            await navigator.clipboard.writeText(url);
            copied = true;
          }
        } catch { copied = false; }
        if (!copied) {
          const scratch = document.createElement('textarea');
          scratch.value = url;
          scratch.setAttribute('readonly', '');
          scratch.style.position = 'fixed';
          scratch.style.opacity = '0';
          document.body.append(scratch);
          scratch.select();
          try { copied = document.execCommand('copy'); } catch { copied = false; }
          scratch.remove();
        }
        if (label) label.textContent = copied ? 'Copied' : 'Copy failed';
        button.classList.toggle('is-copied', copied);
        button.setAttribute('aria-live', 'polite');
        window.clearTimeout(timer);
        timer = window.setTimeout(() => {
          if (label) label.textContent = defaultLabel;
          button.classList.remove('is-copied');
        }, 1800);
      });
    });
  }
}

/* Route-aware bootstrap: next/link reuses the document, so this script
   registers its initializer with the shared interaction runtime instead of
   running exactly once at evaluation time. A classic full document load still
   runs it directly. */
(function registerWithRuntime() {
  const source = document.currentScript ? document.currentScript.src : null;
  if (source && window.__siteRuntime) window.__siteRuntime.register(source, initReading);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initReading, { once: true });
  else initReading();
}());

/* Search the platform-only directory without exposing service-level details. */
function initPlatformDirectory() {
  const searchInput = document.querySelector('#platform-search');
  const platformGrid = document.querySelector('#platform-grid');
  const resultCount = document.querySelector('#platform-result-count');
  const clearButton = document.querySelector('#clear-platform-search');
  const emptyState = document.querySelector('#platform-empty-state');

  if (!searchInput || !platformGrid || !clearButton || !emptyState) return;

  const cards = [...platformGrid.querySelectorAll('[data-platform-card]')];
  const normalize = (value) => value
    .toLocaleLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  const updateDirectory = () => {
    const query = normalize(searchInput.value);
    let visibleCount = 0;

    cards.forEach((card) => {
      const platformName = normalize(card.dataset.platformName || card.textContent);
      const isMatch = !query || platformName.includes(query);
      card.hidden = !isMatch;
      if (isMatch) visibleCount += 1;
    });

    if (resultCount) {
      resultCount.textContent = query
        ? `${visibleCount} of ${cards.length} platforms`
        : `${cards.length} platforms`;
    }
    clearButton.hidden = !query;
    emptyState.hidden = visibleCount !== 0;
  };

  searchInput.addEventListener('input', updateDirectory);
  clearButton.addEventListener('click', () => {
    searchInput.value = '';
    updateDirectory();
    searchInput.focus();
  });

  updateDirectory();
}

/* Route-aware bootstrap: next/link reuses the document, so this script
   registers its initializer with the shared interaction runtime instead of
   running exactly once at evaluation time. A classic full document load still
   runs it directly. */
(function registerWithRuntime() {
  const source = document.currentScript ? document.currentScript.src : null;
  if (source && window.__siteRuntime) window.__siteRuntime.register(source, initPlatformDirectory);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initPlatformDirectory, { once: true });
  else initPlatformDirectory();
}());

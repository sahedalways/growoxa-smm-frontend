/* Accessible, searchable preview catalog for the PulseGrow services page. */
(() => {
  const platforms = [
    { id: 'youtube', name: 'YouTube', mark: 'YT', color: '#ff3030', ink: '#ffffff', services: [['Subscribers', 'audience', 0.32], ['Views', 'views', 0.44], ['Likes', 'engagement', 0.60]] },
    { id: 'facebook', name: 'Facebook', mark: 'f', color: '#1877f2', ink: '#ffffff', services: [['Followers', 'audience', 0.24], ['Page likes', 'engagement', 0.29], ['Post reach', 'views', 0.18]] },
    { id: 'instagram', name: 'Instagram', mark: 'IG', color: '#d94d83', ink: '#ffffff', services: [['Followers', 'audience', 1.20], ['Likes', 'engagement', 0.19], ['Reels views', 'views', 0.33]] },
    { id: 'tiktok', name: 'TikTok', mark: 'TT', color: '#1a2028', ink: '#ffffff', services: [['Followers', 'audience', 0.27], ['Likes', 'engagement', 0.38], ['Video views', 'views', 0.21]] },
    { id: 'telegram', name: 'Telegram', mark: 'TG', color: '#229ed9', ink: '#ffffff', services: [['Members', 'audience', 0.29], ['Reactions', 'engagement', 0.55], ['Post views', 'views', 0.42]] },
    { id: 'x', name: 'X / Twitter', mark: 'X', color: '#272b30', ink: '#ffffff', services: [['Followers', 'audience', 0.38], ['Likes', 'engagement', 0.24], ['Reposts', 'engagement', 0.31]] },
    { id: 'linkedin', name: 'LinkedIn', mark: 'in', color: '#0a66c2', ink: '#ffffff', services: [['Followers', 'audience', 0.46], ['Reactions', 'engagement', 0.28], ['Page views', 'views', 0.38]] },
    { id: 'discord', name: 'Discord', mark: 'DS', color: '#5865f2', ink: '#ffffff', services: [['Members', 'audience', 0.55], ['Reactions', 'engagement', 0.32], ['Server joins', 'audience', 0.65]] },
    { id: 'spotify', name: 'Spotify', mark: '♪', color: '#1db954', ink: '#06140b', services: [['Followers', 'audience', 0.45], ['Plays', 'views', 0.75], ['Monthly listeners', 'views', 1.20]] },
    { id: 'twitch', name: 'Twitch', mark: 'TW', color: '#9146ff', ink: '#ffffff', services: [['Followers', 'audience', 0.62], ['Live views', 'views', 0.92], ['Video views', 'views', 0.88]] },
    { id: 'soundcloud', name: 'SoundCloud', mark: 'SC', color: '#ff6b16', ink: '#ffffff', services: [['Followers', 'audience', 0.52], ['Likes', 'engagement', 0.37], ['Plays', 'views', 0.41]] },
    { id: 'traffic', name: 'Website traffic', mark: '↗', color: '#bdff4a', ink: '#09120d', services: [['Visits', 'traffic', 0.12], ['Targeted visits', 'traffic', 0.25], ['Referrals', 'traffic', 0.36]] },
  ];

  const typeLabels = {
    audience: 'Audience',
    engagement: 'Engagement',
    views: 'Views & plays',
    traffic: 'Website traffic',
  };

  const descriptions = {
    audience: 'An illustrative audience option for a profile, channel or community.',
    engagement: 'An illustrative engagement option for eligible public content.',
    views: 'An illustrative views or plays option for content and launches.',
    traffic: 'An illustrative visit or referral option for a website destination.',
  };

  // Interleave the platforms so the first screen previews a broad range of options.
  const services = Array.from({ length: 3 }, (_, serviceIndex) => platforms.map((platform) => {
    const [name, type, rate] = platform.services[serviceIndex];
    return { platform, name, type, rate, description: descriptions[type] };
  })).flat();

  const platformFilters = document.querySelector('#platform-filters');
  const serviceGrid = document.querySelector('#service-grid');
  const resultCount = document.querySelector('#service-result-count');
  const searchInput = document.querySelector('#service-search');
  const typeSelect = document.querySelector('#service-type-filter');
  const sortSelect = document.querySelector('#service-sort');
  const clearButton = document.querySelector('#clear-service-filters');
  const loadMoreButton = document.querySelector('#load-more-services');
  const emptyState = document.querySelector('#service-empty-state');

  if (!platformFilters || !serviceGrid || !resultCount || !searchInput || !typeSelect || !sortSelect || !clearButton || !loadMoreButton || !emptyState) return;

  const pageSize = 9;
  let selectedPlatform = 'all';
  let visibleCount = pageSize;

  const makeElement = (tagName, className, text) => {
    const element = document.createElement(tagName);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  };

  const makePlatformFilter = (platform) => {
    const button = makeElement('button', 'catalog-platform-filter');
    button.type = 'button';
    button.dataset.platformFilter = platform?.id || 'all';
    button.setAttribute('aria-pressed', String(!platform));
    button.setAttribute('aria-label', platform ? `Filter by ${platform.name}` : 'Show all platforms');

    if (platform) {
      const mark = makeElement('span', 'catalog-filter-mark', platform.mark);
      mark.setAttribute('aria-hidden', 'true');
      mark.style.setProperty('--platform-color', platform.color);
      mark.style.setProperty('--platform-ink', platform.ink);
      button.append(mark, makeElement('span', '', platform.name));
    } else {
      button.append(makeElement('span', 'catalog-filter-all-mark', '✳'), makeElement('span', '', 'All platforms'));
    }

    button.addEventListener('click', () => {
      selectedPlatform = platform?.id || 'all';
      visibleCount = pageSize;
      updateFilters();
    });
    return button;
  };

  const renderPlatformFilters = () => {
    platformFilters.replaceChildren(makePlatformFilter(null), ...platforms.map(makePlatformFilter));
  };

  const makeServiceCard = (service) => {
    const { platform, name, type, rate, description } = service;
    const card = makeElement('article', 'catalog-service-card premium-card');
    card.style.setProperty('--platform-color', platform.color);
    card.style.setProperty('--platform-ink', platform.ink);

    const cardTop = makeElement('div', 'catalog-service-card-top');
    const platformLabel = makeElement('div', 'catalog-service-platform');
    const mark = makeElement('span', 'catalog-platform-mark', platform.mark);
    mark.setAttribute('aria-hidden', 'true');
    const platformName = makeElement('span', 'catalog-platform-name', platform.name);
    platformLabel.append(mark, platformName);
    const kind = makeElement('span', 'catalog-service-kind', typeLabels[type]);
    cardTop.append(platformLabel, kind);

    const title = makeElement('h3', 'catalog-service-title', name);
    const copy = makeElement('p', 'catalog-service-description', description);

    const rateWrap = makeElement('div', 'catalog-service-rate');
    const rateText = makeElement('div', 'catalog-service-rate-value', `$${rate.toFixed(2)}`);
    const rateNote = makeElement('div', 'catalog-service-rate-note', 'Example rate · per 1,000');
    rateWrap.append(rateText, rateNote);

    const footer = makeElement('div', 'catalog-service-card-footer');
    const note = makeElement('span', 'catalog-service-footer-note', 'Preview only');
    const link = makeElement('a', 'catalog-service-link');
    link.href = '/register/';
    link.setAttribute('aria-label', `Create an account to explore ${platform.name} ${name.toLowerCase()}`);
    link.append(makeElement('span', '', 'Explore service'), makeElement('span', 'catalog-service-link-arrow', '↗'));
    footer.append(note, link);

    card.append(cardTop, title, copy, rateWrap, footer);
    return card;
  };

  const getFilteredServices = () => {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const selectedType = typeSelect.value;
    const matches = services.filter((service) => {
      const matchesPlatform = selectedPlatform === 'all' || service.platform.id === selectedPlatform;
      const matchesType = selectedType === 'all' || service.type === selectedType;
      const searchableText = `${service.platform.name} ${service.name} ${typeLabels[service.type]} ${service.description}`.toLocaleLowerCase();
      return matchesPlatform && matchesType && (!query || searchableText.includes(query));
    });

    if (sortSelect.value === 'low') matches.sort((a, b) => a.rate - b.rate);
    else if (sortSelect.value === 'high') matches.sort((a, b) => b.rate - a.rate);
    return matches;
  };

  const updateFilters = () => {
    const matches = getFilteredServices();
    const visibleServices = matches.slice(0, visibleCount);
    serviceGrid.replaceChildren(...visibleServices.map(makeServiceCard));
    serviceGrid.setAttribute('aria-busy', 'false');

    const total = matches.length;
    const showing = visibleServices.length;
    resultCount.textContent = total
      ? `Showing ${showing} of ${total} example service${total === 1 ? '' : 's'}.`
      : 'No example services match those filters.';
    emptyState.hidden = total > 0;
    loadMoreButton.hidden = showing >= total;
    if (total > showing) {
      const remaining = total - showing;
      loadMoreButton.textContent = `Show ${Math.min(pageSize, remaining)} more service${remaining === 1 ? '' : 's'}`;
    }

    platformFilters.querySelectorAll('[data-platform-filter]').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.platformFilter === selectedPlatform));
    });

    const hasFilters = selectedPlatform !== 'all'
      || typeSelect.value !== 'all'
      || searchInput.value.trim() !== ''
      || sortSelect.value !== 'featured';
    clearButton.hidden = !hasFilters;
  };

  renderPlatformFilters();
  updateFilters();

  searchInput.addEventListener('input', () => {
    visibleCount = pageSize;
    updateFilters();
  });
  typeSelect.addEventListener('change', () => {
    visibleCount = pageSize;
    updateFilters();
  });
  sortSelect.addEventListener('change', updateFilters);
  clearButton.addEventListener('click', () => {
    selectedPlatform = 'all';
    searchInput.value = '';
    typeSelect.value = 'all';
    sortSelect.value = 'featured';
    visibleCount = pageSize;
    updateFilters();
    searchInput.focus();
  });
  loadMoreButton.addEventListener('click', () => {
    visibleCount += pageSize;
    updateFilters();
  });

  emptyState.querySelector('p')?.insertAdjacentElement('afterend', (() => {
    const button = makeElement('button', 'catalog-empty-reset', 'Clear filters');
    button.type = 'button';
    button.addEventListener('click', () => clearButton.click());
    return button;
  })());
})();

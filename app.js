function onReady(callback) {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', callback, { once: true });
  } else {
    callback();
  }
}

function initPage() {
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
  const openAccount = initAccountModal();

  initIntro(reduceMotion);
  initNav(reduceMotion);
  initBackToTop(reduceMotion);
  initReveal(reduceMotion);
  initCountUp(reduceMotion);
  initGhostText(reduceMotion);
  initMarquees();
  initToasts(reduceMotion);
  initPricing(reduceMotion);
  initCalculator(openAccount);
  initServicePicker(reduceMotion);
  initApiTabs(reduceMotion);
  initFaq(reduceMotion);
  initCarousel(reduceMotion);
  initForms();
  initStepProgress(reduceMotion);
  initStepActive(reduceMotion);
  initSpotlight(reduceMotion);
  initUvButtons();

  const year = document.querySelector('#year');
  if (year) year.textContent = new Date().getFullYear();
}

onReady(initPage);

function initNav(reduceMotion) {
  const header = document.querySelector('.site-header');
  const menuToggle = document.querySelector('#menu-toggle');
  const mobileMenu = document.querySelector('#mobile-menu');
  const openIcon = document.querySelector('#menu-open-icon');
  const closeIcon = document.querySelector('#menu-close-icon');
  const scrollHint = document.querySelector('#scroll-hint');
  const navLinks = [...document.querySelectorAll('.nav-link[href^="#"]')];
  const navTargets = [...new Set(navLinks.map((link) => link.getAttribute('href').slice(1)))]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const setMenuOpen = (isOpen) => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    mobileMenu.hidden = !isOpen;
    openIcon?.classList.toggle('hidden', isOpen);
    closeIcon?.classList.toggle('hidden', !isOpen);
  };

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      setMenuOpen(menuToggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileMenu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenuOpen(false)));
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileMenu.hidden) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (!mobileMenu.hidden && event.target instanceof Element && !event.target.closest('header')) {
        setMenuOpen(false);
      }
    });
  }

  if (header) {
    let scrollQueued = false;
    const updateHeader = () => {
      header.classList.toggle('is-compact', window.scrollY > 20);
      if (scrollHint) scrollHint.classList.toggle('is-hidden', window.scrollY > 120);
      scrollQueued = false;
    };
    window.addEventListener('scroll', () => {
      if (scrollQueued) return;
      scrollQueued = true;
      window.requestAnimationFrame(updateHeader);
    }, { passive: true });
    updateHeader();
  }

  const setActiveNav = (activeId) => {
    navLinks.forEach((link) => {
      if (link.getAttribute('href') === `#${activeId}`) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if (navTargets.length && 'IntersectionObserver' in window) {
    const visible = new Map();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visible.set(entry.target.id, entry);
        else visible.delete(entry.target.id);
      });
      const best = [...visible.values()].sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (best) setActiveNav(best.target.id);
      else if (window.scrollY < 180) setActiveNav('home');
    }, { rootMargin: '-24% 0px -62% 0px', threshold: [0, .08, .2, .4, .65] });
    navTargets.forEach((target) => observer.observe(target));
  } else if (navTargets.length) {
    setActiveNav('home');
  }
}

function initBackToTop(reduceMotion) {
  const button = document.querySelector('#back-to-top');
  if (!button) return;
  let queued = false;
  const update = () => {
    const visible = window.scrollY > 800;
    button.classList.toggle('is-visible', visible);
    button.setAttribute('aria-hidden', String(!visible));
    button.tabIndex = visible ? 0 : -1;
    queued = false;
  };
  window.addEventListener('scroll', () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(update);
  }, { passive: true });
  button.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
  update();
}

function initReveal(reduceMotion) {
  const groups = [
    ['.service-picker-tabs', '.service-picker-tab'],
    ['#features .grid', '.feature-card'],
    ['#step-timeline', '.step-card'],
    ['#blog .grid', '.soft-card'],
    ['#about-values [data-about-values]', '.feature-card'],
    ['#about-platforms .about-platform-grid', '.platform-chip'],
  ];
  const targets = new Set(document.querySelectorAll([
    '#home h1:not([data-intro-order])', '#home > .site-container > div > p:not([data-intro-order])', '#home .hero-visual-image', '#home .hero-sticker',
    '#stats .stat-item', '#services .eyebrow-line', '#services .section-title', '#services .section-copy',
    '#services .service-picker-panel', '#services .platform-feature-card', '#features .section-kicker', '#features .section-title',
    '#features .section-copy', '#features .feature-card', '#how-it-works .eyebrow-line', '#how-it-works .section-title',
    '#how-it-works .section-copy', '#how-it-works .step-card', '#pricing .eyebrow-line', '#pricing .section-title',
    '#pricing .section-copy', '#pricing .calc-card', '#pricing .pricing-row', '#api .section-title', '#api .api-frame',
    '#reviews .eyebrow-line', '#reviews .section-title', '#blog .eyebrow-line',
    '#blog .section-title', '#blog .soft-card', '#faq .eyebrow-line', '#faq .section-title', '#faq .faq-item',
    '#signup .cta-surface', '[data-about-reveal]'
  ].join(',')));

  groups.forEach(([groupSelector, childSelector]) => {
    document.querySelectorAll(groupSelector).forEach((group) => {
      [...group.querySelectorAll(childSelector)].forEach((child, index) => {
        child.style.transitionDelay = `${Math.min(index * 70, 350)}ms`;
        targets.add(child);
      });
    });
  });

  targets.forEach((element) => element.classList.add('reveal'));
  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach((element) => element.classList.add('reveal-in'));
    return;
  }

  document.body.classList.add('js-motion');
  const revealElement = (element) => {
    element.classList.add('reveal-in');
    let cleaned = false;
    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      element.classList.remove('reveal', 'reveal-in');
      element.style.removeProperty('transition-delay');
      element.removeEventListener('transitionend', onTransitionEnd);
    };
    const onTransitionEnd = (event) => { if (event.propertyName === 'opacity') cleanup(); };
    element.addEventListener('transitionend', onTransitionEnd);
    const rawDelay = element.style.transitionDelay;
    const delayValue = Number.parseFloat(rawDelay) || 0;
    const delay = rawDelay.endsWith('ms') ? delayValue : delayValue * 1000;
    window.setTimeout(cleanup, delay + 700);
  };
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      revealElement(entry.target);
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: .12, rootMargin: '0px 0px -7% 0px' });
  targets.forEach((element) => observer.observe(element));
}

function initCountUp(reduceMotion) {
  const counters = [...document.querySelectorAll('#stats .count-value')];
  if (!counters.length) return;

  const formatters = new Map();
  const format = (value, decimals) => {
    if (!formatters.has(decimals)) {
      formatters.set(decimals, new Intl.NumberFormat('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals }));
    }
    return formatters.get(decimals).format(value);
  };

  const animate = (element) => {
    const target = Number(element.dataset.target);
    const decimals = Number(element.dataset.decimals || 0);
    if (!Number.isFinite(target)) return;
    const finalValue = format(target, decimals);
    if (reduceMotion) {
      element.textContent = finalValue;
      return;
    }

    element.classList.add('odometer');
    element.replaceChildren();
    const wheels = [];
    [...finalValue].forEach((character) => {
      if (/\d/.test(character)) {
        const digit = document.createElement('span');
        digit.className = 'odometer-digit';
        const wheel = document.createElement('span');
        wheel.className = 'odometer-wheel';
        for (let value = 0; value <= 9; value += 1) {
          const row = document.createElement('span');
          row.textContent = String(value);
          wheel.append(row);
        }
        digit.append(wheel);
        element.append(digit);
        wheels.push({ wheel, value: Number(character) });
      } else {
        const punctuation = document.createElement('span');
        punctuation.className = 'odometer-punctuation';
        punctuation.textContent = character;
        element.append(punctuation);
      }
    });

    requestAnimationFrame(() => {
      wheels.forEach(({ wheel, value }) => { wheel.style.transform = `translateY(-${value}em)`; });
    });
  };

  if (reduceMotion || !('IntersectionObserver' in window)) {
    counters.forEach(animate);
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animate(entry.target);
      currentObserver.unobserve(entry.target);
    });
  }, { threshold: .45 });
  counters.forEach((counter) => observer.observe(counter));
}

function initToasts(reduceMotion) {
  const toast = document.querySelector('#order-toast');
  const copy = document.querySelector('#order-toast-copy');
  const close = document.querySelector('#order-toast-close');
  const orders = [...document.querySelectorAll('.activity-group:not([aria-hidden="true"]) .activity-item[data-handle]')];
  if (!toast || !copy || !orders.length) return;

  let current = 0;
  let orderTimer = 0;
  let dismissTimer = 0;
  let dismissAt = 0;
  let dismissRemaining = 4000;
  let isOpen = false;

  const dismiss = (shouldSchedule = true) => {
    window.clearTimeout(dismissTimer);
    if (!isOpen) return;
    isOpen = false;
    toast.classList.remove('is-visible');
    window.setTimeout(() => { toast.hidden = true; }, reduceMotion ? 0 : 260);
    if (shouldSchedule && !document.hidden) scheduleNext();
  };

  const scheduleDismiss = (duration = 4000) => {
    window.clearTimeout(dismissTimer);
    dismissRemaining = duration;
    dismissAt = Date.now() + duration;
    dismissTimer = window.setTimeout(() => dismiss(), duration);
  };

  const show = () => {
    if (document.hidden) return;
    const order = orders[current % orders.length];
    current += 1;
    const handle = order.dataset.handle || '';
    const service = order.dataset.service || 'a service';
    const quantity = order.dataset.quantity || '';
    copy.textContent = `${handle} ordered ${service} ${quantity}`;
    toast.hidden = false;
    isOpen = true;
    requestAnimationFrame(() => toast.classList.add('is-visible'));
    scheduleDismiss(4000);
  };

  const scheduleNext = () => {
    window.clearTimeout(orderTimer);
    if (document.hidden || isOpen) return;
    orderTimer = window.setTimeout(show, 8000 + Math.random() * 4000);
  };

  close?.addEventListener('click', () => dismiss());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      window.clearTimeout(orderTimer);
      if (isOpen) {
        window.clearTimeout(dismissTimer);
        dismissRemaining = Math.max(0, dismissAt - Date.now());
      }
      return;
    }
    if (isOpen) scheduleDismiss(dismissRemaining || 500);
    else scheduleNext();
  });
  scheduleNext();
}

function initPricing(reduceMotion) {
  const tabs = [...document.querySelectorAll('.price-tab')];
  const body = document.querySelector('#pricing-rows');
  const search = document.querySelector('#service-search');
  const rows = body ? [...body.querySelectorAll('.pricing-row')] : [];
  const empty = document.querySelector('#pricing-empty');
  const count = document.querySelector('#pricing-result-count');
  const sortButton = document.querySelector('#sort-rates');
  const rateColumn = document.querySelector('#rate-column');
  if (!body || !rows.length) return;

  let activeCategory = 'all';
  let searchTerm = '';
  let sortDirection = 'none';
  const hideTimers = new WeakMap();

  const setRowVisible = (row, visible) => {
    window.clearTimeout(hideTimers.get(row));
    if (visible) {
      if (row.hidden) {
        row.hidden = false;
        row.classList.add('is-hiding');
        void row.offsetHeight;
        requestAnimationFrame(() => row.classList.remove('is-hiding'));
      } else {
        row.classList.remove('is-hiding');
      }
      return;
    }
    if (row.hidden) return;
    row.classList.add('is-hiding');
    const timer = window.setTimeout(() => {
      row.hidden = true;
      row.classList.remove('is-hiding');
    }, reduceMotion ? 0 : 270);
    hideTimers.set(row, timer);
  };

  const sortRows = () => {
    if (sortDirection === 'none') return;
    const sign = sortDirection === 'asc' ? 1 : -1;
    const sorted = [...rows].sort((a, b) => (Number(a.dataset.rate) - Number(b.dataset.rate)) * sign);
    sorted.forEach((row) => body.insertBefore(row, empty || null));
  };

  const apply = () => {
    sortRows();
    const term = searchTerm.trim().toLocaleLowerCase();
    let matches = 0;
    rows.forEach((row) => {
      const categoryMatch = activeCategory === 'all' || row.dataset.category === activeCategory;
      const textMatch = !term || row.textContent.toLocaleLowerCase().includes(term);
      const match = categoryMatch && textMatch;
      if (match) matches += 1;
      setRowVisible(row, match);
    });
    if (empty) empty.hidden = matches > 0;
    if (count) count.textContent = `${matches} ${matches === 1 ? 'service' : 'services'}`;
  };

  const selectTab = (tab) => {
    activeCategory = tab.dataset.filter || 'all';
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    apply();
  };

  tabs.forEach((tab) => tab.addEventListener('click', () => selectTab(tab)));
  const tabList = tabs[0]?.parentElement;
  tabList?.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    const currentIndex = tabs.indexOf(document.activeElement);
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    event.preventDefault();
    tabs[nextIndex]?.focus();
    if (tabs[nextIndex]) selectTab(tabs[nextIndex]);
  });
  search?.addEventListener('input', () => {
    searchTerm = search.value;
    apply();
  });

  sortButton?.addEventListener('click', () => {
    sortDirection = sortDirection === 'none' || sortDirection === 'desc' ? 'asc' : 'desc';
    const sortName = sortDirection === 'asc' ? 'ascending' : 'descending';
    sortButton.setAttribute('aria-pressed', 'true');
    sortButton.setAttribute('aria-label', `Sort by rate, ${sortName}`);
    if (rateColumn) rateColumn.setAttribute('aria-sort', sortName);
    apply();
  });

  const initialTab = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0];
  if (initialTab) selectTab(initialTab);
  else apply();
}

function initCalculator(openAccount) {
  const calculator = document.querySelector('#price-calculator');
  const service = document.querySelector('#calculator-service');
  const quantity = document.querySelector('#calculator-quantity');
  const slider = document.querySelector('#calculator-slider');
  const limits = document.querySelector('#calculator-limits');
  const total = document.querySelector('#calculator-total');
  const message = document.querySelector('#calculator-message');
  const order = document.querySelector('#calculator-order');
  if (!calculator || !service || !quantity || !slider || !total) return;

  const formatQuantity = (value) => new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 }).format(value);
  const formatPrice = (value) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
  let isValid = true;

  const updateLimits = () => {
    const option = service.selectedOptions[0];
    const min = Number(option?.dataset.min || 1);
    const max = Number(option?.dataset.max || 1000);
    const step = Math.max(1, Math.floor((max - min) / 1000));
    quantity.min = String(min);
    quantity.max = String(max);
    quantity.step = '1';
    slider.min = String(min);
    slider.max = String(max);
    slider.step = String(step);
    if (limits) limits.textContent = `${formatQuantity(min)}–${formatQuantity(max)}`;
    const current = Number(quantity.value);
    slider.value = String(Math.max(min, Math.min(max, Number.isFinite(current) ? current : min)));
  };

  const calculate = (source = 'quantity') => {
    const option = service.selectedOptions[0];
    const min = Number(option?.dataset.min || 1);
    const max = Number(option?.dataset.max || 1000);
    const rate = Number(option?.dataset.rate || 0);
    const rawText = quantity.value.trim();
    const raw = rawText === '' ? NaN : Number(rawText);
    isValid = Number.isFinite(raw) && raw >= min && raw <= max;
    const clamped = Math.min(max, Math.max(min, Number.isFinite(raw) ? raw : min));
    if (source === 'slider') quantity.value = String(clamped);
    slider.value = String(clamped);
    total.textContent = formatPrice(rate * clamped / 1000);
    if (message) {
      if (isValid) {
        message.textContent = `Rate: ${formatPrice(rate)} per 1,000 · minimum ${formatQuantity(min)}.`;
        message.classList.remove('text-amber-300');
      } else {
        message.textContent = rawText === ''
          ? `Enter a quantity from ${formatQuantity(min)} to ${formatQuantity(max)}. Estimate uses ${formatQuantity(clamped)}.`
          : `Choose ${formatQuantity(min)}–${formatQuantity(max)}. Estimate is clamped to ${formatQuantity(clamped)}.`;
        message.classList.add('text-amber-300');
      }
    }
  };

  service.addEventListener('change', () => { updateLimits(); calculate(); });
  quantity.addEventListener('input', () => calculate('quantity'));
  slider.addEventListener('input', () => calculate('slider'));
  updateLimits();
  calculate();

  order?.addEventListener('click', () => {
    if (!isValid) {
      quantity.focus();
      if (message) message.textContent = 'Please adjust the quantity to the service range before ordering.';
      return;
    }
    openAccount?.('signup');
  });
}

function initApiTabs(reduceMotion) {
  const frame = document.querySelector('.api-frame');
  const code = document.querySelector('#api-code');
  const filename = document.querySelector('#api-filename');
  const codePanel = document.querySelector('#api-code-panel');
  const tabs = [...document.querySelectorAll('.api-language-tab')];
  const copyButton = document.querySelector('#copy-code');
  const copyLabel = document.querySelector('#copy-label');
  if (!frame || !code) return;
  let copyTimer = 0;

  const selectLanguage = (tab) => {
    const language = tab.dataset.apiLanguage;
    const template = document.querySelector(`#snippet-${language}`);
    if (!template) return;
    code.innerHTML = template.innerHTML;
    if (filename) filename.textContent = tab.dataset.filename || `create-order.${language}`;
    if (codePanel) codePanel.setAttribute('aria-label', `${language} API example`);
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    copyButton?.classList.remove('is-copied');
    if (copyLabel) copyLabel.textContent = 'Copy';
    if (copyButton) copyButton.setAttribute('aria-label', `Copy ${language} API example`);
  };

  tabs.forEach((tab) => tab.addEventListener('click', () => selectLanguage(tab)));
  const tabList = tabs[0]?.parentElement;
  tabList?.addEventListener('keydown', (event) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
    const currentIndex = tabs.indexOf(document.activeElement);
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % tabs.length;
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = tabs.length - 1;
    event.preventDefault();
    tabs[nextIndex]?.focus();
    if (tabs[nextIndex]) selectLanguage(tabs[nextIndex]);
  });

  const setCopied = (success) => {
    if (!copyButton) return;
    const language = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true')?.dataset.apiLanguage || 'current';
    copyButton.classList.toggle('is-copied', success);
    copyButton.setAttribute('aria-label', `${success ? 'Copied' : 'Copy'} ${language} API example`);
    if (copyLabel) copyLabel.textContent = success ? 'Copied' : 'Copy';
    window.clearTimeout(copyTimer);
    if (success) copyTimer = window.setTimeout(() => setCopied(false), 1800);
  };

  copyButton?.addEventListener('click', async () => {
    const text = code.textContent.trim();
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        throw new Error('Clipboard API unavailable');
      }
      setCopied(true);
    } catch {
      const scratch = document.createElement('textarea');
      scratch.value = text;
      scratch.setAttribute('readonly', '');
      scratch.style.position = 'fixed';
      scratch.style.opacity = '0';
      document.body.append(scratch);
      scratch.select();
      let copied = false;
      try { copied = document.execCommand('copy'); } catch { copied = false; }
      scratch.remove();
      if (copied) setCopied(true);
      else if (copyLabel) copyLabel.textContent = 'Copy unavailable';
    }
  });

  const selected = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true');
  if (selected) selectLanguage(selected);
}

function initFaq(reduceMotion) {
  const triggers = [...document.querySelectorAll('.faq-trigger')];
  if (!triggers.length) return;

  const setOpen = (trigger, open) => {
    const item = trigger.closest('.faq-item');
    if (!item) return;
    item.dataset.open = String(open);
    trigger.setAttribute('aria-expanded', String(open));
    const answerId = trigger.getAttribute('aria-controls');
    const answer = answerId ? document.getElementById(answerId) : null;
    answer?.setAttribute('aria-hidden', String(!open));
  };

  triggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const willOpen = trigger.getAttribute('aria-expanded') !== 'true';
      triggers.forEach((other) => setOpen(other, other === trigger && willOpen));
    });
    trigger.addEventListener('keydown', (event) => {
      const index = triggers.indexOf(trigger);
      let nextIndex = index;
      if (event.key === 'ArrowDown') nextIndex = (index + 1) % triggers.length;
      else if (event.key === 'ArrowUp') nextIndex = (index - 1 + triggers.length) % triggers.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = triggers.length - 1;
      else return;
      event.preventDefault();
      triggers[nextIndex]?.focus();
    });
  });

  // Normalize the initial HTML state to a single open answer.
  const initial = triggers.find((trigger) => trigger.getAttribute('aria-expanded') === 'true') || triggers[0];
  triggers.forEach((trigger) => setOpen(trigger, trigger === initial));
  if (reduceMotion) document.querySelectorAll('.faq-answer').forEach((answer) => answer.style.transition = 'none');
}

function initCarousel(reduceMotion) {
  const carousel = document.querySelector('#review-carousel');
  const cards = carousel ? [...carousel.querySelectorAll('.review-card')] : [];
  const dots = [...document.querySelectorAll('[data-review-dot]')];
  const previous = document.querySelector('#review-prev');
  const next = document.querySelector('#review-next');
  const position = document.querySelector('#review-position');
  if (!carousel || !cards.length) return;
  let activeIndex = 0;
  let scrollQueued = false;

  const setActive = (index) => {
    activeIndex = Math.max(0, Math.min(cards.length - 1, index));
    dots.forEach((dot, dotIndex) => {
      const active = dotIndex === activeIndex;
      dot.classList.toggle('is-active', active);
      if (active) dot.setAttribute('aria-current', 'true');
      else dot.removeAttribute('aria-current');
    });
    if (position) position.textContent = `${activeIndex + 1} / ${cards.length}`;
  };

  const goTo = (index) => {
    const targetIndex = (index + cards.length) % cards.length;
    const card = cards[targetIndex];
    const left = card.getBoundingClientRect().left - carousel.getBoundingClientRect().left + carousel.scrollLeft;
    carousel.scrollTo({ left, behavior: reduceMotion ? 'auto' : 'smooth' });
    setActive(targetIndex);
  };

  previous?.addEventListener('click', () => goTo(activeIndex - 1));
  next?.addEventListener('click', () => goTo(activeIndex + 1));
  dots.forEach((dot) => dot.addEventListener('click', () => goTo(Number(dot.dataset.reviewDot))));
  carousel.addEventListener('scroll', () => {
    if (scrollQueued) return;
    scrollQueued = true;
    requestAnimationFrame(() => {
      const leftEdge = carousel.getBoundingClientRect().left;
      let nearestIndex = 0;
      let nearestDistance = Infinity;
      cards.forEach((card, index) => {
        const distance = Math.abs(card.getBoundingClientRect().left - leftEdge);
        if (distance < nearestDistance) { nearestDistance = distance; nearestIndex = index; }
      });
      setActive(nearestIndex);
      scrollQueued = false;
    });
  }, { passive: true });
  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); goTo(activeIndex + 1); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); goTo(activeIndex - 1); }
  });

  // Keep the first card flush on load: late layout shifts (fonts/images) can
  // nudge the scroller before the user ever touches it.
  let userScrolled = false;
  carousel.addEventListener('pointerdown', () => { userScrolled = true; }, { passive: true });
  carousel.addEventListener('wheel', () => { userScrolled = true; }, { passive: true });
  const resetStart = () => {
    if (!userScrolled && carousel.scrollLeft > 0) carousel.scrollTo({ left: 0, behavior: 'auto' });
  };
  window.addEventListener('load', resetStart, { once: true });
  if (document.fonts?.ready) document.fonts.ready.then(resetStart).catch(() => {});
}

function initAccountModal() {
  const modal = document.querySelector('#account-modal');
  const dialog = modal?.querySelector('[role="dialog"]');
  const form = document.querySelector('#account-form');
  const email = document.querySelector('#account-email');
  const password = document.querySelector('#account-password');
  const title = document.querySelector('#account-title');
  const description = document.querySelector('#account-description');
  const submit = document.querySelector('#account-submit');
  const message = document.querySelector('#account-message');
  const terms = document.querySelector('#terms-row');
  const termsCheckbox = terms?.querySelector('input[type="checkbox"]');
  const tabs = [...document.querySelectorAll('[data-mode-tab]')];
  const closeButton = document.querySelector('#account-close');
  let previousFocus = null;
  let mode = 'signup';

  const setMode = (nextMode) => {
    mode = nextMode === 'login' ? 'login' : 'signup';
    if (form) form.dataset.mode = mode;
    const signUp = mode === 'signup';
    if (title) title.textContent = signUp ? 'Create your account' : 'Welcome back';
    if (description) description.textContent = signUp
      ? 'Start with a free account and choose a service when you’re ready.'
      : 'Log in to check your balance, services and orders.';
    if (submit) submit.innerHTML = signUp ? 'Create free account <span aria-hidden="true">↗</span>' : 'Log in <span aria-hidden="true">↗</span>';
    if (password) {
      password.autocomplete = signUp ? 'new-password' : 'current-password';
      password.placeholder = signUp ? 'At least 8 characters' : 'Your password';
      password.minLength = signUp ? 8 : 1;
    }
    if (terms) terms.classList.toggle('hidden', !signUp);
    if (termsCheckbox) termsCheckbox.required = signUp;
    tabs.forEach((tab) => {
      const active = tab.dataset.modeTab === mode;
      tab.setAttribute('aria-pressed', String(active));
      tab.classList.toggle('bg-lime', active);
      tab.classList.toggle('font-bold', active);
      tab.classList.toggle('text-night', active);
      tab.classList.toggle('font-semibold', !active);
      tab.classList.toggle('text-muted', !active);
    });
    if (message) message.textContent = '';
  };

  const open = (requestedMode = 'signup') => {
    if (!modal) return;
    previousFocus = document.activeElement;
    setMode(requestedMode);
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('overflow-hidden');
    window.setTimeout(() => email?.focus(), 20);
  };

  const close = () => {
    if (!modal || modal.classList.contains('hidden')) return;
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('overflow-hidden');
    if (previousFocus instanceof HTMLElement) previousFocus.focus();
  };

  document.querySelectorAll('a[href="#signup"]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const menu = document.querySelector('#mobile-menu');
      const toggle = document.querySelector('#menu-toggle');
      const openIcon = document.querySelector('#menu-open-icon');
      const closeIcon = document.querySelector('#menu-close-icon');
      if (link.closest('#mobile-menu')) toggle?.focus();
      if (menu && !menu.hidden) {
        menu.hidden = true;
        toggle?.setAttribute('aria-expanded', 'false');
        toggle?.setAttribute('aria-label', 'Open menu');
        openIcon?.classList.remove('hidden');
        closeIcon?.classList.add('hidden');
      }
      open(link.dataset.accountMode || 'signup');
    });
  });
  tabs.forEach((tab) => tab.addEventListener('click', () => setMode(tab.dataset.modeTab)));
  closeButton?.addEventListener('click', close);
  modal?.addEventListener('click', (event) => { if (event.target === modal) close(); });

  document.addEventListener('keydown', (event) => {
    if (!modal || modal.classList.contains('hidden')) return;
    if (event.key === 'Escape') { close(); return; }
    if (event.key !== 'Tab' || !dialog) return;
    const focusable = [...dialog.querySelectorAll('button:not([disabled]), a[href], input:not([disabled])')]
      .filter((element) => !element.closest('.hidden'));
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last?.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first?.focus(); }
  });

  return open;
}

function initForms() {
  const newsletter = document.querySelector('#newsletter-form');
  const newsletterEmail = document.querySelector('#newsletter-email');
  const newsletterButton = document.querySelector('#newsletter-submit');
  const newsletterMessage = document.querySelector('#newsletter-message');
  const account = document.querySelector('#account-form');
  const accountEmail = document.querySelector('#account-email');
  const accountPassword = document.querySelector('#account-password');
  const accountButton = document.querySelector('#account-submit');
  const accountMessage = document.querySelector('#account-message');

  const validateOnBlur = (input, output, label) => {
    if (!input || !output) return;
    input.addEventListener('blur', () => {
      if (input.validity.valid) return;
      if (input.validity.valueMissing) output.textContent = `${label} is required.`;
      else if (input.validity.typeMismatch) output.textContent = 'Enter a valid email address.';
      else if (input.validity.tooShort) output.textContent = 'Use at least 8 characters for your password.';
    });
    input.addEventListener('input', () => {
      if (input.validity.valid) output.textContent = '';
    });
  };
  validateOnBlur(newsletterEmail, newsletterMessage, 'Email address');
  validateOnBlur(accountEmail, accountMessage, 'Email address');
  validateOnBlur(accountPassword, accountMessage, 'Password');

  const setLoading = (button, busy, label) => {
    if (!button) return;
    button.disabled = busy;
    button.setAttribute('aria-busy', String(busy));
    if (busy) button.innerHTML = `<span class="form-spinner" aria-hidden="true"></span><span>${label}</span>`;
  };
  const showSuccess = (button, text) => {
    if (!button) return;
    button.innerHTML = `<span class="form-check" aria-hidden="true"><svg viewBox="0 0 16 16" class="h-3 w-3" fill="none"><path d="m3 8.5 3 3L13 4.8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></span><span>${text}</span>`;
  };

  newsletter?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!newsletter.checkValidity()) { newsletter.reportValidity(); return; }
    const original = newsletterButton?.innerHTML || '';
    setLoading(newsletterButton, true, 'Checking…');
    if (newsletterMessage) newsletterMessage.textContent = 'Checking your email…';
    window.setTimeout(() => {
      showSuccess(newsletterButton, 'Done');
      if (newsletterMessage) newsletterMessage.textContent = 'Thanks. This demo did not send an email.';
      newsletter.reset();
      window.setTimeout(() => {
        if (!newsletterButton) return;
        newsletterButton.innerHTML = original;
        newsletterButton.disabled = false;
        newsletterButton.setAttribute('aria-busy', 'false');
      }, 1500);
    }, 650);
  });

  account?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!account.checkValidity()) { account.reportValidity(); return; }
    const original = accountButton?.innerHTML || '';
    const mode = account.dataset.mode === 'login' ? 'login' : 'signup';
    setLoading(accountButton, true, mode === 'login' ? 'Checking…' : 'Setting up…');
    if (accountMessage) accountMessage.textContent = 'Checking the form…';
    window.setTimeout(() => {
      showSuccess(accountButton, 'Checked');
      if (accountMessage) accountMessage.textContent = 'Demo only — no account was created.';
      window.setTimeout(() => {
        if (!accountButton) return;
        accountButton.innerHTML = original;
        accountButton.disabled = false;
        accountButton.setAttribute('aria-busy', 'false');
      }, 1500);
    }, 650);
  });
}

function initStepProgress(reduceMotion) {
  const cards = [...document.querySelectorAll('#how-it-works .step-card')];
  const fill = document.querySelector('#step-line-fill');
  if (!cards.length || !fill) return;
  const line = fill.parentElement;
  const reached = new Set();
  const markReached = (card) => {
    if (reached.has(card)) return;
    reached.add(card);
    card.classList.add('step-reached');
  };
  if (reduceMotion) {
    cards.forEach(markReached);
    fill.style.transform = 'scaleY(1)';
    return;
  }
  const update = () => {
    const rect = line.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - rect.top) / rect.height));
    fill.style.transform = `scaleY(${progress})`;
    cards.forEach((card, index) => {
      if (progress >= (index + 0.5) / cards.length) markReached(card);
    });
  };
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => { onTick(); });
  };
  const onTick = () => { ticking = false; update(); };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  update();
}

function initSpotlight(reduceMotion) {
  if (reduceMotion) return;
  const cards = [...document.querySelectorAll('#features .feature-card, .about-spotlight .feature-card')];
  if (!cards.length) return;
  cards.forEach((card) => {
    let resetTimer = 0;
    card.addEventListener('pointermove', (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      window.clearTimeout(resetTimer);
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', `${x.toFixed(1)}%`);
      card.style.setProperty('--my', `${y.toFixed(1)}%`);
    });
    card.addEventListener('pointerleave', () => {
      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        card.style.setProperty('--mx', '50%');
        card.style.setProperty('--my', '50%');
      }, 260);
    });
  });
}

function initUvButtons() {
  if (window.matchMedia && !window.matchMedia('(hover: hover)').matches) return;
  const buttons = [...document.querySelectorAll('.btn-primary')];
  buttons.forEach((button) => {
    if (button.dataset.uv || button.querySelector(':scope > .uv-inner')) return;
    button.dataset.uv = '1';
    button.classList.add('uv-btn');
    const inner = document.createElement('span');
    inner.className = 'uv-inner';
    inner.setAttribute('aria-hidden', 'false');
    while (button.firstChild) inner.append(button.firstChild);
    inner.querySelectorAll('svg').forEach((icon) => icon.classList.add('uv-icon'));
    button.append(inner);
    const fold = document.createElement('span');
    fold.className = 'uv-fold';
    fold.setAttribute('aria-hidden', 'true');
    const points = document.createElement('span');
    points.className = 'uv-points';
    points.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < 10; i += 1) {
      const point = document.createElement('span');
      point.className = 'uv-point';
      points.append(point);
    }
    button.append(fold, points);
  });
}

function initStepActive(reduceMotion) {
  if (reduceMotion || !('IntersectionObserver' in window)) return;
  const cards = [...document.querySelectorAll('#how-it-works .step-card')];
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('step-active');
      } else {
        entry.target.classList.remove('step-active');
      }
    });
  }, { threshold: .35 });
  cards.forEach((card) => observer.observe(card));
}



function initIntro(reduceMotion) {
  if (reduceMotion) return;
  let seen = false;
  try {
    seen = sessionStorage.getItem('pulsegrow-intro-seen') === '1';
    if (!seen) sessionStorage.setItem('pulsegrow-intro-seen', '1');
  } catch (error) {
    seen = false;
  }
  if (seen) return;
  const items = [...document.querySelectorAll('[data-intro-order]')];
  if (!items.length) return;
  document.body.classList.add('intro-run');
  items.forEach((item) => item.style.setProperty('--intro-delay', `${640 + (Number(item.dataset.introOrder) - 1) * 105}ms`));
  window.setTimeout(() => {
    document.body.classList.remove('intro-run');
    items.forEach((item) => item.style.removeProperty('--intro-delay'));
  }, 1750);
}

function initGhostText(reduceMotion) {
  const ghosts = [...document.querySelectorAll('[data-ghost-text]')];
  if (!ghosts.length || reduceMotion) return;
  let queued = false;
  const update = () => {
    const viewHeight = window.innerHeight || document.documentElement.clientHeight;
    ghosts.forEach((ghost) => {
      const rect = ghost.parentElement.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > viewHeight) return;
      const offset = Math.max(-22, Math.min(22, (rect.top + rect.height / 2 - viewHeight / 2) * -.035));
      ghost.style.setProperty('--ghost-offset', `${offset}px`);
    });
    queued = false;
  };
  const schedule = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
  update();
}


function initMarquees() {
  const setHidden = () => document.body.classList.toggle('is-page-hidden', document.hidden);
  setHidden();
  document.addEventListener('visibilitychange', setHidden);
}

function initServicePicker(reduceMotion) {
  const picker = document.querySelector('[data-service-picker]');
  if (!picker) return;
  const tabs = [...picker.querySelectorAll('[data-service-tab]')];
  const panel = picker.querySelector('#service-picker-panel');
  const title = picker.querySelector('#service-picker-title');
  const copy = picker.querySelector('#service-picker-copy');
  const category = picker.querySelector('#service-picker-category');
  const panelIcon = picker.querySelector('#service-picker-icon');
  const linkLabel = picker.querySelector('#service-picker-link-label');
  const panelImage = picker.querySelector('#service-picker-image');
  const defaultImage = './assets/pulsegrow-platform-showcase.png';
  if (panelImage) {
    panelImage.addEventListener('error', () => {
      if (!panelImage.src.endsWith(defaultImage)) panelImage.src = defaultImage;
    });
  }
  if (!tabs.length || !panel || !title || !copy || !category || !panelIcon || !linkLabel || !panelImage) return;

  const catalog = {
    youtube: { image: './assets/youtube-platform-showcase.png', title: 'YouTube services', copy: 'Compare example options for channels, videos and engagement. Every order includes a clear start estimate, live status tracking and a listed refill window, so you can plan uploads, campaigns and launches with confidence before you spend.', category: 'Video', mark: 'YT', items: [['Subscribers', '$0.32'], ['Views', '$0.44'], ['Likes', '$0.60']] },
    facebook: { image: './assets/facebook-platform-showcase.png', title: 'Facebook services', copy: 'Browse example options for pages, posts and video content. Each service lists its rate, minimum order and delivery estimate up front, so it is easy to match the right boost to your growth goals and budget.', category: 'Social', mark: 'f', items: [['Followers', '$0.24'], ['Page likes', '$0.29'], ['Post reach', '$0.18']] },
    instagram: { image: './assets/Gemini_Generated_Image_dogsjndogsjndogs-removebg-preview.png', title: 'Instagram services', copy: 'Explore example options for profiles, posts, stories and engagement. Mix follower growth, likes, views and story reach in one order, and track every change from your dashboard in real time.', category: 'Social', mark: 'IG', items: [['Followers', '$1.20'], ['Likes', '$0.19'], ['Views', '$0.33']] },
    tiktok: { image: './assets/Gemini_Generated_Image_lsz714lsz714lsz7-Photoroom.png', title: 'TikTok services', copy: 'Explore example options for profiles, short videos and engagement. Push new uploads, seasonal campaigns or creator collaborations with predictable pacing and a refill window shown before checkout.', category: 'Video', mark: 'TT', items: [['Views', '$0.21'], ['Followers', '$0.27'], ['Likes', '$0.38']] },
    telegram: { image: './assets/Gemini_Generated_Image_by4syqby4syqby4s-Photoroom.png', title: 'Telegram services', copy: 'See example options for channels, members and post reach. Build a steady audience base for announcements, community posts and launches, with clear rates and delivery windows listed for every option.', category: 'Channels', mark: 'TG', items: [['Members', '$0.29'], ['Post views', '$0.42'], ['Reactions', '$0.55']] },
    x: { image: './assets/x-platform-showcase.png', title: 'X / Twitter services', copy: 'Review example options for audience and post engagement. Grow your following, amplify threads and keep timelines active with services that show their minimums, rates and expected delivery speed.', category: 'Social', mark: 'X', items: [['Followers', '$0.38'], ['Likes', '$0.24'], ['Reposts', '$0.31']] },
    linkedin: { image: './assets/linkedin-platform-showcase.png', title: 'LinkedIn services', copy: 'Browse example options for profiles, pages and professional posts. Add steady profile views, page followers and reactions to strengthen your presence with networks and clients on a budget you control.', category: 'Professional', mark: 'in', items: [['Followers', '$0.46'], ['Page views', '$0.38'], ['Reactions', '$0.28']] },
    discord: { image: './assets/discord-platform-showcase.png', title: 'Discord services', copy: 'Explore example options for community and server engagement. Welcome new members, keep channels active and grow server visibility with packages that list exact rates and start estimates before you order.', category: 'Community', mark: 'DS', items: [['Members', '$0.55'], ['Server joins', '$0.65'], ['Reactions', '$0.32']] },
    spotify: { image: './assets/spotify-platform-showcase.png', title: 'Spotify services', copy: 'Compare example options for tracks, listeners and artist profiles. Give new releases a strong first-week push and grow your monthly audience with rates, minimums and delivery windows shown up front.', category: 'Audio', mark: '♪', items: [['Plays', '$0.75'], ['Followers', '$0.45'], ['Listeners', '$1.20']] },
    twitch: { image: './assets/twitch-platform-showcase.png', title: 'Twitch services', copy: 'Browse example options for channels, streams and live content. Lure new watchers into premieres and live sessions with delivery estimates and refill policies listed clearly before purchase.', category: 'Streaming', mark: 'TW', items: [['Followers', '$0.62'], ['Views', '$0.88'], ['Live views', '$0.92']] },
    soundcloud: { image: './assets/soundcloud-platform-showcase.png', title: 'SoundCloud services', copy: 'Explore example options for audio plays, profiles and engagement. Increase plays, saves and followers for tracks and albums with steady delivery and transparent per-1k rates on every option.', category: 'Audio', mark: 'SC', items: [['Plays', '$0.41'], ['Followers', '$0.52'], ['Likes', '$0.37']] },
    traffic: { image: './assets/traffic-platform-showcase.png', title: 'Website traffic services', copy: 'Review example options for visits, audience reach and referrals. Send targeted traffic to landing pages, stores or campaigns and follow every hit from your dashboard with clear start estimates.', category: 'Traffic', mark: '↗', items: [['Visits', '$0.12'], ['Targeted visits', '$0.25'], ['Referrals', '$0.36']] },
  };

  let panelMotionFrame = 0;
  const refreshPanelMotion = () => {
    panel.classList.remove('is-updating');
    window.cancelAnimationFrame(panelMotionFrame);
    if (reduceMotion) return;
    panelMotionFrame = window.requestAnimationFrame(() => panel.classList.add('is-updating'));
  };

  const replayPanelArt = () => {
    if (!panelImage) return;
    panelImage.classList.remove('service-panel-art-fade');
    void panelImage.offsetWidth;
    panelImage.classList.add('service-panel-art-fade');
  };

  const setPanelImage = (src) => {
    if (!panelImage || !src) return;
    if (panelImage.getAttribute('src') === src) {
      replayPanelArt();
      return;
    }
    const apply = () => { panelImage.src = src; };
    if (panelImage.complete && panelImage.naturalWidth) apply();
    else panelImage.addEventListener('load', apply, { once: true });
    replayPanelArt();
  };

  const select = (tab, focus = false) => {
    const key = tab.dataset.serviceTab;
    const service = catalog[key];
    if (!service) return;
    tabs.forEach((item) => {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      item.classList.toggle('is-active', selected);
    });
    panel.setAttribute('aria-labelledby', tab.id);
    panel.dataset.activePlatform = key;
    title.textContent = service.title;
    copy.textContent = service.copy;
    category.textContent = service.category;
    panelIcon.textContent = service.mark;
    const platformName = tab.querySelector('.service-picker-tab-name')?.textContent.trim() || key;
    linkLabel.textContent = `View ${platformName} services`;
    setPanelImage(service.image || defaultImage);
    refreshPanelMotion();
    if (focus) tab.focus();
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (event) => {
      let nextIndex = null;
      if (event.key === 'ArrowRight') nextIndex = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') nextIndex = 0;
      else if (event.key === 'End') nextIndex = tabs.length - 1;
      if (nextIndex === null) return;
      event.preventDefault();
      select(tabs[nextIndex], true);
    });
  });

  const initialTab = tabs.find((tab) => tab.getAttribute('aria-selected') === 'true') || tabs[0];
  select(initialTab);
}

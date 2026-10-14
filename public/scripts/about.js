/* PulseGrow About page: applies the editable ABOUT_PAGE_DATA object in public/scripts/about-data.js. */
(function initAboutContent() {
  const ready = (callback) => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', callback, { once: true });
    else callback();
  };

  const getPath = (source, path) => path.split('.').reduce((value, key) => value?.[key], source);

  ready(() => {
    const data = window.ABOUT_PAGE_DATA;
    if (!data) return;

    document.querySelectorAll('[data-about-copy]').forEach((element) => {
      const value = getPath(data, element.dataset.aboutCopy);
      if (typeof value === 'string') element.textContent = value;
    });

    const story = document.querySelector('[data-about-story]');
    if (story && Array.isArray(data.story?.paragraphs)) {
      story.replaceChildren(...data.story.paragraphs.map((copy) => {
        const paragraph = document.createElement('p');
        paragraph.textContent = copy;
        return paragraph;
      }));
    }

    document.querySelectorAll('[data-about-stat]').forEach((card) => {
      const stat = data.stats?.[Number(card.dataset.aboutStat)];
      if (!stat) return;
      const label = card.querySelector('p:last-child');
      if (label) label.textContent = stat.label;
      const counter = card.querySelector('.count-value');
      if (counter && Number.isFinite(stat.target)) {
        counter.dataset.target = String(stat.target);
        counter.dataset.decimals = String(stat.decimals || 0);
        counter.textContent = new Intl.NumberFormat('en-US', {
          minimumFractionDigits: stat.decimals || 0,
          maximumFractionDigits: stat.decimals || 0
        }).format(stat.target);
        const suffix = stat.value.replace(/^[\d.,]+/, '');
        if (counter.nextSibling) counter.nextSibling.nodeValue = suffix;
      } else {
        const value = card.querySelector('p:first-child');
        if (value) value.textContent = stat.value;
      }
    });

    document.querySelectorAll('[data-about-values] .feature-card').forEach((card, index) => {
      const value = data.values?.[index];
      if (!value) return;
      const title = card.querySelector('h3');
      const copy = card.querySelector('p');
      if (title) title.textContent = value.title;
      if (copy) copy.textContent = value.copy;
    });

    document.querySelectorAll('[data-about-faq] .faq-item').forEach((item, index) => {
      const faq = data.faq?.[index];
      if (!faq) return;
      const question = item.querySelector('[data-faq-question]');
      const answer = item.querySelector('[data-faq-answer]');
      if (question) question.textContent = faq.question;
      if (answer) answer.textContent = faq.answer;
    });
  });
}());

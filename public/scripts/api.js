/* Growoxa API docs page: renders the API_PAGE_DATA config in public/scripts/api-data.js.
   The page never calls a live API — every response shown is sample data. */
function initApiDocs() {
  const ready = (callback) => {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', callback, { once: true });
    else callback();
  };

  ready(() => {
    const data = window.API_PAGE_DATA;
    if (!data) return;

    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches ?? false;
    if (!reduceMotion) document.body.classList.add('js-motion');

    const config = data.config || {};
    const baseUrl = config.API_BASE_URL || '';
    const envVar = config.API_KEY_ENV_VAR || 'PULSEGROW_API_KEY';
    const keyPlaceholder = config.API_KEY_PLACEHOLDER || 'YOUR_API_KEY';
    const ENV = '__API_KEY_ENV__';

    const LANGUAGES = [
      { id: 'curl', label: 'cURL', file: 'request.sh' },
      { id: 'php', label: 'PHP', file: 'request.php' },
      { id: 'python', label: 'Python', file: 'request.py' },
      { id: 'node', label: 'Node.js', file: 'request.mjs' }
    ];
    let activeLanguage = 'curl';

    /* ------------------------------------------------------------------ *
     * Text helpers
     * ------------------------------------------------------------------ */

    const escapeHtml = (value) => String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

    // Small inline markup for authored copy: `code`, **bold**, [[label|href]].
    const renderInline = (value) => escapeHtml(value)
      .replace(/`([^`]+)`/g, '<code class="doc-inline-code">$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="doc-strong">$1</strong>')
      .replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '<a class="doc-link" href="$2">$1</a>');

    /* ------------------------------------------------------------------ *
     * Minimal syntax highlighter (uses the home page .syntax-* palette)
     * ------------------------------------------------------------------ */

    const GRAMMARS = {
      bash: [
        ['comment', /#[^\n]*/],
        ['string', /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/],
        ['variable', /\$\{?\w+\}?/],
        ['method', /\bcurl\b/],
        ['property', /\B--?[A-Za-z][\w-]*/],
        ['number', /\b\d+(?:\.\d+)?\b/]
      ],
      php: [
        ['comment', /\/\/[^\n]*|#[^\n]*|\/\*[\s\S]*?\*\//],
        ['string', /'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/],
        ['variable', /\$\w+/],
        ['keyword', /(?:<\?php|\?>|\b(?:array|true|false|null|new|return|if|else|elseif|foreach|for|as|function|echo|const|use|require)\b)/],
        ['keyword', /\b[A-Z][A-Z0-9_]{3,}\b/],
        ['method', /\b[A-Za-z_]\w*(?=\s*\()/],
        ['number', /\b\d+(?:\.\d+)?\b/],
        ['operator', /[=+\-*/%<>!&|^~,:;(){}\[\]]/]
      ],
      python: [
        ['comment', /#[^\n]*/],
        ['string', /"""[\s\S]*?"""|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/],
        ['keyword', /\b(?:import|from|as|def|return|await|async|if|else|elif|for|in|while|try|except|with|None|True|False|not|and|or|class|lambda)\b/],
        ['method', /\b[A-Za-z_]\w*(?=\s*\()/],
        ['number', /\b\d+(?:\.\d+)?\b/],
        ['operator', /[=+\-*/%<>!&|^~,:;(){}\[\]]/]
      ],
      node: [
        ['comment', /\/\/[^\n]*|\/\*[\s\S]*?\*\//],
        ['string', /`(?:\\.|[^`\\])*`|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"/],
        ['keyword', /\b(?:const|let|var|async|await|function|return|new|import|from|export|default|if|else|for|of|in|try|catch|finally|throw|true|false|null|undefined|this)\b/],
        ['property', /\b[A-Za-z_$]\w*(?=\s*:)/],
        ['method', /\b[A-Za-z_$]\w*(?=\s*\()/],
        ['number', /\b\d+(?:\.\d+)?\b/],
        ['operator', /[=+\-*/%<>!&|^~,:;(){}\[\]]/]
      ],
      json: [
        ['property', /"(?:\\.|[^"\\])*"(?=\s*:)/],
        ['string', /"(?:\\.|[^"\\])*"/],
        ['keyword', /\b(?:true|false|null)\b/],
        ['number', /-?\b\d+(?:\.\d+)?\b/],
        ['operator', /[{}\[\],:]/]
      ]
    };

    const highlight = (code, language) => {
      const rules = GRAMMARS[language];
      if (!rules) return escapeHtml(code);
      const pattern = new RegExp(rules.map(([, source]) => `(${source.source})`).join('|'), 'gm');
      let output = '';
      let last = 0;
      let match = pattern.exec(code);
      while (match) {
        if (match[0] === '') { pattern.lastIndex += 1; match = pattern.exec(code); continue; }
        if (match.index > last) output += escapeHtml(code.slice(last, match.index));
        const index = match.slice(1).findIndex((group) => group !== undefined);
        output += `<span class="syntax-${rules[index][0]}">${escapeHtml(match[0])}</span>`;
        last = match.index + match[0].length;
        match = pattern.exec(code);
      }
      output += escapeHtml(code.slice(last));
      return output;
    };

    /* ------------------------------------------------------------------ *
     * Code sample builders (one per language, read the key from the env)
     * ------------------------------------------------------------------ */

    const withKey = (fields) => [['key', ENV], ...Object.entries(fields)];

    const buildSnippet = (language, entries) => {
      const pairs = entries.map(([name, value]) => {
        if (value === ENV) {
          if (language === 'curl') return `  -d "key=\$${envVar}"`;
          if (language === 'php') return `        'key' => getenv('${envVar}'),`;
          if (language === 'python') return `        "key": os.environ["${envVar}"],`;
          return `    key: process.env.${envVar},`;
        }
        if (language === 'curl') return `  -d "${name}=${String(value)}"`;
        if (language === 'php') {
          const printed = typeof value === 'number' ? String(value) : `'${String(value).replace(/'/g, "\\'")}'`;
          return `        '${name}' => ${printed},`;
        }
        if (language === 'python') {
          const printed = typeof value === 'number' ? String(value) : `"${String(value).replace(/"/g, '\\"')}"`;
          return `        "${name}": ${printed},`;
        }
        const printed = typeof value === 'number' ? String(value) : `'${String(value).replace(/'/g, "\\'")}'`;
        return `    ${name}: ${printed},`;
      });

      if (language === 'curl') {
        return [`curl -X POST "${baseUrl}"`, ...pairs].join(' \\\n');
      }
      if (language === 'php') {
        return [
          '<?php',
          '',
          `$endpoint = '${baseUrl}';`,
          '',
          '$ch = curl_init($endpoint);',
          '',
          'curl_setopt_array($ch, [',
          '    CURLOPT_POST => true,',
          '    CURLOPT_RETURNTRANSFER => true,',
          '    CURLOPT_TIMEOUT => 30,',
          '    CURLOPT_POSTFIELDS => http_build_query([',
          ...pairs,
          '    ]),',
          ']);',
          '',
          '$result = json_decode(curl_exec($ch), true);',
          'curl_close($ch);',
          ''
        ].join('\n');
      }
      if (language === 'python') {
        return [
          'import os',
          '',
          'import requests',
          '',
          'response = requests.post(',
          `    "${baseUrl}",`,
          '    data={',
          ...pairs,
          '    },',
          '    timeout=30,',
          ')',
          '',
          'result = response.json()',
          ''
        ].join('\n');
      }
      return [
        `const response = await fetch('${baseUrl}', {`,
        "  method: 'POST',",
        "  headers: { 'Content-Type': 'application/x-www-form-urlencoded' },",
        '  body: new URLSearchParams({',
        ...pairs,
        '  }),',
        '});',
        '',
        'const result = await response.json();',
        ''
      ].join('\n');
    };

    /* ------------------------------------------------------------------ *
     * Shared copy + language state
     * ------------------------------------------------------------------ */

    const copyStore = new Map();
    let uid = 0;

    const liveRegion = document.createElement('p');
    liveRegion.className = 'sr-only';
    liveRegion.setAttribute('role', 'status');
    liveRegion.setAttribute('aria-live', 'polite');
    document.body.append(liveRegion);

    const announce = (message) => { liveRegion.textContent = message; };

    const copyHtml = (label, copyUid = '') => `
      <button type="button" class="copy-code-button doc-copy" data-copy data-copy-uid="${escapeHtml(copyUid)}" aria-label="${escapeHtml(label)}">
        <svg data-copy-icon viewBox="0 0 20 20" class="h-3.5 w-3.5" fill="none" aria-hidden="true"><rect x="7" y="7" width="9" height="10" rx="2" stroke="currentColor" stroke-width="1.5"/><path d="M13 4.5H5.5A1.5 1.5 0 0 0 4 6v8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        <svg class="copy-success-icon h-3.5 w-3.5" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="m4.5 10.5 3.5 3.5 7.5-8" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <span data-copy-label>Copy</span>
      </button>`;

    const writeToClipboard = async (text) => {
      try {
        if (navigator.clipboard?.writeText && window.isSecureContext) {
          await navigator.clipboard.writeText(text);
          return true;
        }
        throw new Error('Clipboard API unavailable');
      } catch {
        const scratch = document.createElement('textarea');
        scratch.value = text;
        scratch.setAttribute('readonly', '');
        scratch.style.position = 'fixed';
        scratch.style.top = '0';
        scratch.style.opacity = '0';
        document.body.append(scratch);
        scratch.select();
        let copied = false;
        try { copied = document.execCommand('copy'); } catch { copied = false; }
        scratch.remove();
        return copied;
      }
    };

    document.addEventListener('click', async (event) => {
      const button = event.target instanceof Element ? event.target.closest('[data-copy]') : null;
      if (!button) return;
      const entry = copyStore.get(button.dataset.copyUid);
      if (!entry) return;
      const success = await writeToClipboard(entry.text);
      const label = button.querySelector('[data-copy-label]');
      button.classList.toggle('is-copied', success);
      if (label) label.textContent = success ? 'Copied' : 'Copy failed';
      if (!success) {
        // Fall back to selecting the text so Ctrl+C still works.
        const node = button.closest('.doc-code-block, .doc-baseurl, .quick-fact')?.querySelector('code');
        if (node) {
          const range = document.createRange();
          range.selectNodeContents(node);
          const selection = window.getSelection();
          selection?.removeAllRanges();
          selection?.addRange(range);
        }
      }
      announce(success ? `Copied ${entry.label} to the clipboard` : `Could not copy ${entry.label}. The text is selected — press Control or Command plus C.`);
      window.clearTimeout(Number(button.dataset.copyTimer));
      button.dataset.copyTimer = String(window.setTimeout(() => {
        button.classList.remove('is-copied');
        if (label) label.textContent = 'Copy';
      }, 2000));
    });

    /* ------------------------------------------------------------------ *
     * Code block component
     * ------------------------------------------------------------------ */

    const requestBlocks = [];

    const tabsHtml = (blockUid, title) => `
      <div class="api-language-tabs" role="tablist" aria-label="${escapeHtml(`Example language for ${title}`)}">
        ${LANGUAGES.map((language) => `
          <button type="button" role="tab" class="api-language-tab" id="tab-${blockUid}-${language.id}"
            aria-controls="code-${blockUid}" aria-selected="${language.id === activeLanguage}"
            tabindex="${language.id === activeLanguage ? 0 : -1}" data-lang="${language.id}">${escapeHtml(language.label)}</button>`).join('')}
      </div>`;

    const renderRequestBlock = (options) => {
      const blockUid = `c${(uid += 1)}`;
      const { title, fields, variant } = options;
      const label = variant ? `${title} — ${variant}` : title;
      return {
        html: `
          <div class="doc-code-block" data-code-block data-uid="${blockUid}">
            <div class="doc-code-head">
              <span class="doc-code-lang" data-code-lang>${escapeHtml(LANGUAGES.find((l) => l.id === activeLanguage).label)}</span>
              ${tabsHtml(blockUid, label)}
              ${copyHtml(`Copy ${label} ${LANGUAGES.find((l) => l.id === activeLanguage).label} example`, blockUid)}
            </div>
            <div class="doc-code-body" id="code-${blockUid}" role="tabpanel"
              aria-labelledby="tab-${blockUid}-${activeLanguage}" tabindex="0" data-code-scroll>
              <pre class="api-code"><code class="doc-code" data-code-target></code></pre>
            </div>
          </div>`,
        blockUid,
        fields,
        label,
        variant
      };
    };

    const renderResponseBlock = (options) => {
      const blockUid = `c${(uid += 1)}`;
      const { title, response } = options;
      const label = `${title} example response`;
      copyStore.set(blockUid, { text: response, label });
      return `
        <div class="doc-code-block" data-uid="${blockUid}">
          <div class="doc-code-head">
            <span class="doc-code-lang">JSON</span>
            ${copyHtml(`Copy ${label}`)}
          </div>
          <div class="doc-code-body" role="region" aria-label="${escapeHtml(label)}" tabindex="0" data-code-scroll>
            <pre class="api-code"><code class="doc-code">${highlight(response, 'json')}</code></pre>
          </div>
        </div>`;
    };

    const requestBlockHtml = (options) => {
      const block = renderRequestBlock(options);
      requestBlocks.push(block);
      return block.html;
    };

    const paintRequests = () => {
      requestBlocks.forEach((block) => {
        const wrapper = document.querySelector(`[data-uid="${block.blockUid}"]`);
        if (!wrapper) return;
        const target = wrapper.querySelector('[data-code-target]');
        const body = wrapper.querySelector('.doc-code-body');
        const langLabel = wrapper.querySelector('[data-code-lang]');
        const language = LANGUAGES.find((item) => item.id === activeLanguage);
        const text = buildSnippet(activeLanguage, withKey(block.fields));
        if (target) target.innerHTML = highlight(text, activeLanguage === 'curl' ? 'bash' : activeLanguage);
        if (langLabel) langLabel.textContent = language.label;
        copyStore.set(block.blockUid, { text, label: `${block.label} ${language.label} example` });
        const copyButton = wrapper.querySelector('[data-copy]');
        if (copyButton) {
          copyButton.dataset.copyUid = block.blockUid;
          copyButton.setAttribute('aria-label', `Copy ${block.label} ${language.label} example`);
          const label = copyButton.querySelector('[data-copy-label]');
          if (label) label.textContent = 'Copy';
          copyButton.classList.remove('is-copied');
        }
        wrapper.querySelectorAll('.api-language-tab').forEach((tab) => {
          const selected = tab.dataset.lang === activeLanguage;
          tab.setAttribute('aria-selected', String(selected));
          tab.tabIndex = selected ? 0 : -1;
        });
        if (body) body.setAttribute('aria-labelledby', `tab-${block.blockUid}-${activeLanguage}`);
      });
    };

    /* ------------------------------------------------------------------ *
     * Block renderers
     * ------------------------------------------------------------------ */

    const tableHtml = (columns, rows, caption) => `
      <div class="table-scroll doc-table-wrap" tabindex="0" role="region" aria-label="${escapeHtml(caption || 'Reference table')}">
        <table class="doc-table">
          ${caption ? `<caption class="sr-only">${escapeHtml(caption)}</caption>` : ''}
          <thead><tr>${columns.map((column) => `<th scope="col">${escapeHtml(column)}</th>`).join('')}</tr></thead>
          <tbody>
            ${rows.map((row) => `<tr>${row.map((cell, index) => {
              if (index === 0 && cell.startsWith('`')) return `<th scope="row"><code class="doc-inline-code">${escapeHtml(cell.slice(1, -1))}</code></th>`;
              return `<td>${renderInline(cell)}</td>`;
            }).join('')}</tr>`).join('')}
          </tbody>
        </table>
      </div>`;

    const paramsTableHtml = (params) => `
      <div class="table-scroll doc-table-wrap" tabindex="0" role="region" aria-label="Request parameters">
        <table class="doc-table doc-table--params">
          <caption class="sr-only">Request parameters</caption>
          <thead><tr><th scope="col">Parameter</th><th scope="col">Description</th></tr></thead>
          <tbody>
            ${params.map((param) => `
              <tr>
                <th scope="row"><code class="doc-inline-code">${escapeHtml(param.name)}</code>${param.required ? '' : '<span class="doc-param-optional">(optional)</span>'}</th>
                <td>${renderInline(param.description)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;

    const responseFieldsHtml = (fields) => `
      <div class="table-scroll doc-table-wrap" tabindex="0" role="region" aria-label="Response fields">
        <table class="doc-table doc-table--fields">
          <caption class="sr-only">Response fields</caption>
          <thead><tr><th scope="col">Field</th><th scope="col">Description</th></tr></thead>
          <tbody>
            ${fields.map((field) => `
              <tr>
                <th scope="row"><code class="doc-inline-code">${escapeHtml(field.name)}</code></th>
                <td>${renderInline(field.description)}</td>
              </tr>`).join('')}
          </tbody>
        </table>
      </div>`;

    const blocks = {
      prose: (block) => `
        <div class="doc-prose" data-api-reveal>
          ${block.paragraphs.map((paragraph) => `<p>${renderInline(paragraph)}</p>`).join('')}
        </div>`,

      steps: (block) => `
        <div class="doc-steps-wrap" data-api-reveal>
          ${block.title ? `<h3 class="doc-block-title">${escapeHtml(block.title)}</h3>` : ''}
          <ol class="doc-steps">
            ${block.items.map((item, index) => `
              <li class="doc-step">
                <span class="doc-step-index" aria-hidden="true">${index + 1}</span>
                <div>
                  <h4 class="doc-step-title">${escapeHtml(item.title)}</h4>
                  <p>${renderInline(item.copy)}</p>
                </div>
              </li>`).join('')}
          </ol>
        </div>`,

      callout: (block) => `
        <div class="doc-callout doc-callout--${escapeHtml(block.tone || 'info')}" data-api-reveal>
          ${block.icon === 'key'
            ? `<img class="doc-callout-icon" src="../assets/pulsegrow-api-key.svg" width="160" height="160" alt="" loading="lazy" decoding="async" />`
            : `<span class="doc-callout-mark" aria-hidden="true">${block.tone === 'warn' ? '!' : 'i'}</span>`}
          <div class="doc-callout-body">
            <p class="doc-callout-title">${escapeHtml(block.title)}</p>
            <p>${renderInline(block.copy)}</p>
          </div>
        </div>`,

      'api-info': () => `
        <div class="api-info-card" data-api-reveal aria-labelledby="api-info-title">
          <div class="api-info-head">
            <div class="api-info-heading">
              <span class="api-info-icon" aria-hidden="true">
                <svg viewBox="0 0 20 20" fill="none"><path d="M7 4.5 3.5 10 7 15.5M13 4.5l3.5 5-3.5 6M11.5 3.5 8.5 16.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
              </span>
              <div>
                <p class="api-info-kicker">Growoxa API</p>
                <h3 id="api-info-title" class="api-info-title">API information</h3>
              </div>
            </div>
            <span class="api-info-version">${escapeHtml(config.API_VERSION || 'v1')}</span>
          </div>
          <dl class="api-info-grid">
            <div class="api-info-row">
              <dt>HTTP method</dt>
              <dd><code class="api-info-value api-info-value--method">${escapeHtml(config.HTTP_METHOD || 'POST')}</code></dd>
            </div>
            <div class="api-info-row">
              <dt>API URL</dt>
              <dd><code class="api-info-value api-info-value--url">${escapeHtml(baseUrl)}</code></dd>
            </div>
            <div class="api-info-row">
              <dt>Request format</dt>
              <dd><code class="api-info-value">${escapeHtml(config.CONTENT_TYPE || 'application/x-www-form-urlencoded')}</code></dd>
            </div>
            <div class="api-info-row">
              <dt>Response format</dt>
              <dd><code class="api-info-value api-info-value--json">JSON</code></dd>
            </div>
          </dl>
        </div>`,

      baseurl: () => {
        const blockUid = `c${(uid += 1)}`;
        copyStore.set(blockUid, { text: baseUrl, label: 'API base URL' });
        return `
          <div class="doc-baseurl" data-api-reveal>
            <div>
              <p class="doc-baseurl-label">Base URL</p>
              <p class="doc-baseurl-value"><code class="doc-inline-code">${escapeHtml(baseUrl)}</code></p>
              <p class="doc-baseurl-note">Version ${escapeHtml(config.API_VERSION || 'v1')} &middot; ${escapeHtml(config.HTTP_METHOD || 'POST')} &middot; ${escapeHtml(config.CONTENT_TYPE || 'application/x-www-form-urlencoded')}</p>
            </div>
            ${copyHtml('Copy the API base URL', blockUid)}
          </div>`;
      },

      flow: () => `
        <div class="api-flow" data-api-reveal>
          <img class="api-flow-image" src="../assets/pulsegrow-api-flow.svg" width="1200" height="400"
            alt="" loading="lazy" decoding="async" />
          <ol class="api-flow-labels">
            <li><span class="api-flow-index" aria-hidden="true">01</span>Your app or site</li>
            <li><span class="api-flow-index" aria-hidden="true">02</span>Growoxa API</li>
            <li><span class="api-flow-index" aria-hidden="true">03</span>Order delivery &amp; status</li>
          </ol>
        </div>`,

      keycard: () => `
        <div class="doc-keycard" data-api-reveal>
          <div class="doc-keycard-head">
            <img class="doc-keycard-icon" src="../assets/pulsegrow-api-key.svg" width="160" height="160" alt="" loading="lazy" decoding="async" />
            <div>
              <h3 class="doc-block-title">Your API key</h3>
              <p>Your key lives in your account area only. Generate it from <strong>Account &rarr; API keys</strong>, keep it in an environment variable on your server and never commit it.</p>
            </div>
          </div>
          <div class="doc-key-mask-row">
            <span class="doc-key-mask" aria-hidden="true">&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;</span>
            <span class="status-badge status-badge--muted">Not connected</span>
          </div>
          <div class="doc-keycard-actions">
            <a class="btn-primary min-h-11 px-5 text-xs" href="${escapeHtml(config.ACCOUNT_URL || '/dashboard/account/')}">Manage your API keys</a>
            <a class="btn-secondary min-h-11 px-5 text-xs" href="${escapeHtml(config.DOCS_URL || '/api/docs/')}">Read the documentation</a>
          </div>
          <p class="doc-keycard-todo">The key is shown <strong>once</strong>, right after you generate it — copy it then. Revoke it from the same screen the moment you think it may have leaked.</p>
        </div>`,

      snippet: (block) => `
        <div class="doc-snippet" data-api-reveal>
          ${block.title ? `<h3 class="doc-block-title">${escapeHtml(block.title)}</h3>` : ''}
          ${block.copy ? `<p class="doc-block-copy">${renderInline(block.copy)}</p>` : ''}
          ${requestBlockHtml({ title: block.title || 'Example request', fields: block.fields })}
          ${block.response ? `
            <p class="doc-subhead">Example response</p>
            ${renderResponseBlock({ title: block.title || 'Example', response: block.response })}` : ''}
          ${blocks.notes({ notes: block.notes || [] })}
        </div>`,

      endpoint: (block) => `
        <article class="doc-endpoint panel-card" data-api-reveal aria-labelledby="${escapeHtml(block.action)}-${escapeHtml(block.title).toLowerCase().replace(/\s+/g, '-')}">
          <div class="doc-endpoint-head">
            <span class="doc-endpoint-icon" aria-hidden="true">
              <svg viewBox="0 0 20 20" fill="none"><path d="M7 4.5 3.5 10 7 15.5M13 4.5l3.5 5-3.5 6M11.5 3.5 8.5 16.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </span>
            <span class="doc-method">${escapeHtml(block.method || 'POST')}</span>
            <div>
              <h3 class="doc-endpoint-title" id="${escapeHtml(block.action)}-${escapeHtml(block.title).toLowerCase().replace(/\s+/g, '-')}">${escapeHtml(block.title)}</h3>
              <p class="doc-endpoint-desc">${renderInline(block.description)}</p>
            </div>
          </div>
          <p class="doc-endpoint-action"><span class="doc-endpoint-action-label">Action</span><code class="doc-inline-code">action=${escapeHtml(block.action)}</code></p>

          <h4 class="doc-subhead">Parameters</h4>
          ${paramsTableHtml(block.params || [])}

          <h4 class="doc-subhead">Example request</h4>
          ${requestBlockHtml({ title: block.title, fields: block.fields, variant: 'request' })}

          ${(block.moreExamples || []).map((example) => `
            <h4 class="doc-subhead">${escapeHtml(example.title)}</h4>
            ${requestBlockHtml({ title: block.title, fields: example.fields, variant: example.title })}
            ${example.response ? `<p class="doc-subhead">Example response</p>${renderResponseBlock({ title: `${block.title} — ${example.title}`, response: example.response })}` : ''}
          `).join('')}

          <h4 class="doc-subhead">Example response</h4>
          ${renderResponseBlock({ title: block.title, response: block.response })}

          ${block.responseFields ? `<h4 class="doc-subhead">Response fields</h4>${responseFieldsHtml(block.responseFields)}` : ''}
          ${blocks.notes({ notes: block.notes || [] })}
        </article>`,

      table: (block) => `
        <div data-api-reveal>
          ${block.caption ? `<p class="doc-subhead">${escapeHtml(block.caption)}</p>` : ''}
          ${tableHtml(block.columns, block.rows)}
        </div>`,

      'status-table': (block) => `
        <div class="table-scroll doc-table-wrap" data-api-reveal tabindex="0" role="region" aria-label="Order status values">
          <table class="doc-table doc-table--status">
            <caption class="sr-only">Order status values</caption>
            <thead><tr><th scope="col">Status</th><th scope="col">Meaning</th></tr></thead>
            <tbody>
              ${block.rows.map((row) => `
                <tr>
                  <th scope="row"><span class="status-badge status-badge--${escapeHtml(row.tone)}">${escapeHtml(row.label)}</span></th>
                  <td>${renderInline(row.meaning)}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>`,

      checklist: (block) => `
        <ul class="doc-checklist" data-api-reveal>
          ${block.items.map((item) => `<li><span class="doc-check" aria-hidden="true">✓</span><span>${renderInline(item)}</span></li>`).join('')}
        </ul>`,

      timeline: (block) => `
        <ol class="doc-timeline" data-api-reveal>
          ${block.items.map((item) => `
            <li class="doc-timeline-item">
              <span class="doc-timeline-version">${escapeHtml(item.version)}</span>
              <div class="doc-timeline-body">
                <p class="doc-timeline-date">${escapeHtml(item.date)}</p>
                <h3 class="doc-timeline-title">${escapeHtml(item.title)}</h3>
                <p>${renderInline(item.copy)}</p>
              </div>
            </li>`).join('')}
        </ol>`,

      notes: (block) => (block.notes && block.notes.length
        ? `<ul class="doc-notes">${block.notes.map((note) => `<li>${renderInline(note)}</li>`).join('')}</ul>`
        : '')
    };

    /* ------------------------------------------------------------------ *
     * Render the documentation column
     * ------------------------------------------------------------------ */

    const main = document.querySelector('[data-doc-main]');
    if (main) {
      main.innerHTML = data.sections.map((section) => `
        <section id="${escapeHtml(section.id)}" class="doc-section" data-doc-section>
          <header class="doc-section-head">
            <p class="doc-section-eyebrow">${escapeHtml(section.eyebrow)}</p>
            <h2 class="doc-section-title">${escapeHtml(section.title)}</h2>
          </header>
          ${section.blocks.map((block) => (blocks[block.type] ? blocks[block.type](block) : '')).join('')}
        </section>`).join('');
    }

    /* ------------------------------------------------------------------ *
     * Sidebar navigation, filter and scroll spy
     * ------------------------------------------------------------------ */

    const navList = document.querySelector('[data-doc-nav]');
    const navEmpty = document.querySelector('[data-doc-empty]');
    const indicator = document.querySelector('[data-doc-indicator]');
    const panel = document.querySelector('[data-doc-toc-panel]');
    const toggle = document.querySelector('[data-doc-toc-toggle]');
    const sections = [...document.querySelectorAll('[data-doc-section]')];

    if (navList && sections.length) {
      navList.innerHTML = data.sections.map((section, index) => `
        <li data-nav-item data-index="${index}">
          <a class="doc-nav-link" href="#${escapeHtml(section.id)}" data-nav-link data-target="${escapeHtml(section.id)}">
            <span class="doc-nav-index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
            <span>${escapeHtml(section.label)}</span>
          </a>
        </li>`).join('');
    }

    const navItems = [...document.querySelectorAll('[data-nav-item]')];
    const navLinks = [...document.querySelectorAll('[data-nav-link]')];

    const moveIndicator = (link) => {
      if (!indicator || !link) return;
      const item = link.closest('[data-nav-item]');
      if (!item) return;
      indicator.style.transform = `translateY(${item.offsetTop}px)`;
      indicator.style.height = `${item.offsetHeight}px`;
      indicator.style.opacity = '1';
    };

    let activeId = '';
    const setActive = (id) => {
      if (id === activeId) return;
      activeId = id;
      navLinks.forEach((link) => {
        const isActive = link.dataset.target === id;
        link.classList.toggle('is-active', isActive);
        if (isActive) moveIndicator(link);
      });
    };

    const updateActive = () => {
      const line = 150;
      let current = sections[0]?.id;
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top - line <= 0) current = section.id;
      });
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
        current = sections[sections.length - 1].id;
      }
      if (current) setActive(current);
    };

    if (sections.length) {
      let queued = false;
      const onScroll = () => {
        if (queued) return;
        queued = true;
        window.requestAnimationFrame(() => { updateActive(); queued = false; });
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', () => { updateActive(); moveIndicator(document.querySelector('.doc-nav-link.is-active')); }, { passive: true });
      updateActive();
      window.setTimeout(updateActive, 120);
    }

    if (toggle && panel) {
      toggle.addEventListener('click', () => {
        const isOpen = toggle.getAttribute('aria-expanded') === 'true';
        toggle.setAttribute('aria-expanded', String(!isOpen));
        panel.classList.toggle('is-open', !isOpen);
        if (!isOpen) moveIndicator(document.querySelector('.doc-nav-link.is-active'));
      });
      navLinks.forEach((link) => link.addEventListener('click', () => {
        if (window.matchMedia('(max-width: 1023.5px)').matches) {
          toggle.setAttribute('aria-expanded', 'false');
          panel.classList.remove('is-open');
        }
      }));
    }

    const search = document.querySelector('#doc-search');
    if (search && navItems.length) {
      search.addEventListener('input', () => {
        const query = search.value.trim().toLowerCase();
        let visible = 0;
        navItems.forEach((item) => {
          const match = !query || item.textContent.toLowerCase().includes(query);
          item.hidden = !match;
          if (match) visible += 1;
        });
        if (navEmpty) navEmpty.hidden = visible > 0;
        moveIndicator(document.querySelector('.doc-nav-link.is-active'));
      });
    }

    /* ------------------------------------------------------------------ *
     * Language tabs (selection is shared across every endpoint)
     * ------------------------------------------------------------------ */

    paintRequests();

    document.addEventListener('click', (event) => {
      const tab = event.target instanceof Element ? event.target.closest('.api-language-tab') : null;
      if (!tab || tab.dataset.lang === activeLanguage) return;
      activeLanguage = tab.dataset.lang;
      paintRequests();
    });

    document.addEventListener('keydown', (event) => {
      const tab = event.target instanceof Element ? event.target.closest('.api-language-tab') : null;
      if (!tab) return;
      if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return;
      const tabs = [...tab.parentElement.querySelectorAll('.api-language-tab')];
      const index = tabs.indexOf(tab);
      let next = index;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') next = 0;
      if (event.key === 'End') next = tabs.length - 1;
      event.preventDefault();
      const target = tabs[next];
      if (!target) return;
      target.focus();
      if (target.dataset.lang === activeLanguage) return;
      activeLanguage = target.dataset.lang;
      paintRequests();
    });

    /* ------------------------------------------------------------------ *
     * Quick facts (base URL is copied from the config object)
     * ------------------------------------------------------------------ */

    const quickFacts = document.querySelector('[data-quick-facts]');
    if (quickFacts) {
      const baseUid = `c${(uid += 1)}`;
      copyStore.set(baseUid, { text: baseUrl, label: 'API base URL' });
      quickFacts.innerHTML = [
        { label: 'Method', value: config.HTTP_METHOD || 'POST', note: '`application/x-www-form-urlencoded` body' },
        { label: 'Format', value: 'JSON', note: 'Responses only — requests are form fields' },
        { label: 'Auth', value: 'key', note: `Your API key (\`${keyPlaceholder}\`) on every request` },
        { label: 'Base URL', value: baseUrl, note: 'Send every request here', copy: baseUid }
      ].map((fact) => `
        <article class="quick-fact" data-api-reveal>
          <p class="quick-fact-label">${escapeHtml(fact.label)}</p>
          <p class="quick-fact-value${fact.copy ? ' quick-fact-value--code' : ''}">${escapeHtml(fact.value)}</p>
          <p class="quick-fact-note">${renderInline(fact.note)}</p>
          ${fact.copy ? copyHtml('Copy the API base URL', fact.copy) : ''}
        </article>`).join('');
    }

    /* ------------------------------------------------------------------ *
     * Who is it for
     * ------------------------------------------------------------------ */

    const audiences = document.querySelector('[data-audiences]');
    if (audiences && Array.isArray(data.audiences)) {
      audiences.innerHTML = data.audiences.map((item) => `
        <article class="soft-card premium-card doc-audience-card p-6" data-api-reveal>
          <span class="mini-icon" aria-hidden="true">
            <svg class="doc-audience-icon" width="30" height="30" focusable="false">
              <use href="../assets/pulsegrow-api-audiences.svg#${escapeHtml(item.icon)}" />
            </svg>
          </span>
          <h3 class="mt-5 text-base font-semibold text-white">${escapeHtml(item.title)}</h3>
          <p class="mt-2 text-xs leading-6 text-muted">${escapeHtml(item.copy)}</p>
        </article>`).join('');
    }

    /* ------------------------------------------------------------------ *
     * FAQ (reuses the home page accordion markup and app.js behaviour)
     * ------------------------------------------------------------------ */

    const faqList = document.querySelector('[data-api-faq]');
    if (faqList && Array.isArray(data.faq)) {
      faqList.innerHTML = data.faq.map((item, index) => {
        const answerId = `api-faq-a${index + 1}`;
        return `
          <article class="faq-item rounded-2xl border border-white/[0.08] bg-[#0d1a13] px-5 sm:px-6" data-open="false">
            <h3><button class="faq-trigger flex w-full items-center justify-between gap-5 py-5 text-left text-sm font-semibold"
              aria-expanded="false" aria-controls="${answerId}">
              <span>${escapeHtml(item.question)}</span>
              <span class="faq-chevron flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/10 text-lg font-normal text-slate-300 transition">
                <svg viewBox="0 0 16 16" class="h-3.5 w-3.5" fill="none" aria-hidden="true"><path d="M8 3v10M3 8h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
              </span>
            </button></h3>
            <div id="${answerId}" class="faq-answer" aria-hidden="true"><div><p class="pb-5 pr-10 text-xs leading-6 text-muted">${renderInline(item.answer)}</p></div></div>
          </article>`;
      }).join('');
    }
  });
}

/* Route-aware bootstrap: next/link reuses the document, so this script
   registers its initializer with the shared interaction runtime instead of
   running exactly once at evaluation time. A classic full document load still
   runs it directly. */
(function registerWithRuntime() {
  const source = document.currentScript ? document.currentScript.src : null;
  if (source && window.__siteRuntime) window.__siteRuntime.register(source, initApiDocs);
  else if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initApiDocs, { once: true });
  else initApiDocs();
}());

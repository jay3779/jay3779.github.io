/**
 * Semantic HTML Templates for The Triviality Register
 * - Homepage (index.html) with interactive Anatomy of a Brush-Off & Composer Dialog
 * - Static Crawlable Essay Pages (posts/<slug>/index.html)
 * - Zero-CDN Safe Portable Decoder (decoder.html)
 */

const { escapeHtml, sanitizeUrl } = require('./markdown');
const { BURTON_SOURCE, SPECIMEN_LENSES } = require('./specimens');

const DISPATCH_STAGES = [
  {
    stage: 1,
    slug: 'triage-desk',
    label: 'Triage desk',
    theme: 'Priority Inversion',
    anchorTitle: 'Lady Bracknell at the Triage Desk',
    anchorUrl: 'https://b.jaysha.ws/posts/lady-bracknell-at-the-triage-desk/',
  },
  {
    stage: 2,
    slug: 'review-request',
    label: 'Review request',
    theme: 'Gritted-Teeth Deflection',
    anchorTitle: 'Gritted-Teeth Laughter and the Fruit-Juice Pivot',
    anchorUrl: 'https://b.jaysha.ws/posts/gritted-teeth-laughter-fruit-juice-pivot/',
  },
  {
    stage: 3,
    slug: 'review-rejection',
    label: 'Review rejection',
    theme: 'Subversion & Ambiguity',
    anchorTitle: 'The Three Weapons of Institutional Subversion',
    anchorUrl: 'https://b.jaysha.ws/posts/three-weapons-of-subversion/',
  },
  {
    stage: 4,
    slug: 'legal-escalation',
    label: 'Legal escalation',
    theme: 'Delayed Backlash',
    anchorTitle: 'The Delayed Sting',
    anchorUrl: 'https://b.jaysha.ws/posts/delayed-sting-vulnerable-backlash/',
  },
  {
    stage: 5,
    slug: 'disciplined-response',
    label: 'Disciplined response',
    theme: 'Disciplined Insolence',
    anchorTitle: 'The Art of Disciplined Insolence',
    anchorUrl: 'https://b.jaysha.ws/posts/art-of-disciplined-insolence/',
  },
];

function renderHeader(rootPrefix, activePage) {
  return `<header role="banner" class="site-header">
  <div class="editor-container">
    <div class="title-row">
      <a class="brand" href="/">The Triviality Register</a>
      <div class="ecosystem-nav" aria-label="Workspace and Companion Tools Navigation">
        <a class="menu-item" href="https://w.jaysha.ws" rel="me">Library</a>
        <a class="menu-item" href="https://f.jaysha.ws">Research</a>
        <a class="menu-item" href="https://u.jaysha.ws/tools/">Calculators</a>
        <a class="menu-item" href="https://d.jaysha.ws">Workbench</a>
        <a class="menu-item is-active" href="/" aria-current="page">Essays</a>
        <button type="button" id="theme-toggle" class="menu-item" aria-label="Toggle Light and Dark color scheme">Theme</button>
      </div>
    </div>
    <p class="caption">
      Regulatory complaint handling &amp; The Psychology of Triviality · Dual-delivery static &amp; DEFLATE portable URLs
    </p>
    <nav class="sub-nav" aria-label="Primary">
      <a class="menu-item${activePage === 'index' ? ' is-active' : ''}" href="/"${activePage === 'index' ? ' aria-current="page"' : ''}>Essays</a>
      <a class="menu-item${activePage === 'dispatches' ? ' is-active' : ''}" href="/dispatches/"${activePage === 'dispatches' ? ' aria-current="page"' : ''}>Field dispatches</a>
      <a class="menu-item${activePage === 'decoder' ? ' is-active' : ''}" href="/decoder.html"${activePage === 'decoder' ? ' aria-current="page"' : ''}>Portable decoder</a>
      <a class="menu-item" href="${BURTON_SOURCE.url}" target="_blank" rel="noopener noreferrer">Burton source essay</a>
      ${activePage === 'index' ? '<button type="button" class="menu-item btn-solid" id="openComposerBtn">Compose portable note</button>' : ''}
    </nav>
  </div>
</header>`;
}

function renderFooter(rootPrefix) {
  return `<footer role="contentinfo" class="site-footer">
  <div class="editor-container footer-inner">
    <div class="footer-meta">
      <span><strong>Controller:</strong> <a href="mailto:dc@jaysha.ws">dc@jaysha.ws</a></span>
      <span class="sep" aria-hidden="true">·</span>
      <span><strong>Erasure:</strong> <a href="mailto:erase@f.jaysha.ws">erase@f.jaysha.ws</a></span>
      <span class="sep" aria-hidden="true">·</span>
      <a href="https://w.jaysha.ws" rel="me">w.jaysha.ws</a>
      <span class="sep" aria-hidden="true">·</span>
      <a href="https://f.jaysha.ws">f.jaysha.ws</a>
      <span class="sep" aria-hidden="true">·</span>
      <a href="https://u.jaysha.ws/tools/">u.jaysha.ws</a>
      <span class="sep" aria-hidden="true">·</span>
      <a href="https://d.jaysha.ws">d.jaysha.ws</a>
      <span class="sep" aria-hidden="true">·</span>
      <code>b.jaysha.ws</code>
    </div>
    <p>Inspired by <cite>${escapeHtml(BURTON_SOURCE.title)}</cite> by ${escapeHtml(BURTON_SOURCE.author)} (${escapeHtml(BURTON_SOURCE.publication)}, ${escapeHtml(BURTON_SOURCE.date)}). Dual-delivery static site &amp; DEFLATE portable links compatible with <a href="${rootPrefix}decoder.html">itty-bitty URLs</a>.</p>
  </div>
</footer>`;
}

function renderThemeScript() {
  return `
    (function initThemeToggle() {
      const btn = document.getElementById('theme-toggle');
      const root = document.documentElement;
      const STORAGE_KEY = 'jayshaws_theme';
      function applyTheme(mode) {
        if (mode === 'light' || mode === 'dark') {
          root.setAttribute('data-theme', mode);
          if (btn) btn.textContent = mode === 'light' ? 'Theme: Light' : 'Theme: Dark';
        } else {
          root.removeAttribute('data-theme');
          if (btn) btn.textContent = 'Theme';
        }
      }
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'light' || saved === 'dark') applyTheme(saved);
      } catch {}
      if (btn) {
        btn.addEventListener('click', () => {
          const current = root.getAttribute('data-theme');
          const next = !current ? 'light' : current === 'light' ? 'dark' : 'auto';
          applyTheme(next);
          try {
            if (next === 'auto') localStorage.removeItem(STORAGE_KEY);
            else localStorage.setItem(STORAGE_KEY, next);
          } catch {}
        });
      }
    })();
  `;
}

function renderToastMarkup() {
  return `<div class="toast-region" role="region" aria-label="Notifications">
  <div id="statusToast" class="toast-popover" popover="manual">
    <span id="statusToastText"></span>
    <button type="button" class="btn" popovertarget="statusToast" popovertargetaction="hide">Close</button>
  </div>
</div>
<p class="visually-hidden">Screen reader announcements</p>
<div id="liveAnnouncer" class="visually-hidden" aria-live="polite" aria-atomic="true"></div>`;
}

function renderToastScript() {
  return `
    let toastTimer = null;
    let lastTriggerEl = null;

    function announceStatus(message) {
      if (typeof document.ariaNotify === 'function') {
        document.ariaNotify(message);
      } else {
        const live = document.getElementById('liveAnnouncer');
        if (live) {
          live.textContent = '';
          requestAnimationFrame(() => { live.textContent = message; });
        }
      }
    }

    function showToast(message, triggerEl) {
      const toast = document.getElementById('statusToast');
      const text = document.getElementById('statusToastText');
      if (!toast || !text) return;
      lastTriggerEl = triggerEl || document.activeElement;
      text.textContent = message;
      announceStatus(message);
      if (typeof toast.showPopover === 'function') {
        if (!toast.matches(':popover-open')) toast.showPopover();
      } else {
        toast.classList.add(':popover-open');
      }
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        if (toast.contains(document.activeElement)) return;
        hideToast(false);
      }, 4000);
    }

    function hideToast(restoreFocus) {
      const toast = document.getElementById('statusToast');
      if (!toast) return;
      if (typeof toast.hidePopover === 'function') {
        if (toast.matches(':popover-open')) toast.hidePopover();
      } else {
        toast.classList.remove(':popover-open');
      }
      if (restoreFocus && lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
    }

    const toastEl = document.getElementById('statusToast');
    if (toastEl) {
      toastEl.addEventListener('toggle', (ev) => {
        if (ev.newState === 'closed' && lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
          lastTriggerEl.focus();
        }
      });
    }
  `;
}

function renderIndexPage(posts, siteOrigin, dispatchesCount = 0) {
  const themes = ['All themes', ...Array.from(new Set(posts.map((p) => p.theme)))];
  const initialLens = SPECIMEN_LENSES[0];

  const lensButtons = SPECIMEN_LENSES.map(
    (lens, idx) =>
      `<button type="button" role="tab" class="lens-tab" id="tab-${lens.id}" aria-selected="${idx === 0 ? 'true' : 'false'}" aria-controls="specimen-stage" data-lens="${lens.id}">${escapeHtml(lens.label)}</button>`
  ).join('\n          ');

  const themeButtons = themes
    .map(
      (theme, idx) =>
        `<button type="button" class="filter-chip" data-theme-filter="${escapeHtml(theme)}" aria-pressed="${idx === 0 ? 'true' : 'false'}">${escapeHtml(theme)}</button>`
    )
    .join('\n          ');

  const postCards = posts
    .map((post) => {
      const portableAbs = `${siteOrigin.replace(/\/$/, '')}/${post.url}`;
      return `<article class="essay-entry node-card" data-theme="${escapeHtml(post.theme)}" data-search="${escapeHtml(
        `${post.title} ${post.subtitle} ${post.description} ${post.theme} ${post.burtonPremise}`.toLowerCase()
      )}">
        <div class="node-top">
          <span class="essay-theme">${escapeHtml(post.theme)}</span>
          <span class="node-code"><time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time> · ${escapeHtml(post.readingTime)} · ${post.compressedSize}B portable</span>
        </div>
        <h3><a href="${escapeHtml(post.staticPath)}">${escapeHtml(post.title)}</a></h3>
        <p class="essay-summary">${escapeHtml(post.description)}</p>
        <p class="essay-premise"><strong>Burton premise:</strong> ${escapeHtml(post.burtonPremise)}</p>
        <div class="essay-actions">
          <a class="menu-item btn-solid" href="${escapeHtml(post.staticPath)}">Read essay</a>
          <a class="menu-item" href="${escapeHtml(post.url)}">Open portable view</a>
          <button type="button" class="menu-item copy-portable-btn" data-url="${escapeHtml(portableAbs)}">Copy portable link</button>
        </div>
      </article>`;
    })
    .join('\n      ');

  const premiseAccordion = posts
    .map(
      (post) => `<details name="burton-map">
        <summary>${escapeHtml(post.theme)}: ${escapeHtml(post.title)}</summary>
        <p>${escapeHtml(post.burtonPremise)}. <a href="${escapeHtml(post.staticPath)}">Read the full essay</a> or <a href="${escapeHtml(post.url)}">inspect the ${post.compressedSize}-byte compressed URL</a>.</p>
      </details>`
    )
    .join('\n      ');

  const originClean = siteOrigin.replace(/\/$/, '');
  const ogImage = `${originClean}/og-images/index.svg`;
  const homeJsonLd = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          '@id': `${originClean}/#website`,
          url: `${originClean}/`,
          name: 'The Triviality Register',
          description:
            'Five essays examining regulatory complaint handling through Neel Burton’s Psychology of Triviality, with live brush-off decoding and portable URLs.',
        },
        {
          '@type': 'Blog',
          '@id': `${originClean}/#blog`,
          url: `${originClean}/`,
          name: 'The Triviality Register',
          isPartOf: { '@id': `${originClean}/#website` },
          blogPost: posts.map((p) => ({
            '@type': 'BlogPosting',
            headline: p.title,
            url: `${originClean}/${p.staticPath}`,
            datePublished: p.date,
          })),
        },
        {
          '@type': 'FAQPage',
          mainEntity: [
            {
              '@type': 'Question',
              name: 'What is institutional priority inversion in regulatory complaint handling?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'It occurs when complaint handlers treat minor formatting or tone preferences as grave breaches while dismissing substantive statutory failures as out-of-remit trivia.',
              },
            },
            {
              '@type': 'Question',
              name: 'How do bureaucracies use polite ambiguity to evade review?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Vague assurances that feedback is noted for learning avoid issuing an explicit refusal, denying complainants a clear target for internal review or ombudsman escalation.',
              },
            },
            {
              '@type': 'Question',
              name: 'What is the delayed sting in regulatory complaint escalations?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Polite pre-escalation tolerance often flips abruptly into punitive labels such as unreasonable complainant behaviour once a complainant becomes isolated or vulnerable.',
              },
            },
            {
              '@type': 'Question',
              name: 'What does Neel Burton’s vulnerability stop-rule mean for complaint handling?',
              acceptedAnswer: {
                '@type': 'Answer',
                text: 'Casual dismissal becomes indefensible when directed at someone genuinely distressed; fair procedure requires functional adjustments and calm documentary precision.',
              },
            },
          ],
        },
      ],
    },
    null,
    2
  ).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#111111" media="(prefers-color-scheme: dark)">
  <title>The Triviality Register | Regulatory Complaint Handling</title>
  <link rel="canonical" href="${escapeHtml(originClean)}/">
  <link rel="me" href="https://w.jaysha.ws">
  <meta name="description" content="Five essays examining regulatory complaint handling through Neel Burton’s Psychology of Triviality, with live brush-off decoding and portable URLs.">
  <meta property="og:title" content="The Triviality Register | Regulatory Complaint Handling">
  <meta property="og:description" content="Five essays examining regulatory complaint handling through Neel Burton’s Psychology of Triviality, with live brush-off decoding and portable URLs.">
  <meta property="og:url" content="${escapeHtml(originClean)}/">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${homeJsonLd}</script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to main content</a>
  ${renderHeader('', 'index')}

  <main id="main-content">
    <section class="hero" aria-labelledby="hero-title">
      <div class="shell hero-grid">
        <div class="hero-thesis">
          <h1 id="hero-title">The Psychology of Triviality</h1>
          <p class="hero-deck">A field guide to the trivialities of regulatory complaint handling: how institutions treat formatting like treason, statutory duties like trifles, and persistence like misconduct.</p>
          <p class="hero-source">Grounded in <cite>${escapeHtml(BURTON_SOURCE.title)}: ${escapeHtml(BURTON_SOURCE.subtitle)}</cite> by ${escapeHtml(BURTON_SOURCE.author)} (${escapeHtml(BURTON_SOURCE.publication)}, ${escapeHtml(BURTON_SOURCE.date)}). Every essay publishes as both a static page and a self-contained compressed URL.</p>
          <div class="hero-actions">
            <a class="btn btn-primary" href="${escapeHtml(posts[0].staticPath)}">Start with Essay 1</a>
            <a class="btn" href="#essays">Browse all ${posts.length} essays</a>
            <a class="btn" href="/dispatches/">Field dispatches${dispatchesCount > 0 ? ` (${dispatchesCount})` : ''}</a>
          </div>
        </div>

        <aside class="specimen-panel" aria-labelledby="specimen-heading">
          <div class="specimen-header">
            <h2 id="specimen-heading">Anatomy of a brush-off</h2>
            <p>Select one of Neel Burton's four mechanisms to decode standard regulatory closure boilerplate.</p>
          </div>
          <div class="lens-tabs" role="tablist" aria-label="Burton triviality lenses">
          ${lensButtons}
          </div>
          <div id="specimen-stage" role="tabpanel" aria-labelledby="tab-${initialLens.id}">
            <blockquote class="specimen-letter" id="specimenQuote">${escapeHtml(initialLens.quotedPhrase)}</blockquote>
            <dl class="specimen-breakdown">
              <div>
                <dt>Burton lens: <span id="specimenSection">${escapeHtml(initialLens.burtonSection)}</span></dt>
                <dd id="specimenMechanism">${escapeHtml(initialLens.mechanism)}</dd>
              </div>
              <div class="specimen-counter">
                <dt>Disciplined counter-move</dt>
                <dd id="specimenCounter">${escapeHtml(initialLens.counterMove)}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </section>

    <section class="catalog-section" id="essays" aria-labelledby="catalog-heading">
      <div class="shell">
        <div class="catalog-toolbar">
          <div class="catalog-heading-row">
            <h2 id="catalog-heading">Dispatches from the complaint desk</h2>
            <p class="result-count" id="resultCount">Showing ${posts.length} of ${posts.length} essays</p>
          </div>
          <search aria-label="Filter essays">
            <div class="inputrow">
              <label for="essaySearch">Search</label>
              <input type="search" id="essaySearch" placeholder="Keyword (e.g. Bracknell, Wilde, backlash, fruit juice)...">
            </div>
            <div class="theme-filters" role="group" aria-label="Filter by Burton theme">
          ${themeButtons}
            </div>
          </search>
        </div>

        <div class="essay-ledger" id="essayLedger">
      ${postCards}
        </div>

        <div class="empty-results" id="emptyResults" hidden>
          <p>No essays match that filter. Clear the search field or select <strong>All themes</strong> to view all ${posts.length} launch essays.</p>
          <button type="button" class="btn" id="resetFiltersBtn" style="margin-block-start:0.75rem;">Reset filters</button>
        </div>

        <section class="premise-accordion" aria-label="Premise-to-essay index">
          <h2>How Burton's premises map across the series</h2>
      ${premiseAccordion}
        </section>
      </div>
    </section>
  </main>

  <dialog id="composerDialog" class="composer-dialog" closedby="any" aria-labelledby="composerTitle">
    <div class="dialog-header">
      <h2 id="composerTitle">Compose a portable complaint dispatch</h2>
      <form method="dialog">
        <button type="submit" class="btn" value="close">Close</button>
      </form>
    </div>
    <p class="caption" style="margin-block-end:0.85rem;">Compress short Markdown directly in your browser using native DEFLATE streams into a zero-backend <code>decoder.html#...</code> link.</p>
    <form class="composer-form" id="composerForm">
      <div class="inputrow">
        <label for="composeTitle">Title</label>
        <input type="text" id="composeTitle" required maxlength="64" placeholder="e.g. The Out-of-Remit Reflex">
      </div>
      <div class="inputblock">
        <label for="composeBody">Markdown text</label>
        <textarea id="composeBody" rows="6" required placeholder="Write a short note on a regulatory triviality..."></textarea>
      </div>
      <div style="display:flex;gap:0.65rem;flex-wrap:wrap;">
        <button type="submit" class="btn btn-primary">Generate portable link</button>
        <button type="button" class="btn" id="loadExampleNoteBtn">Load sample note</button>
      </div>
      <div class="composer-output" id="composerOutput" hidden>
        <p id="composerStats" style="font-size:0.85rem;color:var(--ink-muted);"></p>
        <div class="composer-url" id="composerUrlText"></div>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
          <a class="btn btn-primary" id="composerPreviewLink" href="decoder.html">Preview in decoder</a>
          <button type="button" class="btn" id="composerCopyBtn">Copy link</button>
        </div>
      </div>
    </form>
  </dialog>

  ${renderToastMarkup()}
  ${renderFooter('')}

  <script>
    const SPECIMENS = ${JSON.stringify(SPECIMEN_LENSES)};
    ${renderThemeScript()}
    ${renderToastScript()}

    // Interactive Anatomy of a Brush-Off tabs
    const tabs = Array.from(document.querySelectorAll('.lens-tab'));
    const stage = document.getElementById('specimen-stage');
    const qEl = document.getElementById('specimenQuote');
    const sEl = document.getElementById('specimenSection');
    const mEl = document.getElementById('specimenMechanism');
    const cEl = document.getElementById('specimenCounter');

    function activateLens(lensId) {
      const lens = SPECIMENS.find((item) => item.id === lensId);
      if (!lens) return;
      tabs.forEach((tab) => {
        const active = tab.dataset.lens === lensId;
        tab.setAttribute('aria-selected', active ? 'true' : 'false');
      });
      stage.setAttribute('aria-labelledby', 'tab-' + lens.id);
      qEl.textContent = lens.quotedPhrase;
      sEl.textContent = lens.burtonSection;
      mEl.textContent = lens.mechanism;
      cEl.textContent = lens.counterMove;
    }

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => activateLens(tab.dataset.lens));
    });

    // Live search & theme filtering
    let activeTheme = 'All themes';
    const searchInput = document.getElementById('essaySearch');
    const filterButtons = Array.from(document.querySelectorAll('.filter-chip'));
    const entries = Array.from(document.querySelectorAll('.essay-entry'));
    const countEl = document.getElementById('resultCount');
    const emptyEl = document.getElementById('emptyResults');

    function applyFilters() {
      const query = (searchInput.value || '').trim().toLowerCase();
      let visible = 0;
      entries.forEach((entry) => {
        const matchesTheme = activeTheme === 'All themes' || entry.dataset.theme === activeTheme;
        const matchesQuery = !query || (entry.dataset.search || '').includes(query);
        const show = matchesTheme && matchesQuery;
        entry.hidden = !show;
        if (show) visible += 1;
      });
      countEl.textContent = 'Showing ' + visible + ' of ' + entries.length + ' essays';
      emptyEl.hidden = visible > 0;
    }

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeTheme = btn.dataset.themeFilter;
        filterButtons.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        applyFilters();
      });
    });

    searchInput.addEventListener('input', applyFilters);
    document.getElementById('resetFiltersBtn').addEventListener('click', () => {
      searchInput.value = '';
      activeTheme = 'All themes';
      filterButtons.forEach((b, idx) => b.setAttribute('aria-pressed', idx === 0 ? 'true' : 'false'));
      applyFilters();
      searchInput.focus();
    });

    // Copy portable link buttons
    document.addEventListener('click', async (ev) => {
      const btn = ev.target.closest('.copy-portable-btn');
      if (!btn) return;
      const url = btn.getAttribute('data-url');
      try {
        await navigator.clipboard.writeText(url);
        showToast('Portable URL copied to clipboard.', btn);
      } catch {
        showToast('Clipboard blocked; open portable view to copy from address bar.', btn);
      }
    });

    // In-browser CompressionStream Composer (<dialog>)
    const composerDialog = document.getElementById('composerDialog');
    const openComposerBtn = document.getElementById('openComposerBtn');
    const composerForm = document.getElementById('composerForm');
    const composerOutput = document.getElementById('composerOutput');
    const composerStats = document.getElementById('composerStats');
    const composerUrlText = document.getElementById('composerUrlText');
    const composerPreviewLink = document.getElementById('composerPreviewLink');
    const composerCopyBtn = document.getElementById('composerCopyBtn');

    openComposerBtn.addEventListener('click', () => composerDialog.showModal());

    document.getElementById('loadExampleNoteBtn').addEventListener('click', () => {
      document.getElementById('composeTitle').value = 'The Out-of-Remit Reflex';
      document.getElementById('composeBody').value =
        '## The Out-of-Remit Reflex\\n\\n> We take all concerns seriously, but this matter falls outside our triage remit.\\n\\nWhen a statutory regulator treats a core breach as customer feedback, ask one calm question: which statutory clause removes jurisdiction?';
    });

    function uint8ToBase64Url(bytes) {
      let bin = '';
      for (let i = 0; i < bytes.length; i += 1) bin += String.fromCharCode(bytes[i]);
      return btoa(bin).replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');
    }

    composerForm.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const title = document.getElementById('composeTitle').value.trim();
      const body = document.getElementById('composeBody').value.trim();
      if (!title || !body) return;

      if (typeof CompressionStream === 'undefined') {
        composerStats.textContent = 'This browser does not support CompressionStream. Use node src/encoder.js on the command line.';
        composerOutput.hidden = false;
        return;
      }

      const rawBytes = new TextEncoder().encode(body);
      const stream = new Blob([rawBytes]).stream().pipeThrough(new CompressionStream('deflate'));
      const compressedBuf = new Uint8Array(await new Response(stream).arrayBuffer());
      const hash = encodeURIComponent(title.slice(0, 64)) + '/' + uint8ToBase64Url(compressedBuf);
      const relativeUrl = 'decoder.html#' + hash;
      const fullUrl = new URL(relativeUrl, window.location.href).href;
      const ratio = ((1 - compressedBuf.length / rawBytes.length) * 100).toFixed(1);

      composerStats.textContent = 'Raw: ' + rawBytes.length + ' bytes | Compressed: ' + compressedBuf.length + ' bytes (' + ratio + '% saved)';
      composerUrlText.textContent = fullUrl;
      composerPreviewLink.href = relativeUrl;
      composerCopyBtn.dataset.url = fullUrl;
      composerOutput.hidden = false;
    });

    composerCopyBtn.addEventListener('click', async () => {
      const url = composerCopyBtn.dataset.url;
      if (!url) return;
      try {
        await navigator.clipboard.writeText(url);
        composerCopyBtn.textContent = 'Copied';
        setTimeout(() => { composerCopyBtn.textContent = 'Copy link'; }, 2000);
      } catch {
        composerCopyBtn.textContent = 'Select URL above';
      }
    });
  </script>
</body>
</html>`;
}

function renderPostPage(post, prevPost, nextPost, siteOrigin, allPosts = []) {
  const originClean = siteOrigin.replace(/\/$/, '');
  const portableRel = `/${post.url}`;
  const portableAbs = `${originClean}/${post.url}`;
  const canonicalUrl = `${originClean}/${post.staticPath}`;
  const ogImage = `${originClean}/og-images/index.svg`;
  const safeDesc = String(post.description || '').replace(/'/g, '’');
  const pageTitle = post.seoTitle || `${post.title} | The Triviality Register`;

  const related = (allPosts || []).filter((p) => p.slug !== post.slug).slice(0, 3);
  const relatedHtml = related.length
    ? `<section class="related-dispatches" aria-labelledby="related-heading" style="margin-block-start:2rem;padding-block-start:1.5rem;border-block-start:1px solid var(--border-hairline);">
        <h2 id="related-heading" style="font-size:1.25rem;margin-block-end:0.75rem;">Related dispatches in this series</h2>
        <ul style="padding-inline-start:1.25rem;display:grid;gap:0.5rem;font-family:var(--font-sans);font-size:0.92rem;">
          ${related
            .map(
              (r) =>
                `<li><a href="/${escapeHtml(r.staticPath)}">${escapeHtml(r.title)}</a> — <span style="color:var(--ink-muted);">${escapeHtml(r.theme)}</span></li>`
            )
            .join('\n          ')}
        </ul>
      </section>`
    : '';

  const jsonLd = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: post.title,
          description: safeDesc,
          datePublished: post.date,
          dateModified: post.dateModified || post.date,
          url: canonicalUrl,
          mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
          image: ogImage,
          author: { '@type': 'Organization', name: 'The Triviality Register', url: `${originClean}/` },
          publisher: { '@type': 'Organization', name: 'The Triviality Register', url: `${originClean}/` },
          about: BURTON_SOURCE.title,
          citation: BURTON_SOURCE.url,
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${originClean}/` },
            { '@type': 'ListItem', position: 2, name: 'Essays', item: `${originClean}/#essays` },
            { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl },
          ],
        },
      ],
    },
    null,
    2
  ).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#111111" media="(prefers-color-scheme: dark)">
  <title>${escapeHtml(pageTitle)}</title>
  <link rel="me" href="https://w.jaysha.ws">
  <meta name="description" content="${escapeHtml(safeDesc)}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <meta property="og:title" content="${escapeHtml(pageTitle)}">
  <meta property="og:description" content="${escapeHtml(safeDesc)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  <meta property="og:type" content="article">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${jsonLd}</script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to essay</a>
  ${renderHeader('../../', 'post')}

  <main id="main-content" class="shell">
    <article class="reading-sheet">
      <nav aria-label="Breadcrumb" style="font-family:var(--font-sans);font-size:0.84rem;color:var(--ink-muted);margin-block-end:1rem;">
        <a href="/">Home</a> / <a href="/#essays">Essays</a> / <span aria-current="page">${escapeHtml(post.title)}</span>
      </nav>
      <header class="article-header">
        <span class="essay-theme">${escapeHtml(post.theme)}</span>
        <h1>${escapeHtml(post.title)}</h1>
        <p class="article-subtitle">${escapeHtml(post.subtitle)}</p>
        <div class="article-meta-bar">
          <time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time>
          <span>${escapeHtml(post.readingTime)}</span>
          <span>Portable payload: ${post.compressedSize} bytes (${post.compressionRatio}% compressed)</span>
        </div>
      </header>

      <div class="prose">
        ${post.html}
      </div>

      ${relatedHtml}

      <aside class="portable-box" aria-label="Portable URL edition">
        <div>
          <strong>Zero-backend portable edition</strong><br>
          <span style="color:var(--ink-muted);">This entire essay fits inside a ${post.compressedSize}-byte URL hash fragment.</span>
        </div>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
          <a class="btn btn-primary" href="${escapeHtml(portableRel)}">Open in portable decoder</a>
          <button type="button" class="btn copy-portable-btn" data-url="${escapeHtml(portableAbs)}">Copy portable link</button>
        </div>
      </aside>

      <nav class="article-pager" aria-label="Essay navigation">
        <div>${prevPost ? `<a href="/${escapeHtml(prevPost.staticPath)}">Previous: ${escapeHtml(prevPost.title)}</a>` : `<a href="/">All essays</a>`}</div>
        <div>${nextPost ? `<a href="/${escapeHtml(nextPost.staticPath)}">Next: ${escapeHtml(nextPost.title)}</a>` : `<a href="/">Return to index</a>`}</div>
      </nav>
    </article>
  </main>

  ${renderToastMarkup()}
  ${renderFooter('../../')}

  <script>
    ${renderThemeScript()}
    ${renderToastScript()}
    document.addEventListener('click', async (ev) => {
      const btn = ev.target.closest('.copy-portable-btn');
      if (!btn) return;
      try {
        await navigator.clipboard.writeText(btn.dataset.url);
        showToast('Portable URL copied to clipboard.', btn);
      } catch {
        showToast('Clipboard blocked; open the portable decoder to copy from the address bar.', btn);
      }
    });
  </script>
</body>
</html>`;
}

function renderDecoderPage(siteOrigin = 'https://b.jaysha.ws') {
  const originClean = siteOrigin.replace(/\/$/, '');
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#111111" media="(prefers-color-scheme: dark)">
  <meta name="robots" content="noindex, follow">
  <title>Portable Decoder | The Triviality Register</title>
  <link rel="canonical" href="${escapeHtml(originClean)}/decoder.html">
  <link rel="me" href="https://w.jaysha.ws">
  <meta name="description" content="Zero-CDN client-side DEFLATE decoder for The Triviality Register portable blog links.">
  <meta property="og:title" content="Portable Decoder | The Triviality Register">
  <meta property="og:description" content="Zero-CDN client-side DEFLATE decoder for The Triviality Register portable blog links.">
  <meta property="og:image" content="${escapeHtml(originClean)}/og-images/index.svg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="stylesheet" href="/styles.css">
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to decoded essay</a>
  ${renderHeader('', 'decoder')}

  <main id="main-content" class="shell">
    <article class="reading-sheet">
      <header class="article-header">
        <span class="essay-theme">Portable URL decoder</span>
        <h1 id="postTitle">Waiting for portable link</h1>
        <p class="article-subtitle" id="decodeMeta">Decodes DEFLATE-compressed base64url fragments natively in your browser with zero external CDN requests.</p>
      </header>
      <div id="decodedContent" class="prose"></div>
      <nav class="article-pager" aria-label="Decoder navigation">
        <a href="/">Back to The Triviality Register</a>
        <button type="button" class="btn copy-current-btn" id="copyCurrentBtn">Copy current URL</button>
      </nav>
    </article>
  </main>

  ${renderToastMarkup()}
  ${renderFooter('')}

  <script>
    ${renderThemeScript()}
    ${renderToastScript()}

    function base64UrlToUint8Array(base64url) {
      if (!base64url) return new Uint8Array(0);
      const b64 = base64url.replace(/-/g, '+').replace(/_/g, '/');
      const pad = (4 - (b64.length % 4)) % 4;
      const bin = atob(b64 + '='.repeat(pad));
      const out = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i += 1) out[i] = bin.charCodeAt(i);
      return out;
    }

    async function decompressNative(bytes) {
      if (typeof DecompressionStream === 'undefined') {
        throw new Error('This browser does not support native DecompressionStream.');
      }
      const formats = ['deflate', 'deflate-raw', 'gzip'];
      for (const fmt of formats) {
        try {
          const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream(fmt));
          return await new Response(stream).text();
        } catch {
          // try next format
        }
      }
      throw new Error('Compressed payload could not be inflated (corrupted or unsupported stream).');
    }

    function escapeHtmlClient(s) {
      return String(s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function safeUrlClient(url) {
      const t = String(url || '').trim();
      return /^(https?:|mailto:|\\/|#|\\.\\.?\\/)/i.test(t) ? escapeHtmlClient(t) : '#blocked-unsafe-url';
    }

    function renderInlineSafe(raw) {
      let out = escapeHtmlClient(raw);
      out = out.replace(/\`([^\`]+)\`/g, '<code>$1</code>');
      out = out.replace(/\\[([^\\]]+)\\]\\(([^)]+)\\)/g, (_, label, url) => {
        const safe = safeUrlClient(url);
        const ext = /^https?:/i.test(url.trim()) ? ' target="_blank" rel="noopener noreferrer"' : '';
        return '<a href="' + safe + '"' + ext + '>' + label + '</a>';
      });
      out = out.replace(/\\*\\*([^*]+)\\*\\*/g, '<strong>$1</strong>');
      out = out.replace(/\\*([^*]+)\\*/g, '<em>$1</em>');
      return out;
    }

    function markdownToSafeHtml(md) {
      const lines = String(md || '').replace(/\\r\\n/g, '\\n').split('\\n');
      const parts = [];
      let i = 0;
      while (i < lines.length) {
        const t = lines[i].trim();
        if (!t) { i += 1; continue; }
        const hm = t.match(/^(#{1,6})\\s+(.*)$/);
        if (hm) {
          const lvl = Math.min(6, Math.max(2, hm[1].length));
          parts.push('<h' + lvl + '>' + renderInlineSafe(hm[2]) + '</h' + lvl + '>');
          i += 1; continue;
        }
        if (t.startsWith('>')) {
          const q = [];
          while (i < lines.length && lines[i].trim().startsWith('>')) {
            q.push(lines[i].trim().replace(/^>\\s?/, ''));
            i += 1;
          }
          parts.push('<blockquote><p>' + renderInlineSafe(q.join(' ')) + '</p></blockquote>');
          continue;
        }
        if (/^[-*+]\\s+/.test(t)) {
          const items = [];
          while (i < lines.length && /^[-*+]\\s+/.test(lines[i].trim())) {
            items.push('<li>' + renderInlineSafe(lines[i].trim().replace(/^[-*+]\\s+/, '')) + '</li>');
            i += 1;
          }
          parts.push('<ul>' + items.join('') + '</ul>');
          continue;
        }
        if (/^\\d+\\.\\s+/.test(t)) {
          const items = [];
          while (i < lines.length && /^\\d+\\.\\s+/.test(lines[i].trim())) {
            items.push('<li>' + renderInlineSafe(lines[i].trim().replace(/^\\d+\\.\\s+/, '')) + '</li>');
            i += 1;
          }
          parts.push('<ol>' + items.join('') + '</ol>');
          continue;
        }
        const p = [];
        while (i < lines.length && lines[i].trim() && !/^(#{1,6}\\s|>|[-*+]\\s|\\d+\\.\\s)/.test(lines[i].trim())) {
          p.push(lines[i].trim());
          i += 1;
        }
        parts.push('<p>' + renderInlineSafe(p.join(' ')) + '</p>');
      }
      return parts.join('\\n');
    }

    function showError(container, titleEl, message) {
      titleEl.textContent = 'Unable to decode portable link';
      container.replaceChildren();
      const box = document.createElement('div');
      box.className = 'error-banner';
      const strong = document.createElement('strong');
      strong.textContent = 'Decode notice: ';
      const msg = document.createTextNode(message + ' ');
      const link = document.createElement('a');
      link.href = 'index.html';
      link.textContent = 'Return to the essay index to pick or compose a valid portable link.';
      box.append(strong, msg, link);
      container.appendChild(box);
    }

    async function decodeFragment() {
      const container = document.getElementById('decodedContent');
      const titleEl = document.getElementById('postTitle');
      const metaEl = document.getElementById('decodeMeta');
      const hash = window.location.hash.slice(1);

      if (!hash) {
        showError(container, titleEl, 'No compressed payload was found in the URL hash.');
        return;
      }

      try {
        const slash = hash.indexOf('/');
        const title = slash >= 0 ? decodeURIComponent(hash.slice(0, slash)) : 'Untitled Dispatch';
        const payload = slash >= 0 ? hash.slice(slash + 1) : hash;
        const bytes = base64UrlToUint8Array(payload);
        if (bytes.length === 0) throw new Error('Invalid or empty base64url payload.');

        const text = await decompressNative(bytes);
        titleEl.textContent = title;
        document.title = title + ' | Portable Decoder';
        metaEl.textContent = 'Decoded ' + bytes.length + ' compressed bytes into ' + text.length + ' characters locally in your browser.';

        container.replaceChildren();
        if (text.trim().startsWith('<')) {
          const frame = document.createElement('iframe');
          frame.className = 'sandbox-frame';
          frame.setAttribute('sandbox', '');
          frame.setAttribute('title', title);
          frame.srcdoc = text;
          container.appendChild(frame);
        } else {
          const safeHtml = markdownToSafeHtml(text);
          if ('setHTML' in Element.prototype) {
            container.setHTML(safeHtml);
          } else {
            const parsed = new DOMParser().parseFromString(safeHtml, 'text/html');
            container.replaceChildren(...parsed.body.childNodes);
          }
        }
      } catch (err) {
        showError(container, titleEl, err && err.message ? err.message : 'Malformed URL fragment.');
      }
    }

    document.getElementById('copyCurrentBtn').addEventListener('click', async (ev) => {
      try {
        await navigator.clipboard.writeText(window.location.href);
        showToast('Current portable URL copied to clipboard.', ev.currentTarget);
      } catch {
        showToast('Copy from your browser address bar.', ev.currentTarget);
      }
    });

    window.addEventListener('DOMContentLoaded', decodeFragment);
    window.addEventListener('hashchange', decodeFragment);
  </script>
</body>
</html>`;
}

function renderDispatchPage(dispatch, prevDispatch, nextDispatch, siteOrigin, allDispatches = []) {
  const originClean = siteOrigin.replace(/\/$/, '');
  const portableRel = `/${dispatch.url}`;
  const portableAbs = `${originClean}/${dispatch.url}`;
  const canonicalUrl = `${originClean}/${dispatch.staticPath}`;
  const hasComic = Boolean(dispatch.comicSrc);
  const ogImage = hasComic
    ? `${originClean}${dispatch.comicSrc.startsWith('/') ? dispatch.comicSrc : `/${dispatch.comicSrc}`}`
    : `${originClean}/og-images/index.svg`;
  const safeDesc = String(dispatch.description || '').replace(/'/g, '’');
  const safeAlt = String(dispatch.comicAlt || `${dispatch.title} — two-panel Victorian editorial comic`).replace(/'/g, '’');
  const pageTitle = dispatch.seoTitle || `${dispatch.title} | Triviality`;

  const comicHtml = hasComic
    ? `<figure class="comic-strip">
        <img src="${sanitizeUrl(dispatch.comicSrc)}" alt="${escapeHtml(safeAlt)}" width="1200" height="675" loading="eager" fetchpriority="high" decoding="async">
        ${dispatch.comicCaption ? `<figcaption>${escapeHtml(dispatch.comicCaption)}</figcaption>` : ''}
      </figure>`
    : '<!-- comic-strip illustration slot -->';

  const sameStage = (allDispatches || []).filter((d) => d.slug !== dispatch.slug && d.stage === dispatch.stage);
  const otherStage = (allDispatches || []).filter((d) => d.slug !== dispatch.slug && d.stage !== dispatch.stage);
  const related = [...sameStage, ...otherStage].slice(0, 3);
  const relatedHtml = related.length
    ? `<section class="related-dispatches" aria-labelledby="related-heading" style="margin-block-start:1.75rem;padding-block-start:1.25rem;border-block-start:1px solid var(--divider-color);">
        <h2 id="related-heading" style="font-size:1.05rem;margin-block-end:0.65rem;">More dispatches</h2>
        <ul style="padding-inline-start:1.2rem;display:grid;gap:0.45rem;font-size:0.9rem;">
          ${related
            .map(
              (r) =>
                `<li><a href="/${escapeHtml(r.staticPath)}">${escapeHtml(r.title)}</a> — <span style="color:var(--text-placeholder-color);">${escapeHtml(r.stageLabel)}</span></li>`
            )
            .join('\n          ')}
        </ul>
      </section>`
    : '';

  const graph = [
    {
      '@type': ['Article', 'ComicStory'],
      '@id': `${canonicalUrl}#dispatch`,
      headline: dispatch.title,
      description: safeDesc,
      inLanguage: 'en-GB',
      datePublished: dispatch.date,
      dateModified: dispatch.dateModified || dispatch.date,
      url: canonicalUrl,
      mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
      image: hasComic ? { '@id': `${canonicalUrl}#comic` } : ogImage,
      character: ['Lady Bracknall', 'Jack (Ernest)'],
      keywords: [
        dispatch.stageLabel,
        dispatch.theme,
        'Lady Bracknall',
        'Jack (Ernest)',
        'The Importance of Being Earnest',
        'The Psychology of Triviality',
        'regulatory complaint satire',
      ],
      isPartOf: { '@type': 'Blog', '@id': `${originClean}/#blog`, name: 'The Triviality Register' },
      author: { '@type': 'Organization', name: 'The Triviality Register', url: `${originClean}/` },
      publisher: { '@type': 'Organization', name: 'The Triviality Register', url: `${originClean}/` },
      about: [
        { '@type': 'Thing', name: 'Regulatory complaint handling' },
        { '@type': 'CreativeWork', name: 'The Importance of Being Earnest', author: 'Oscar Wilde', datePublished: '1895' },
        { '@type': 'Article', name: BURTON_SOURCE.title, url: BURTON_SOURCE.url },
      ],
      citation: BURTON_SOURCE.url,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${originClean}/` },
        { '@type': 'ListItem', position: 2, name: 'Dispatches', item: `${originClean}/dispatches/` },
        {
          '@type': 'ListItem',
          position: 3,
          name: dispatch.stageLabel,
          item: `${originClean}/dispatches/stage-${dispatch.stage}/`,
        },
        { '@type': 'ListItem', position: 4, name: dispatch.title, item: canonicalUrl },
      ],
    },
  ];

  if (hasComic) {
    graph.push({
      '@type': 'ImageObject',
      '@id': `${canonicalUrl}#comic`,
      url: ogImage,
      contentUrl: ogImage,
      width: 1200,
      height: 675,
      encodingFormat: 'image/webp',
      name: `${dispatch.title} — Two-Panel Comic Plate`,
      caption: safeAlt,
      representativeOfPage: true,
      creditText: 'The Triviality Register',
      creator: { '@type': 'Organization', name: 'The Triviality Register', url: `${originClean}/` },
    });
  }

  const jsonLd = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2).replace(/</g, '\\u003c');

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#111111" media="(prefers-color-scheme: dark)">
  <title>${escapeHtml(pageTitle)}</title>
  <link rel="me" href="https://w.jaysha.ws">
  <meta name="description" content="${escapeHtml(safeDesc)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <meta property="og:site_name" content="The Triviality Register">
  <meta property="og:title" content="${escapeHtml(pageTitle)}">
  <meta property="og:description" content="${escapeHtml(safeDesc)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  ${hasComic ? `<meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="675">\n  <meta property="og:image:type" content="image/webp">\n  <meta property="og:image:alt" content="${escapeHtml(safeAlt)}">` : ''}
  <meta property="og:type" content="article">
  <meta property="article:section" content="${escapeHtml(dispatch.stageLabel)}">
  <meta property="article:published_time" content="${escapeHtml(dispatch.date)}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(pageTitle)}">
  <meta name="twitter:description" content="${escapeHtml(safeDesc)}">
  <meta name="twitter:image" content="${escapeHtml(ogImage)}">
  <meta name="twitter:image:alt" content="${escapeHtml(safeAlt)}">
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${jsonLd}</script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to dispatch</a>
  ${renderHeader('../../', 'dispatches')}

  <main id="main-content" class="shell">
    <article class="reading-sheet">
      <nav aria-label="Breadcrumb" style="font-family:var(--font-sans);font-size:0.84rem;color:var(--ink-muted);margin-block-end:1rem;">
        <a href="/">Home</a> / <a href="/dispatches/">Dispatches</a> / <a href="/dispatches/stage-${dispatch.stage}/">${escapeHtml(dispatch.stageLabel)}</a> / <span aria-current="page">${escapeHtml(dispatch.title)}</span>
      </nav>
      <header class="article-header">
        <a class="essay-theme" href="${sanitizeUrl(dispatch.anchorEssayUrl)}">${escapeHtml(dispatch.stageLabel)}</a>
        <h1>${escapeHtml(dispatch.title)}</h1>
        ${dispatch.subtitle ? `<p class="article-subtitle">${escapeHtml(dispatch.subtitle)}</p>` : ''}
        <div class="article-meta-bar">
          <time datetime="${escapeHtml(dispatch.date)}">${escapeHtml(dispatch.date)}</time>
          <span>${dispatch.compressedSize}B portable</span>
        </div>
      </header>

      ${comicHtml}

      <div class="prose dispatch-dialogue">
        ${dispatch.html}
      </div>

      ${relatedHtml}

      <aside class="portable-box" aria-label="Companion essay and portable edition">
        <div>
          <a href="${sanitizeUrl(dispatch.anchorEssayUrl)}">${escapeHtml(dispatch.anchorEssayTitle)}</a>
        </div>
        <div style="display:flex;gap:0.6rem;flex-wrap:wrap;">
          <a class="btn btn-primary" href="${escapeHtml(portableRel)}">Portable view</a>
          <button type="button" class="btn copy-portable-btn" data-url="${escapeHtml(portableAbs)}">Copy link</button>
        </div>
      </aside>

      <nav class="article-pager" aria-label="Dispatch navigation">
        <div>${prevDispatch ? `<a href="/${escapeHtml(prevDispatch.staticPath)}">Previous: ${escapeHtml(prevDispatch.title)}</a>` : `<a href="/dispatches/">All dispatches</a>`}</div>
        <div>${nextDispatch ? `<a href="/${escapeHtml(nextDispatch.staticPath)}">Next: ${escapeHtml(nextDispatch.title)}</a>` : `<a href="/dispatches/stage-${dispatch.stage}/">More: ${escapeHtml(dispatch.stageLabel)}</a>`}</div>
      </nav>
    </article>
  </main>

  ${renderToastMarkup()}
  ${renderFooter('../../')}

  <script>
    ${renderThemeScript()}
    ${renderToastScript()}
    document.addEventListener('click', async (ev) => {
      const btn = ev.target.closest('.copy-portable-btn');
      if (!btn) return;
      try {
        await navigator.clipboard.writeText(btn.dataset.url);
        showToast('Portable URL copied to clipboard.', btn);
      } catch {
        showToast('Clipboard blocked; open the portable decoder to copy from the address bar.', btn);
      }
    });
  </script>
</body>
</html>`;
}

function renderDispatchesIndexPage(
  dispatches,
  { siteOrigin, page = 1, totalPages = 1, activeStage = 0, allDispatchesCount = 0, stageCounts = {} }
) {
  const originClean = siteOrigin.replace(/\/$/, '');
  const stageMeta = activeStage ? DISPATCH_STAGES.find((s) => s.stage === activeStage) : null;
  const heading = stageMeta ? stageMeta.label : 'Dispatches';
  const basePath = stageMeta ? `/dispatches/stage-${stageMeta.stage}/` : '/dispatches/';
  const canonicalUrl =
    page === 1 ? `${originClean}${basePath}` : `${originClean}${basePath}page/${page}/`;

  const stageNav = [
    `<a class="filter-chip${activeStage === 0 ? ' is-active' : ''}" href="/dispatches/"${activeStage === 0 ? ' aria-current="page"' : ''}>All (${allDispatchesCount})</a>`,
    ...DISPATCH_STAGES.map(
      (s) =>
        `<a class="filter-chip${activeStage === s.stage ? ' is-active' : ''}" href="/dispatches/stage-${s.stage}/"${activeStage === s.stage ? ' aria-current="page"' : ''}>${escapeHtml(s.label)} (${stageCounts[s.stage] || 0})</a>`
    ),
  ].join('\n          ');

  const stageDescriptions = {
    0: 'Illustrated Victorian two-panel comics and Wildean dialogues featuring Lady Bracknall and Jack (Ernest) at modern regulatory complaint desks.',
    1: 'Triage desk dispatches: two-panel Victorian comics and Lady Bracknall dialogues where form, prefixes, and brochures outweigh statutory substance.',
    2: 'Review request dispatches: polite queues, semantic detours, and fruit-juice deflections featuring Lady Bracknall and Jack (Ernest), with comic plates.',
    3: 'Review rejection dispatches: chalk-line remit splits and thematic oversight urns in illustrated Lady Bracknall and Jack (Ernest) two-panel comics.',
    4: 'Legal escalation dispatches: yesterday’s separation assurances overturned once escalation bites — illustrated Lady Bracknall and Jack (Ernest) scenes.',
    5: 'Disciplined response dispatches: Jack answers institutional absurdity with calm, unadorned records — illustrated two-panel Victorian comic vignettes.',
  };
  const pageTitle = stageMeta ? `${stageMeta.label} Dispatches | Triviality` : 'Illustrated Dispatches | The Triviality Register';
  const pageDesc = stageDescriptions[activeStage] || stageDescriptions[0];
  const heroComic = dispatches.find((d) => d.comicSrc);
  const ogImage = heroComic
    ? `${originClean}${heroComic.comicSrc.startsWith('/') ? heroComic.comicSrc : `/${heroComic.comicSrc}`}`
    : `${originClean}/og-images/index.svg`;
  const ogAlt = heroComic ? heroComic.comicAlt || heroComic.title : 'The Triviality Register illustrated dispatches';

  const indexJsonLd = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'CollectionPage',
          '@id': `${canonicalUrl}#collection`,
          url: canonicalUrl,
          name: pageTitle,
          description: pageDesc,
          inLanguage: 'en-GB',
          isPartOf: { '@type': 'WebSite', '@id': `${originClean}/#website` },
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: dispatches.length,
            itemListElement: dispatches.map((d, idx) => ({
              '@type': 'ListItem',
              position: idx + 1,
              url: `${originClean}/${d.staticPath}`,
              name: d.title,
              image: d.comicSrc ? `${originClean}${d.comicSrc}` : undefined,
            })),
          },
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${originClean}/` },
            { '@type': 'ListItem', position: 2, name: 'Dispatches', item: `${originClean}/dispatches/` },
            ...(stageMeta
              ? [{ '@type': 'ListItem', position: 3, name: stageMeta.label, item: canonicalUrl }]
              : []),
          ],
        },
      ],
    },
    null,
    2
  ).replace(/</g, '\\u003c');

  const cardsHtml = dispatches.length
    ? dispatches
        .map((d) => {
          const portableAbs = `${originClean}/${d.url}`;
          const thumbHtml = d.comicSrc
            ? `<a class="dispatch-thumb-link" href="/${escapeHtml(d.staticPath)}"><img class="dispatch-thumb" src="${sanitizeUrl(d.comicSrc)}" alt="${escapeHtml(d.comicAlt || d.title)}" width="600" height="338" loading="lazy" decoding="async"></a>`
            : '';
          return `<article class="essay-entry node-card">
        <div class="node-top">
          <a class="essay-theme" href="${sanitizeUrl(d.anchorEssayUrl)}">${escapeHtml(d.stageLabel)}</a>
          <span class="node-code"><time datetime="${escapeHtml(d.date)}">${escapeHtml(d.date)}</time> · ${d.compressedSize}B</span>
        </div>
        ${thumbHtml}
        <h2><a href="/${escapeHtml(d.staticPath)}">${escapeHtml(d.title)}</a></h2>
        ${d.description ? `<p class="essay-summary">${escapeHtml(d.description)}</p>` : ''}
        <div class="essay-actions">
          <a class="menu-item btn-solid" href="/${escapeHtml(d.staticPath)}">Read</a>
          <a class="menu-item" href="/${escapeHtml(d.url)}">Portable</a>
          <button type="button" class="menu-item copy-portable-btn" data-url="${escapeHtml(portableAbs)}">Copy link</button>
        </div>
      </article>`;
        })
        .join('\n      ')
    : `<div class="empty-results">
        <p>Nothing on the desk just yet.</p>
      </div>`;

  const prevUrl = page > 1 ? (page === 2 ? basePath : `${basePath}page/${page - 1}/`) : null;
  const nextUrl = page < totalPages ? `${basePath}page/${page + 1}/` : null;
  const pagerHtml =
    totalPages > 1
      ? `<nav class="pagination-nav" aria-label="Dispatch pages">
        <div>${prevUrl ? `<a class="btn" href="${prevUrl}">Previous page</a>` : ''}</div>
        <span>Page ${page} of ${totalPages}</span>
        <div>${nextUrl ? `<a class="btn" href="${nextUrl}">Next page</a>` : ''}</div>
      </nav>`
      : '';

  return `<!DOCTYPE html>
<html lang="en-GB">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#111111" media="(prefers-color-scheme: dark)">
  <title>${escapeHtml(pageTitle)}</title>
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <meta name="description" content="${escapeHtml(pageDesc)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <meta property="og:site_name" content="The Triviality Register">
  <meta property="og:title" content="${escapeHtml(pageTitle)}">
  <meta property="og:description" content="${escapeHtml(pageDesc)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(ogImage)}">
  ${heroComic ? `<meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="675">\n  <meta property="og:image:type" content="image/webp">\n  <meta property="og:image:alt" content="${escapeHtml(ogAlt)}">` : ''}
  <meta property="og:type" content="website">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${escapeHtml(pageTitle)}">
  <meta name="twitter:description" content="${escapeHtml(pageDesc)}">
  <meta name="twitter:image" content="${escapeHtml(ogImage)}">
  <meta name="twitter:image:alt" content="${escapeHtml(ogAlt)}">
  <link rel="stylesheet" href="/styles.css">
  <script type="application/ld+json">${indexJsonLd}</script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to dispatches</a>
  ${renderHeader('/', 'dispatches')}

  <main id="main-content" class="shell" style="padding-block:1.5rem 2.5rem;">
    <header class="article-header">
      <h1>${escapeHtml(heading)}</h1>
      ${
        stageMeta
          ? `<p class="article-subtitle"><a href="${sanitizeUrl(stageMeta.anchorUrl)}">${escapeHtml(stageMeta.anchorTitle)}</a></p>`
          : `<p class="article-subtitle">Lady Bracknall and Jack (Ernest) at the complaint desk.</p>`
      }
    </header>

    <nav class="dispatch-stage-nav" aria-label="Filter dispatches by stage">
      ${stageNav}
    </nav>

    <div class="essay-ledger">
      ${cardsHtml}
    </div>

    ${pagerHtml}
  </main>

  ${renderToastMarkup()}
  ${renderFooter('/')}

  <script>
    ${renderThemeScript()}
    ${renderToastScript()}
    document.addEventListener('click', async (ev) => {
      const btn = ev.target.closest('.copy-portable-btn');
      if (!btn) return;
      try {
        await navigator.clipboard.writeText(btn.dataset.url);
        showToast('Portable URL copied to clipboard.', btn);
      } catch {
        showToast('Clipboard blocked; open the portable view to copy.', btn);
      }
    });
  </script>
</body>
</html>`;
}

module.exports = {
  DISPATCH_STAGES,
  renderIndexPage,
  renderPostPage,
  renderDecoderPage,
  renderDispatchPage,
  renderDispatchesIndexPage,
};

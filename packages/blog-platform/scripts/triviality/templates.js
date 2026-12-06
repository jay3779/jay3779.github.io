/**
 * Semantic HTML Templates for The Triviality Register
 * - Homepage (index.html) with interactive Anatomy of a Brush-Off & Composer Dialog
 * - Static Crawlable Essay Pages (posts/<slug>/index.html)
 * - Zero-CDN Safe Portable Decoder (decoder.html)
 */

const { escapeHtml } = require('./markdown');
const { BURTON_SOURCE, SPECIMEN_LENSES } = require('./specimens');

function renderHeader(rootPrefix, activePage) {
  return `<header class="site-header">
  <div class="shell header-inner">
    <a class="brand" href="${rootPrefix}index.html">
      <span class="brand-mark" aria-hidden="true"></span>The Triviality Register
    </a>
    <nav class="site-nav" aria-label="Primary">
      <a href="${rootPrefix}index.html"${activePage === 'index' ? ' aria-current="page"' : ''}>Essays</a>
      <a href="${rootPrefix}decoder.html"${activePage === 'decoder' ? ' aria-current="page"' : ''}>Portable decoder</a>
      <a href="${BURTON_SOURCE.url}" target="_blank" rel="noopener noreferrer">Burton source essay</a>
      ${activePage === 'index' ? '<button type="button" class="btn btn-primary" id="openComposerBtn">Compose portable note</button>' : ''}
    </nav>
  </div>
</header>`;
}

function renderFooter(rootPrefix) {
  return `<footer class="site-footer">
  <div class="shell footer-inner">
    <p>Inspired by <cite>${escapeHtml(BURTON_SOURCE.title)}</cite> by ${escapeHtml(BURTON_SOURCE.author)} (${escapeHtml(BURTON_SOURCE.publication)}, ${escapeHtml(BURTON_SOURCE.date)}). Generalised structural commentary on regulatory complaint handling.</p>
    <p>Dual-delivery static site &amp; DEFLATE portable links compatible with <a href="${rootPrefix}decoder.html">itty-bitty URLs</a>.</p>
  </div>
</footer>`;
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

function renderIndexPage(posts, siteOrigin) {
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
      return `<article class="essay-entry" data-theme="${escapeHtml(post.theme)}" data-search="${escapeHtml(
        `${post.title} ${post.subtitle} ${post.description} ${post.theme} ${post.burtonPremise}`.toLowerCase()
      )}">
        <div>
          <span class="essay-theme">${escapeHtml(post.theme)}</span>
          <h3><a href="${escapeHtml(post.staticPath)}">${escapeHtml(post.title)}</a></h3>
          <p class="essay-summary">${escapeHtml(post.description)}</p>
          <p class="essay-premise"><strong>Burton premise:</strong> ${escapeHtml(post.burtonPremise)}</p>
        </div>
        <div class="essay-actions">
          <p class="essay-meta"><time datetime="${escapeHtml(post.date)}">${escapeHtml(post.date)}</time><br>${escapeHtml(post.readingTime)} (${post.compressedSize} bytes portable)</p>
          <a class="btn btn-primary" href="${escapeHtml(post.staticPath)}">Read essay</a>
          <a class="btn" href="${escapeHtml(post.url)}">Open portable view</a>
          <button type="button" class="btn copy-portable-btn" data-url="${escapeHtml(portableAbs)}">Copy portable link</button>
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

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <title>The Triviality Register — Regulatory Complaint Handling &amp; The Psychology of Triviality</title>
  <meta name="description" content="Essays taking aim at the trivialities of regulatory and ombudsman complaint handling, grounded in Neel Burton's The Psychology of Triviality: How to get away with insolence.">
  <meta property="og:title" content="The Triviality Register">
  <meta property="og:description" content="Notes on regulatory complaint handling, polite evasion, and the art of insolence.">
  <meta property="og:type" content="website">
  <link rel="stylesheet" href="styles.css">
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
          <search>
            <div class="search-row">
              <label class="visually-hidden" for="essaySearch">Filter essays by keyword</label>
              <input type="search" id="essaySearch" class="search-input" placeholder="Search essays (e.g. Bracknell, Wilde, backlash, fruit juice)...">
              <div class="theme-filters" role="group" aria-label="Filter by Burton theme">
          ${themeButtons}
              </div>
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
    <p style="font-family:var(--font-sans);font-size:0.88rem;color:var(--ink-muted);margin-block-end:1rem;">Compress short Markdown directly in your browser using native DEFLATE streams into a zero-backend <code>decoder.html#...</code> link.</p>
    <form class="composer-form" id="composerForm">
      <label>
        Dispatch title
        <input type="text" id="composeTitle" required maxlength="64" placeholder="e.g. The Out-of-Remit Reflex">
      </label>
      <label>
        Markdown text
        <textarea id="composeBody" rows="6" required placeholder="Write a short note on a regulatory triviality..."></textarea>
      </label>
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

function renderPostPage(post, prevPost, nextPost, siteOrigin) {
  const portableRel = `../../${post.url}`;
  const portableAbs = `${siteOrigin.replace(/\/$/, '')}/${post.url}`;
  const canonicalUrl = `${siteOrigin.replace(/\/$/, '')}/${post.staticPath}`;

  const jsonLd = JSON.stringify(
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description: post.description,
      datePublished: post.date,
      url: canonicalUrl,
      about: BURTON_SOURCE.title,
      citation: BURTON_SOURCE.url,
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
  <title>${escapeHtml(post.title)} | The Triviality Register</title>
  <meta name="description" content="${escapeHtml(post.description)}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <meta property="og:title" content="${escapeHtml(post.title)}">
  <meta property="og:description" content="${escapeHtml(post.description)}">
  <meta property="og:type" content="article">
  <link rel="stylesheet" href="../../styles.css">
  <script type="application/ld+json">${jsonLd}</script>
</head>
<body>
  <a class="skip-link" href="#main-content">Skip to essay</a>
  ${renderHeader('../../', 'post')}

  <main id="main-content" class="shell">
    <article class="reading-sheet">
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
        <div>${prevPost ? `<a href="../${escapeHtml(prevPost.slug)}/index.html">Previous: ${escapeHtml(prevPost.title)}</a>` : `<a href="../../index.html">All essays</a>`}</div>
        <div>${nextPost ? `<a href="../${escapeHtml(nextPost.slug)}/index.html">Next: ${escapeHtml(nextPost.title)}</a>` : `<a href="../../index.html">Return to index</a>`}</div>
      </nav>
    </article>
  </main>

  ${renderToastMarkup()}
  ${renderFooter('../../')}

  <script>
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

function renderDecoderPage() {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="color-scheme" content="light dark">
  <title>Portable Decoder | The Triviality Register</title>
  <meta name="description" content="Zero-CDN client-side DEFLATE decoder for The Triviality Register portable blog links.">
  <link rel="stylesheet" href="styles.css">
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
        <a href="index.html">Back to The Triviality Register</a>
        <button type="button" class="btn copy-current-btn" id="copyCurrentBtn">Copy current URL</button>
      </nav>
    </article>
  </main>

  ${renderToastMarkup()}
  ${renderFooter('')}

  <script>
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

module.exports = {
  renderIndexPage,
  renderPostPage,
  renderDecoderPage,
};

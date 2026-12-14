/**
 * Deterministic, XSS-Safe Frontmatter Parser & Markdown Compiler
 * Zero external dependencies; escapes all raw HTML and filters unsafe URL schemes.
 */

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeUrl(rawUrl) {
  const trimmed = String(rawUrl || '').trim();
  if (/^(https?:|mailto:|\/|#|\.\.?\/)/i.test(trimmed)) {
    return escapeHtml(trimmed);
  }
  return '#blocked-unsafe-url';
}

function parseFrontmatter(rawText) {
  const text = String(rawText || '').replace(/\r\n/g, '\n');
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { data: {}, body: text.trim() };
  }
  const data = {};
  for (const line of match[1].split('\n')) {
    const idx = line.indexOf(':');
    if (idx === -1) continue;
    const key = line.slice(0, idx).trim();
    let val = line.slice(idx + 1).trim();
    if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
      val = val.slice(1, -1);
    }
    if (key) data[key] = val;
  }
  return { data, body: match[2].trim() };
}

function renderInline(raw) {
  let out = escapeHtml(raw);
  // Inline code first so contents are protected
  out = out.replace(/`([^`]+)`/g, '<code>$1</code>');
  // Images ![alt](url) BEFORE links so they are never mangled
  out = out.replace(/!\[([^\]]*)\]\(([^)\s]+)(?:\s+&quot;([^&]*)&quot;)?\)/g, (_, alt, url, title) => {
    const safe = sanitizeUrl(url);
    const titleAttr = title ? ` title="${title}"` : '';
    return `<img src="${safe}" alt="${alt}" loading="lazy" decoding="async"${titleAttr}>`;
  });
  // Links [text](url)
  out = out.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
    const safe = sanitizeUrl(url);
    const external = /^https?:/i.test(url.trim()) ? ' target="_blank" rel="noopener noreferrer"' : '';
    return `<a href="${safe}"${external}>${label}</a>`;
  });
  // Bold then italic
  out = out.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  out = out.replace(/\*([^*]+)\*/g, '<em>$1</em>');
  return out;
}

function renderMarkdown(markdown) {
  const lines = String(markdown || '').replace(/\r\n/g, '\n').split('\n');
  const html = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const trimmed = line.trim();

    if (!trimmed) {
      i += 1;
      continue;
    }

    // Fenced code block
    if (trimmed.startsWith('```')) {
      const lang = escapeHtml(trimmed.slice(3).trim());
      const codeLines = [];
      i += 1;
      while (i < lines.length && !lines[i].trim().startsWith('```')) {
        codeLines.push(escapeHtml(lines[i]));
        i += 1;
      }
      i += 1;
      const cls = lang ? ` class="language-${lang}"` : '';
      html.push(`<pre role="region" aria-label="Code excerpt" tabindex="0"><code${cls}>${codeLines.join('\n')}</code></pre>`);
      continue;
    }

    // Horizontal rule
    if (/^[-*_]{3,}$/.test(trimmed)) {
      html.push('<hr>');
      i += 1;
      continue;
    }

    // Headings (shift H1 in essay body to H2 so each page maintains a single <h1>)
    const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      const level = Math.min(6, Math.max(2, headingMatch[1].length));
      html.push(`<h${level}>${renderInline(headingMatch[2].trim())}</h${level}>`);
      i += 1;
      continue;
    }

    // Standalone image block -> semantic comic-strip / illustration figure
    const imgMatch = trimmed.match(/^!\[([^\]]*)\]\(([^)\s]+)(?:\s+"([^"]*)")?\)$/);
    if (imgMatch) {
      const alt = escapeHtml(imgMatch[1].trim());
      const src = sanitizeUrl(imgMatch[2].trim());
      const caption = imgMatch[3] ? `<figcaption>${escapeHtml(imgMatch[3].trim())}</figcaption>` : '';
      html.push(
        `<figure class="comic-strip"><img src="${src}" alt="${alt}" loading="lazy" decoding="async">${caption}</figure>`
      );
      i += 1;
      continue;
    }

    // Blockquote (supports optional trailing attribution line starting with "> — ")
    if (trimmed.startsWith('>')) {
      const quoteLines = [];
      let citationLine = null;
      while (i < lines.length && lines[i].trim().startsWith('>')) {
        const content = lines[i].trim().replace(/^>\s?/, '');
        if (/^(?:—|--)\s+/.test(content)) {
          citationLine = content.replace(/^(?:—|--)\s+/, '');
        } else if (content) {
          quoteLines.push(content);
        }
        i += 1;
      }
      const isBurtonCite = !citationLine || /burton|psychology\s+of\s+triviality/i.test(citationLine);
      const citeAttr = isBurtonCite
        ? ' cite="https://www.psychologytoday.com/us/blog/ataraxia/202611/the-psychology-of-triviality"'
        : '';
      const quoteParagraphs = quoteLines.map((q) => `<p>${renderInline(q)}</p>`).join('');
      if (citationLine) {
        html.push(
          `<figure class="editorial-quote"><blockquote${citeAttr}>${quoteParagraphs}</blockquote><figcaption>${renderInline(citationLine)}</figcaption></figure>`
        );
      } else {
        html.push(`<blockquote${citeAttr}>${quoteParagraphs}</blockquote>`);
      }
      continue;
    }

    // Unordered list
    if (/^[-*+]\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^[-*+]\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInline(lines[i].trim().replace(/^[-*+]\s+/, ''))}</li>`);
        i += 1;
      }
      html.push(`<ul>${items.join('')}</ul>`);
      continue;
    }

    // Ordered list
    if (/^\d+\.\s+/.test(trimmed)) {
      const items = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i].trim())) {
        items.push(`<li>${renderInline(lines[i].trim().replace(/^\d+\.\s+/, ''))}</li>`);
        i += 1;
      }
      html.push(`<ol>${items.join('')}</ol>`);
      continue;
    }

    // Paragraph
    const para = [];
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].trim().startsWith('#') &&
      !lines[i].trim().startsWith('>') &&
      !lines[i].trim().startsWith('```') &&
      !/^[-*+]\s+/.test(lines[i].trim()) &&
      !/^\d+\.\s+/.test(lines[i].trim()) &&
      !/^[-*_]{3,}$/.test(lines[i].trim())
    ) {
      para.push(lines[i].trim());
      i += 1;
    }
    html.push(`<p>${renderInline(para.join(' '))}</p>`);
  }

  return html.join('\n');
}

module.exports = {
  escapeHtml,
  sanitizeUrl,
  parseFrontmatter,
  renderInline,
  renderMarkdown,
};

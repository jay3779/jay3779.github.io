/**
 * Build Blog Index & Static Pages for b.jaysha.ws (The Triviality Register)
 * Compiles posts/0*.md into docs/ (index.html, decoder.html, styles.css, posts/<slug>/index.html,
 * sitemap.xml, robots.txt) and updates posts/index.json.
 */

const fs = require('fs');
const path = require('path');
const { encodeMarkdown } = require('./triviality/encoder');
const { parseFrontmatter, renderMarkdown } = require('./triviality/markdown');
const { renderIndexPage, renderPostPage, renderDecoderPage } = require('./triviality/templates');

const PKG_ROOT = path.join(__dirname, '..');
const POSTS_DIR = path.join(PKG_ROOT, 'posts');
const DOCS_DIR = path.join(PKG_ROOT, 'docs');
const STYLES_SRC = path.join(__dirname, 'triviality', 'styles.css');

function getSiteOrigin() {
  return process.env.TRIVIALITY_BLOG_ORIGIN || process.env.ITTY_BLOG_SITE_ORIGIN || 'https://b.jaysha.ws';
}

function loadPosts() {
  const files = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => /^0\d-.*\.md$/.test(f))
    .sort();

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(POSTS_DIR, file), 'utf8');
    const { data, body } = parseFrontmatter(raw);
    const slug = data.slug || path.basename(file, '.md');
    const title = data.title || slug;
    const encoded = encodeMarkdown(body, title);

    return {
      slug,
      title,
      seoTitle: data.seoTitle || `${title} | The Triviality Register`,
      subtitle: data.subtitle || '',
      description: data.description || '',
      date: data.date || '2026-12-06',
      dateModified: '2026-12-08',
      theme: data.theme || 'Priority Inversion',
      burtonPremise: data.burtonPremise || '',
      readingTime: data.readingTime || '4 min read',
      staticPath: `posts/${slug}/`,
      url: encoded.url,
      hash: encoded.hash,
      rawSize: encoded.rawSize,
      compressedSize: encoded.compressedSize,
      compressionRatio: encoded.compressionRatio,
      markdown: body,
      html: renderMarkdown(body),
    };
  });
}

function buildIndex() {
  const siteOrigin = getSiteOrigin().replace(/\/$/, '');
  const posts = loadPosts();

  fs.mkdirSync(DOCS_DIR, { recursive: true });
  fs.mkdirSync(path.join(DOCS_DIR, 'posts'), { recursive: true });

  fs.copyFileSync(STYLES_SRC, path.join(DOCS_DIR, 'styles.css'));

  const manifest = posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    seoTitle: p.seoTitle,
    subtitle: p.subtitle,
    description: p.description,
    date: p.date,
    theme: p.theme,
    burtonPremise: p.burtonPremise,
    readingTime: p.readingTime,
    staticPath: p.staticPath,
    url: `${siteOrigin}/${p.url}`,
    rawSize: p.rawSize,
    compressedSize: p.compressedSize,
    compressionRatio: p.compressionRatio,
  }));
  fs.writeFileSync(path.join(POSTS_DIR, 'index.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  fs.writeFileSync(path.join(DOCS_DIR, 'index.html'), renderIndexPage(posts, siteOrigin), 'utf8');
  fs.writeFileSync(path.join(DOCS_DIR, 'decoder.html'), renderDecoderPage(siteOrigin), 'utf8');

  posts.forEach((post, idx) => {
    const postDir = path.join(DOCS_DIR, 'posts', post.slug);
    fs.mkdirSync(postDir, { recursive: true });
    const prevPost = idx > 0 ? posts[idx - 1] : null;
    const nextPost = idx < posts.length - 1 ? posts[idx + 1] : null;
    fs.writeFileSync(
      path.join(postDir, 'index.html'),
      renderPostPage(post, prevPost, nextPost, siteOrigin, posts),
      'utf8'
    );
  });

  // Clean canonical URLs only in sitemap.xml (no /index.html, no utility /decoder.html)
  const urls = [
    `${siteOrigin}/`,
    ...posts.map((p) => `${siteOrigin}/${p.staticPath}`),
  ];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc><lastmod>2026-12-08</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(DOCS_DIR, 'sitemap.xml'), sitemap, 'utf8');

  // Focused robots.txt protecting utility/test endpoints and prioritising /posts/
  const robots = [
    'User-agent: *',
    'Allow: /',
    'Allow: /posts/',
    'Disallow: /decoder.html',
    'Disallow: /generate-test-url.html',
    'Disallow: /test-index.html',
    `Sitemap: ${siteOrigin}/sitemap.xml`,
    '',
  ].join('\n');
  fs.writeFileSync(path.join(DOCS_DIR, 'robots.txt'), robots, 'utf8');

  console.log(`Built The Triviality Register for ${siteOrigin} -> ${DOCS_DIR} (${posts.length} posts)`);
}

if (require.main === module) {
  buildIndex();
}

module.exports = { buildIndex, loadPosts };

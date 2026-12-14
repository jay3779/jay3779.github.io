/**
 * Build Blog Index, Pillar Essays & Paginated 5-Stage Field Dispatches for b.jaysha.ws (The Triviality Register)
 * Compiles posts/0*.md into docs/posts/<slug>/index.html and approved posts/dispatches/*.md into
 * docs/dispatches/ (paginated index, stage-1..5 archives, per-dispatch pages), plus sitemap.xml and robots.txt.
 */

const fs = require('fs');
const path = require('path');
const { encodeMarkdown } = require('./triviality/encoder');
const { parseFrontmatter, renderMarkdown } = require('./triviality/markdown');
const {
  DISPATCH_STAGES,
  renderIndexPage,
  renderPostPage,
  renderDecoderPage,
  renderDispatchPage,
  renderDispatchesIndexPage,
} = require('./triviality/templates');

const PKG_ROOT = path.join(__dirname, '..');
const POSTS_DIR = path.join(PKG_ROOT, 'posts');
const DISPATCHES_DIR = path.join(POSTS_DIR, 'dispatches');
const DOCS_DIR = path.join(PKG_ROOT, 'docs');
const COMICS_SRC_DIR = path.join(PKG_ROOT, 'comics');
const STYLES_SRC = path.join(__dirname, 'triviality', 'styles.css');
const DISPATCHES_PER_PAGE = 24;

function getSiteOrigin() {
  return process.env.TRIVIALITY_BLOG_ORIGIN || process.env.ITTY_BLOG_SITE_ORIGIN || 'https://b.jaysha.ws';
}

function getTodayIso() {
  return new Date().toISOString().slice(0, 10);
}

function loadPosts(postsDir = POSTS_DIR) {
  const files = fs
    .readdirSync(postsDir)
    .filter((f) => /^0\d-.*\.md$/.test(f))
    .sort();

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(postsDir, file), 'utf8');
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
      dateModified: data.dateModified || '2026-12-08',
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

function loadDispatches(dispatchesDir = DISPATCHES_DIR) {
  if (!fs.existsSync(dispatchesDir)) {
    return [];
  }
  const files = fs
    .readdirSync(dispatchesDir)
    .filter((f) => f.endsWith('.md'))
    .sort();

  return files.map((file) => {
    const raw = fs.readFileSync(path.join(dispatchesDir, file), 'utf8');
    const { data, body } = parseFrontmatter(raw);
    const slug = data.slug || path.basename(file, '.md');
    const title = data.title || slug;
    const stageNum = Math.min(5, Math.max(1, Number(data.stage) || 1));
    const stageMeta = DISPATCH_STAGES.find((s) => s.stage === stageNum) || DISPATCH_STAGES[0];
    const encoded = encodeMarkdown(body, title);

    return {
      slug,
      title,
      seoTitle: data.seoTitle || `${title} | Field Dispatch | The Triviality Register`,
      subtitle: data.subtitle || '',
      description: data.description || data.subtitle || `${stageMeta.label} field dispatch grounded in Burton (2026) and Wilde (1895).`,
      date: data.date || getTodayIso().slice(0, 7),
      stage: stageNum,
      stageSlug: data.stageSlug || stageMeta.slug,
      stageLabel: data.stageLabel || stageMeta.label,
      theme: data.theme || stageMeta.theme,
      sector: data.sector || 'a regulatory complaint desk',
      anchorEssayUrl: data.anchorEssayUrl || stageMeta.anchorUrl,
      anchorEssayTitle: data.anchorEssayTitle || stageMeta.anchorTitle,
      burtonLens: data.burtonLens || '',
      wildeMotif: data.wildeMotif || '',
      quoteSource: data.quoteSource || 'email body exchange',
      comicSrc: data.comicSrc || '',
      comicAlt: data.comicAlt || '',
      comicCaption: data.comicCaption || '',
      staticPath: `dispatches/${slug}/`,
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

function buildIndex(options = {}) {
  const postsDir = options.postsDir || POSTS_DIR;
  const dispatchesDir = options.dispatchesDir || path.join(postsDir, 'dispatches');
  const docsDir = options.docsDir || DOCS_DIR;
  const siteOrigin = (options.siteOrigin || getSiteOrigin()).replace(/\/$/, '');
  const lastMod = getTodayIso();

  const posts = loadPosts(postsDir);
  const dispatches = loadDispatches(dispatchesDir);

  fs.mkdirSync(docsDir, { recursive: true });
  fs.mkdirSync(path.join(docsDir, 'posts'), { recursive: true });
  fs.mkdirSync(path.join(docsDir, 'dispatches'), { recursive: true });

  fs.copyFileSync(STYLES_SRC, path.join(docsDir, 'styles.css'));
  const comicsSrc = options.comicsDir || COMICS_SRC_DIR;
  if (fs.existsSync(comicsSrc)) {
    const docsComicsDir = path.join(docsDir, 'comics');
    fs.mkdirSync(docsComicsDir, { recursive: true });
    for (const f of fs.readdirSync(comicsSrc)) {
      const srcPath = path.join(comicsSrc, f);
      if (fs.statSync(srcPath).isFile()) {
        fs.copyFileSync(srcPath, path.join(docsComicsDir, f));
      }
    }
  }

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
  fs.writeFileSync(path.join(postsDir, 'index.json'), JSON.stringify(manifest, null, 2) + '\n', 'utf8');

  const dispatchManifest = dispatches.map((d) => ({
    slug: d.slug,
    title: d.title,
    subtitle: d.subtitle,
    date: d.date,
    stage: d.stage,
    stageLabel: d.stageLabel,
    theme: d.theme,
    sector: d.sector,
    anchorEssayUrl: d.anchorEssayUrl,
    comicSrc: d.comicSrc,
    staticPath: d.staticPath,
    url: `${siteOrigin}/${d.url}`,
    compressedSize: d.compressedSize,
  }));
  fs.writeFileSync(
    path.join(postsDir, 'dispatches-index.json'),
    JSON.stringify(dispatchManifest, null, 2) + '\n',
    'utf8'
  );

  fs.writeFileSync(path.join(docsDir, 'index.html'), renderIndexPage(posts, siteOrigin, dispatches.length), 'utf8');
  fs.writeFileSync(path.join(docsDir, 'decoder.html'), renderDecoderPage(siteOrigin), 'utf8');

  posts.forEach((post, idx) => {
    const postDir = path.join(docsDir, 'posts', post.slug);
    fs.mkdirSync(postDir, { recursive: true });
    const prevPost = idx > 0 ? posts[idx - 1] : null;
    const nextPost = idx < posts.length - 1 ? posts[idx + 1] : null;
    fs.writeFileSync(
      path.join(postDir, 'index.html'),
      renderPostPage(post, prevPost, nextPost, siteOrigin, posts),
      'utf8'
    );
  });

  // Compute per-stage counts for archive tabs
  const stageCounts = {};
  for (const st of DISPATCH_STAGES) {
    stageCounts[st.stage] = dispatches.filter((d) => d.stage === st.stage).length;
  }

  // Paginated master /dispatches/ archive
  const totalPages = Math.max(1, Math.ceil(dispatches.length / DISPATCHES_PER_PAGE));
  for (let page = 1; page <= totalPages; page += 1) {
    const slice = dispatches.slice((page - 1) * DISPATCHES_PER_PAGE, page * DISPATCHES_PER_PAGE);
    const outDir = page === 1 ? path.join(docsDir, 'dispatches') : path.join(docsDir, 'dispatches', 'page', String(page));
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(
      path.join(outDir, 'index.html'),
      renderDispatchesIndexPage(slice, {
        siteOrigin,
        page,
        totalPages,
        activeStage: 0,
        allDispatchesCount: dispatches.length,
        stageCounts,
      }),
      'utf8'
    );
  }

  // Stage-filtered /dispatches/stage-<1..5>/ archives
  for (const st of DISPATCH_STAGES) {
    const filtered = dispatches.filter((d) => d.stage === st.stage);
    const stTotalPages = Math.max(1, Math.ceil(filtered.length / DISPATCHES_PER_PAGE));
    for (let page = 1; page <= stTotalPages; page += 1) {
      const slice = filtered.slice((page - 1) * DISPATCHES_PER_PAGE, page * DISPATCHES_PER_PAGE);
      const outDir =
        page === 1
          ? path.join(docsDir, 'dispatches', `stage-${st.stage}`)
          : path.join(docsDir, 'dispatches', `stage-${st.stage}`, 'page', String(page));
      fs.mkdirSync(outDir, { recursive: true });
      fs.writeFileSync(
        path.join(outDir, 'index.html'),
        renderDispatchesIndexPage(slice, {
          siteOrigin,
          page,
          totalPages: stTotalPages,
          activeStage: st.stage,
          allDispatchesCount: dispatches.length,
          stageCounts,
        }),
        'utf8'
      );
    }
  }

  // Individual dispatch pages
  dispatches.forEach((dispatch, idx) => {
    const dDir = path.join(docsDir, 'dispatches', dispatch.slug);
    fs.mkdirSync(dDir, { recursive: true });
    const prevD = idx > 0 ? dispatches[idx - 1] : null;
    const nextD = idx < dispatches.length - 1 ? dispatches[idx + 1] : null;
    fs.writeFileSync(
      path.join(dDir, 'index.html'),
      renderDispatchPage(dispatch, prevD, nextD, siteOrigin),
      'utf8'
    );
  });

  // Clean canonical URLs in sitemap.xml
  const urls = [
    `${siteOrigin}/`,
    ...posts.map((p) => `${siteOrigin}/${p.staticPath}`),
    `${siteOrigin}/dispatches/`,
    ...DISPATCH_STAGES.map((st) => `${siteOrigin}/dispatches/stage-${st.stage}/`),
    ...dispatches.map((d) => `${siteOrigin}/${d.staticPath}`),
  ];
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
    .map((u) => `  <url><loc>${u}</loc><lastmod>${lastMod}</lastmod></url>`)
    .join('\n')}\n</urlset>\n`;
  fs.writeFileSync(path.join(docsDir, 'sitemap.xml'), sitemap, 'utf8');

  const robots = [
    'User-agent: *',
    'Allow: /',
    'Allow: /posts/',
    'Allow: /dispatches/',
    'Disallow: /decoder.html',
    'Disallow: /generate-test-url.html',
    'Disallow: /test-index.html',
    `Sitemap: ${siteOrigin}/sitemap.xml`,
    '',
  ].join('\n');
  fs.writeFileSync(path.join(docsDir, 'robots.txt'), robots, 'utf8');

  console.log(
    `Built The Triviality Register for ${siteOrigin} -> ${docsDir} (${posts.length} pillar essays, ${dispatches.length} approved dispatches)`
  );
  return { postsCount: posts.length, dispatchesCount: dispatches.length };
}

if (require.main === module) {
  buildIndex();
}

module.exports = { buildIndex, loadPosts, loadDispatches, DISPATCHES_PER_PAGE };

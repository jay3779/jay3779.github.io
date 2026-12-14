/**
 * Platform Unit & Integration Tests for The Triviality Register (b.jaysha.ws)
 * Verifies:
 * - Markdown image/comic-strip rendering & XSS neutralization
 * - Conditional blockquote cite handling
 * - 5-stage paginated /dispatches/ build & pillar /posts/ preservation
 */

const assert = require('assert');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { renderMarkdown } = require('./triviality/markdown');
const { buildIndex } = require('./build-index');

// 1. Markdown image & comic-strip figure rendering + XSS blocking
const mdWithComic = [
  '![Lady Bracknall inspects margins](/images/strip-01.png "Panel 1: The Handbag Standard")',
  '',
  '![Bad](javascript:alert(1))',
  '',
  '<script>alert("xss")</script>',
  '',
  '> **[Jack (Ernest)]:** Please confirm the statutory basis.',
  '> **[Lady Bracknall]:** Your margin was 2mm narrow.',
  '> — Pseudonymised vignette (email body exchange)',
].join('\n');

const rendered = renderMarkdown(mdWithComic);
assert(rendered.includes('<figure class="comic-strip">'), 'Expected comic-strip figure');
assert(rendered.includes('src="/images/strip-01.png"'), 'Expected safe image src');
assert(rendered.includes('<figcaption>Panel 1: The Handbag Standard</figcaption>'), 'Expected comic caption');
assert(rendered.includes('#blocked-unsafe-url'), 'Expected javascript: URL to be blocked');
assert(!rendered.includes('<script>'), 'Expected raw script tag to be escaped');
assert(!rendered.includes('cite="https://www.psychologytoday.com'), 'Expected non-Burton vignette quote to omit Burton cite attribute');
assert(rendered.includes('<strong>[Lady Bracknall]:</strong>'), 'Expected bold speaker placeholder inside blockquote');

// Burton blockquote MUST retain Burton cite
const burtonQuote = renderMarkdown('> Few people nowadays can afford to be trivial.\n> — Neel Burton, *The Psychology of Triviality* (2026)');
assert(burtonQuote.includes('cite="https://www.psychologytoday.com/us/blog/ataraxia/202611/the-psychology-of-triviality"'));

// 2. Full isolated build test with 5 pillar essays + 30 synthetic dispatches across all 5 stages (verifying pagination!)
const tmpRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'triviality-platform-test-'));
try {
  const postsDir = path.join(tmpRoot, 'posts');
  const dispDir = path.join(postsDir, 'dispatches');
  const docsDir = path.join(tmpRoot, 'docs');
  fs.mkdirSync(dispDir, { recursive: true });

  // Copy real 5 pillar essays into temp postsDir
  const realPostsDir = path.join(__dirname, '..', 'posts');
  for (const f of fs.readdirSync(realPostsDir).filter((n) => /^0\d-.*\.md$/.test(n))) {
    fs.copyFileSync(path.join(realPostsDir, f), path.join(postsDir, f));
  }

  // Create 30 synthetic dispatches across Stages 1-5 to exercise >24 pagination
  for (let i = 1; i <= 30; i += 1) {
    const stage = ((i - 1) % 5) + 1;
    const slug = `pilot-${String(i).padStart(2, '0')}-stage-${stage}`;
    const md = [
      '---',
      `slug: ${slug}`,
      `title: "Dispatch ${i}: Stage ${stage} Vignette"`,
      'subtitle: "A short pseudonymised field vignette."',
      'date: 2026-12',
      `stage: ${stage}`,
      'sector: "a healthcare regulator"',
      'comicSrc: "/images/sample-strip.png"',
      'comicAlt: "Lady Bracknall at the desk"',
      'comicCaption: "Tasteful two-panel illustration."',
      '---',
      '',
      `Calibrated to Stage ${stage}.`,
      '',
      '> **[Jack (Ernest)]:** Please address the dated statutory breach.',
      '> **[Lady Bracknall]:** We have logged your comments and closed this file.',
      '> — Pseudonymised vignette (email body exchange)',
    ].join('\n');
    fs.writeFileSync(path.join(dispDir, `${slug}.md`), md, 'utf8');
  }

  const res = buildIndex({ postsDir, dispatchesDir: dispDir, docsDir, siteOrigin: 'https://b.jaysha.ws' });
  assert.strictEqual(res.postsCount, 5);
  assert.strictEqual(res.dispatchesCount, 30);

  // Verify pillar essays intact
  assert(fs.existsSync(path.join(docsDir, 'posts', 'lady-bracknell-at-the-triage-desk', 'index.html')));
  assert(fs.existsSync(path.join(docsDir, 'posts', 'art-of-disciplined-insolence', 'index.html')));

  // Verify paginated /dispatches/ (page 1 & page 2) and all 5 stage pages
  assert(fs.existsSync(path.join(docsDir, 'dispatches', 'index.html')));
  assert(fs.existsSync(path.join(docsDir, 'dispatches', 'page', '2', 'index.html')));
  for (let s = 1; s <= 5; s += 1) {
    assert(fs.existsSync(path.join(docsDir, 'dispatches', `stage-${s}`, 'index.html')));
  }

  // Verify individual dispatch page renders comic figure cleanly, dialogue tile class, SEO schema, and inline SVG data URI in CSS
  const sampleHtml = fs.readFileSync(path.join(docsDir, 'dispatches', 'pilot-01-stage-1', 'index.html'), 'utf8');
  const builtCss = fs.readFileSync(path.join(docsDir, 'styles.css'), 'utf8');
  assert(sampleHtml.includes('<html lang="en-GB">'));
  assert(sampleHtml.includes('max-image-preview:large'));
  assert(sampleHtml.includes('<figure class="comic-strip">'));
  assert(sampleHtml.includes('fetchpriority="high"'));
  assert(sampleHtml.includes('width="1200" height="675"'));
  assert(sampleHtml.includes('dispatch-dialogue'));
  assert(sampleHtml.includes('/images/sample-strip.png'));
  assert(sampleHtml.includes('"ImageObject"'));
  assert(sampleHtml.includes('"ComicStory"'));
  assert(sampleHtml.includes('More dispatches'));
  assert(sampleHtml.includes('og:image:alt'));
  assert(!sampleHtml.includes('sourceHash'));
  assert(builtCss.includes('data:image/svg+xml'));
  assert(builtCss.includes('background-color: #122523;'));
  assert(builtCss.includes('rgba(204, 162, 72, 0.48)'));

  // Verify archive & stage pages have CollectionPage + ItemList JSON-LD, OG image, and H2 card headings (no H1->H3 skip)
  const indexHtml = fs.readFileSync(path.join(docsDir, 'dispatches', 'index.html'), 'utf8');
  const stage1Html = fs.readFileSync(path.join(docsDir, 'dispatches', 'stage-1', 'index.html'), 'utf8');
  assert(indexHtml.includes('"CollectionPage"'));
  assert(indexHtml.includes('"ItemList"'));
  assert(indexHtml.includes('property="og:image"'));
  assert(indexHtml.includes('class="dispatch-thumb"'));
  assert(indexHtml.includes('<h2><a href="/dispatches/'));
  assert(stage1Html.includes('"CollectionPage"'));
  assert(stage1Html.includes('property="og:image"'));

  // Verify Google Image Sitemap, llms.txt, llms-full.txt, robots.txt, and IndexNow key file
  const sitemapXml = fs.readFileSync(path.join(docsDir, 'sitemap.xml'), 'utf8');
  assert(sitemapXml.includes('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"'));
  assert(sitemapXml.includes('<image:image>'));
  assert(sitemapXml.includes('<image:loc>https://b.jaysha.ws/images/sample-strip.png</image:loc>'));

  const llmsTxt = fs.readFileSync(path.join(docsDir, 'llms.txt'), 'utf8');
  const llmsFullTxt = fs.readFileSync(path.join(docsDir, 'llms-full.txt'), 'utf8');
  assert(llmsTxt.includes('# The Triviality Register'));
  assert(llmsTxt.includes('/dispatches/pilot-01-stage-1/'));
  assert(llmsFullTxt.includes('Comic Plate:'));

  const robotsTxt = fs.readFileSync(path.join(docsDir, 'robots.txt'), 'utf8');
  assert(robotsTxt.includes('Allow: /comics/'));
  assert(robotsTxt.includes('Allow: /llms.txt'));

  const indexNowKey = fs.readFileSync(path.join(docsDir, '07f9760a12db3147117f5ce11f69c1d0.txt'), 'utf8').trim();
  assert.strictEqual(indexNowKey, '07f9760a12db3147117f5ce11f69c1d0');

  console.log('✅ Platform markdown, XSS, 5-stage archive, pagination & SEO artifact tests passed!');
} finally {
  fs.rmSync(tmpRoot, { recursive: true, force: true });
}

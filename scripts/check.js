/**
 * Automated build & content audit for dist/.
 * Verifies:
 *  - All 61 HTML files exist
 *  - Zero unresolved {placeholder} tokens in rendered HTML prose
 *  - Unique <title> and <meta name="description"> across indexable pages
 *  - Exactly one <h1>, skip link, sticky tel:112 link, and Organization JSON-LD per page
 *  - Valid internal links across all rendered HTML pages
 *  - Zero banned medical/hype claims
 *  - Valid sitemap.xml, robots.txt, site.webmanifest, and PNG/ICO binary signatures
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

const errors = [];
const ok = (msg) => console.log(`✓ ${msg}`);
const fail = (msg) => { errors.push(msg); console.error(`✗ ${msg}`); };

function walkHtml(dir, list = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'ad-templates') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, list);
    else if (entry.name.endsWith('.html')) list.push(full);
  }
  return list;
}

if (!fs.existsSync(DIST)) {
  console.error('dist/ not found. Run npm run build first.');
  process.exit(1);
}

const EXPECTED_LANGS = 23;
const EXPECTED_ROUTES = 27;
const EXPECTED_PAGES = EXPECTED_ROUTES * EXPECTED_LANGS + 1;
const htmlFiles = walkHtml(DIST).sort();
if (htmlFiles.length !== EXPECTED_PAGES) fail(`Expected ${EXPECTED_PAGES} HTML files, found ${htmlFiles.length}`);
else ok(`Found ${htmlFiles.length} HTML files (${EXPECTED_ROUTES} routes × ${EXPECTED_LANGS} languages + 404.html)`);

const titles = new Map();
const descs = new Map();
const banned = [/100%\s*accurate/i, /guaranteed\s+cure/i, /cures?\s+(any|all|every)/i];

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file);
  const html = fs.readFileSync(file, 'utf8');

  // Check exactly one <h1>
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) fail(`${rel}: expected 1 <h1>, found ${h1Count}`);

  // Skip link & tel:112
  if (!html.includes('href="#main"')) fail(`${rel}: missing skip-to-content link`);
  if (!html.includes('href="tel:112"')) fail(`${rel}: missing emergency tel:112 link`);
  if (!html.includes('"@type":"Organization"')) fail(`${rel}: missing Organization JSON-LD`);

  // Strip JSON blocks and data-* template attributes before checking unresolved {tokens}
  const visibleOnly = html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/g, '')
    .replace(/data-success-(?:title|body|next)="[^"]*"/g, '');
  const unresolved = visibleOnly.match(/\{[a-zA-Z0-9_]+\}/g);
  if (unresolved) fail(`${rel}: unresolved placeholders: ${[...new Set(unresolved)].join(', ')}`);

  // Banned claims
  for (const re of banned) {
    if (re.test(visibleOnly)) fail(`${rel}: matched banned claim ${re}`);
  }

  // Unique title & description for non-404 pages
  if (rel !== '404.html') {
    const tMatch = html.match(/<title>([^<]+)<\/title>/);
    const dMatch = html.match(/<meta name="description" content="([^"]+)">/);
    if (!tMatch) fail(`${rel}: missing <title>`);
    else if (titles.has(tMatch[1])) fail(`${rel}: duplicate <title> with ${titles.get(tMatch[1])}`);
    else titles.set(tMatch[1], rel);

    if (!dMatch) fail(`${rel}: missing meta description`);
    else if (descs.has(dMatch[1])) fail(`${rel}: duplicate meta description with ${descs.get(dMatch[1])}`);
    else descs.set(dMatch[1], rel);
  }

  // Check internal href/src links resolve inside dist/
  const links = [...html.matchAll(/\b(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)].map((m) => m[1]);
  for (const href of links) {
    if (href === '/') continue;
    const clean = href.replace(/^\//, '');
    const asFile = path.join(DIST, clean);
    const asIndex = path.join(DIST, clean, 'index.html');
    if (!fs.existsSync(asFile) && !fs.existsSync(asIndex)) {
      fail(`${rel}: broken internal target ${href}`);
    }
  }
}
ok('Checked headings, skip links, tel:112 bar, JSON-LD, unique meta, banned claims, and internal links');

// Check sitemap, robots, manifest
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf8');
const urlCount = (sitemap.match(/<loc>/g) || []).length;
const expectedUrls = EXPECTED_ROUTES * EXPECTED_LANGS;
if (urlCount !== expectedUrls) fail(`sitemap.xml expected ${expectedUrls} <loc> entries, found ${urlCount}`);
else ok(`sitemap.xml valid (${urlCount} URLs with hreflang alternates)`);

const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf8');
if (!robots.includes('Sitemap:')) fail('robots.txt missing Sitemap directive');
else ok('robots.txt valid');

const manifest = JSON.parse(fs.readFileSync(path.join(DIST, 'site.webmanifest'), 'utf8'));
if (!manifest.name || !Array.isArray(manifest.icons)) fail('site.webmanifest invalid');
else ok('site.webmanifest valid');

// Check PNG/ICO signatures
const PNG_SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
for (const img of ['assets/img/logo-512.png', 'assets/img/apple-touch-icon.png', 'assets/img/og-image.png']) {
  const b = fs.readFileSync(path.join(DIST, img));
  if (!b.subarray(0, 8).equals(PNG_SIG)) fail(`${img}: invalid PNG signature`);
}
const ico = fs.readFileSync(path.join(DIST, 'favicon.ico'));
if (ico.readUInt16LE(0) !== 0 || ico.readUInt16LE(2) !== 1) fail('favicon.ico: invalid ICO header');
ok('Binary PNG and ICO image headers valid');

// Print bundle sizes
const cssFiles = fs.readdirSync(path.join(DIST, 'assets/css'));
const jsFiles = fs.readdirSync(path.join(DIST, 'assets/js'));
const cssSize = fs.statSync(path.join(DIST, 'assets/css', cssFiles[0])).size;
const jsSize = fs.statSync(path.join(DIST, 'assets/js', jsFiles[0])).size;
console.log(`Bundle sizes: ${cssFiles[0]} = ${(cssSize / 1024).toFixed(1)} KB, ${jsFiles[0]} = ${(jsSize / 1024).toFixed(1)} KB`);

if (errors.length) {
  console.error(`\nAudit failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log('\nAll checks passed.');

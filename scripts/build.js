/**
 * Static site builder for Carenidaan.ai (CareOS).
 * Builds 20 routes × 3 languages (en, hi, hinglish) + 404.html into dist/,
 * plus hashed CSS/JS, sitemap.xml, robots.txt, site.webmanifest, _headers, and vercel.json.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

import config from '../src/config.js';
import en from '../src/i18n/en.js';
import hi from '../src/i18n/hi.js';
import hinglish from '../src/i18n/hinglish.js';
import bn from '../src/i18n/bn.js';
import te from '../src/i18n/te.js';
import mr from '../src/i18n/mr.js';
import ta from '../src/i18n/ta.js';
import ur from '../src/i18n/ur.js';
import gu from '../src/i18n/gu.js';
import kn from '../src/i18n/kn.js';
import ml from '../src/i18n/ml.js';
import orLang from '../src/i18n/or.js';
import pa from '../src/i18n/pa.js';
import asLang from '../src/i18n/as.js';
import mai from '../src/i18n/mai.js';
import sa from '../src/i18n/sa.js';
import ks from '../src/i18n/ks.js';
import kok from '../src/i18n/kok.js';
import ne from '../src/i18n/ne.js';
import sd from '../src/i18n/sd.js';
import doi from '../src/i18n/doi.js';
import mni from '../src/i18n/mni.js';
import sat from '../src/i18n/sat.js';
import { makeT } from '../src/lib.js';
import { HEAD_SCRIPT, PATHS, layout } from '../src/layout.js';
import { renderPage } from '../src/pages.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIST = path.join(ROOT, 'dist');

const LANGS = [
  { code: 'en', prefix: '', htmlLang: 'en-IN', hreflang: 'en-IN', label: 'English', short: 'EN', dict: en },
  { code: 'hi', prefix: '/hi', htmlLang: 'hi', hreflang: 'hi-IN', label: 'हिन्दी', short: 'हिन्दी', dict: hi },
  { code: 'hinglish', prefix: '/hinglish', htmlLang: 'hi-Latn', hreflang: 'en-IN', label: 'Hinglish', short: 'Hinglish', dict: hinglish },
  { code: 'bn', prefix: '/bn', htmlLang: 'bn', hreflang: 'bn-IN', label: 'বাংলা', short: 'বাংলা', dict: bn },
  { code: 'te', prefix: '/te', htmlLang: 'te', hreflang: 'te-IN', label: 'తెలుగు', short: 'తెలుగు', dict: te },
  { code: 'mr', prefix: '/mr', htmlLang: 'mr', hreflang: 'mr-IN', label: 'मराठी', short: 'मराठी', dict: mr },
  { code: 'ta', prefix: '/ta', htmlLang: 'ta', hreflang: 'ta-IN', label: 'தமிழ்', short: 'தமிழ்', dict: ta },
  { code: 'ur', prefix: '/ur', htmlLang: 'ur', hreflang: 'ur-IN', dir: 'rtl', label: 'اردو', short: 'اردو', dict: ur },
  { code: 'gu', prefix: '/gu', htmlLang: 'gu', hreflang: 'gu-IN', label: 'ગુજરાતી', short: 'ગુજરાતી', dict: gu },
  { code: 'kn', prefix: '/kn', htmlLang: 'kn', hreflang: 'kn-IN', label: 'ಕನ್ನಡ', short: 'ಕನ್ನಡ', dict: kn },
  { code: 'ml', prefix: '/ml', htmlLang: 'ml', hreflang: 'ml-IN', label: 'മലയാളം', short: 'മലയാളം', dict: ml },
  { code: 'or', prefix: '/or', htmlLang: 'or', hreflang: 'or-IN', label: 'ଓଡ଼ିଆ', short: 'ଓଡ଼ିଆ', dict: orLang },
  { code: 'pa', prefix: '/pa', htmlLang: 'pa', hreflang: 'pa-IN', label: 'ਪੰਜਾਬੀ', short: 'ਪੰਜਾਬੀ', dict: pa },
  { code: 'as', prefix: '/as', htmlLang: 'as', hreflang: 'as-IN', label: 'অসমীয়া', short: 'অসমীয়া', dict: asLang },
  { code: 'mai', prefix: '/mai', htmlLang: 'mai', hreflang: 'mai-IN', label: 'मैथिली', short: 'मैथिली', dict: mai },
  { code: 'sa', prefix: '/sa', htmlLang: 'sa', hreflang: 'sa-IN', label: 'संस्कृतम्', short: 'संस्कृतम्', dict: sa },
  { code: 'ks', prefix: '/ks', htmlLang: 'ks', hreflang: 'ks-IN', dir: 'rtl', label: 'کٲشُر', short: 'کٲشُر', dict: ks },
  { code: 'kok', prefix: '/kok', htmlLang: 'kok', hreflang: 'kok-IN', label: 'कोंकणी', short: 'कोंकणी', dict: kok },
  { code: 'ne', prefix: '/ne', htmlLang: 'ne', hreflang: 'ne-IN', label: 'नेपाली', short: 'नेपाली', dict: ne },
  { code: 'sd', prefix: '/sd', htmlLang: 'sd', hreflang: 'sd-IN', label: 'सिन्धी', short: 'सिन्धी', dict: sd },
  { code: 'doi', prefix: '/doi', htmlLang: 'doi', hreflang: 'doi-IN', label: 'डोगरी', short: 'डोगरी', dict: doi },
  { code: 'mni', prefix: '/mni', htmlLang: 'mni', hreflang: 'mni-IN', label: 'মৈতৈলোন্', short: 'মৈতৈলোন্', dict: mni },
  { code: 'sat', prefix: '/sat', htmlLang: 'sat', hreflang: 'sat-IN', label: 'ᱥᱟᱱᱛᱟᱲᱤ', short: 'ᱥᱟᱱᱛᱟᱲᱤ', dict: sat },
];

const sha = (buf, len = 8) => crypto.createHash('sha256').update(buf).digest('hex').slice(0, len);
const cspHash = (str) => crypto.createHash('sha256').update(str, 'utf8').digest('base64');

function cleanDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function writeOut(relPath, content) {
  const full = path.join(DIST, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, content);
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function buildRoutes() {
  const routes = [
    { key: 'home', id: 'home', nav: 'home', path: PATHS.home },
    { key: 'about', id: 'about', nav: 'about', path: PATHS.about },
    { key: 'product', id: 'product', nav: 'product', path: PATHS.product },
    { key: 'safety', id: 'safety', nav: 'safety', path: PATHS.safety },
    { key: 'partners', id: 'partners', nav: 'partners', path: PATHS.partners },
    { key: 'careers', id: 'careers', nav: 'careers', path: PATHS.careers },
    { key: 'book', id: 'book', nav: 'book', path: PATHS.book },
    { key: 'early', id: 'early', nav: 'early', path: PATHS.early },
    { key: 'contact', id: 'contact', nav: 'contact', path: PATHS.contact },
    { key: 'faq', id: 'faq', nav: 'faq', path: PATHS.faq },
    { key: 'privacy', id: 'privacy', nav: 'privacy', path: PATHS.privacy },
    { key: 'terms', id: 'terms', nav: 'terms', path: PATHS.terms },
    { key: 'articles', id: 'articles', nav: 'articles', path: PATHS.articles },
    { key: 'blog', id: 'blog', nav: 'blog', path: PATHS.blog },
  ];

  for (const slug of Object.keys(en.roles)) {
    routes.push({ key: 'role', id: 'role', nav: 'careers', slug, path: `/careers/${slug}/` });
  }
  for (const slug of Object.keys(en.articles)) {
    routes.push({ key: 'article', id: 'article', nav: 'articles', slug, path: `/articles/${slug}/` });
  }
  for (const slug of Object.keys(en.posts)) {
    routes.push({ key: 'post', id: 'post', nav: 'blog', slug, path: `/blog/${slug}/` });
  }
  return routes;
}

function main() {
  // Merge any custom roles from src/roles.json into all language dictionaries
  const customRolesPath = path.join(ROOT, 'src', 'roles.json');
  if (fs.existsSync(customRolesPath)) {
    const extraRoles = JSON.parse(fs.readFileSync(customRolesPath, 'utf8'));
    if (extraRoles && typeof extraRoles === 'object') {
      Object.assign(en.roles, extraRoles);
      for (const l of LANGS) {
        l.dict.roles = { ...l.dict.roles, ...extraRoles };
      }
    }
  }

  cleanDir(DIST);

  // 1. Hash CSS & JS
  const cssSrc = fs.readFileSync(path.join(ROOT, 'assets/css/site.css'));
  const jsSrc = fs.readFileSync(path.join(ROOT, 'assets/js/site.js'));
  const cssOut = `/assets/css/site.${sha(cssSrc)}.css`;
  const jsOut = `/assets/js/site.${sha(jsSrc)}.js`;
  writeOut(cssOut.slice(1), cssSrc);
  writeOut(jsOut.slice(1), jsSrc);

  // 2. Copy static images + root favicon.ico + ad-templates
  copyDir(path.join(ROOT, 'assets/img'), path.join(DIST, 'assets/img'));
  fs.copyFileSync(path.join(ROOT, 'assets/img/favicon.ico'), path.join(DIST, 'favicon.ico'));
  const adDir = path.join(ROOT, 'ad-templates');
  if (fs.existsSync(adDir)) copyDir(adDir, path.join(DIST, 'ad-templates'));

  const assets = { css: cssOut, js: jsOut };
  const globals = {
    year: new Date().getFullYear(),
    legalName: config.legalName,
    siteName: config.siteName,
    productName: config.productName,
    date: config.legalUpdated,
  };
  const warnings = new Set();
  const routes = buildRoutes();
  const sitemapEntries = [];
  let pageCount = 0;

  // 3. Render 20 routes × 3 languages
  for (const route of routes) {
    const alternates = Object.fromEntries(LANGS.map((l) => [l.code, `${l.prefix}${route.path}`]));

    for (const lang of LANGS) {
      const t = makeT(lang.dict, en, globals, lang.code, warnings);
      const url = (p) => `${lang.prefix}${p}`;
      const ctx = { t, lang, langs: LANGS, config, alternates, page: route, assets, url };
      const rendered = renderPage(route.key, ctx, route.slug);
      const html = layout(ctx, rendered);
      const routePath = alternates[lang.code];
      const fileRel = routePath === '/' ? 'index.html' : `${routePath.replace(/^\//, '')}index.html`;
      writeOut(fileRel, html);
      pageCount++;
    }

    sitemapEntries.push(alternates);
  }

  // 4. Render 404.html (English root fallback)
  {
    const lang = LANGS[0];
    const t = makeT(lang.dict, en, globals, lang.code, warnings);
    const notFoundRoute = { key: 'notFound', id: 'not-found', nav: '', path: '/404.html', noindex: true };
    const alternates = Object.fromEntries(LANGS.map((l) => [l.code, `${l.prefix}/`]));
    const ctx = { t, lang, langs: LANGS, config, alternates, page: notFoundRoute, assets, url: (p) => p };
    const html = layout(ctx, renderPage('notFound', ctx));
    writeOut('404.html', html);
    pageCount++;
  }

  // 5. sitemap.xml (with xhtml:link hreflang alternates across all 23 languages)
  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${sitemapEntries
  .map((alt) => LANGS.map((l) => `  <url>
    <loc>${config.siteUrl}${alt[l.code]}</loc>
    <lastmod>${config.legalUpdated}</lastmod>
${LANGS.filter((x) => x.code !== 'hinglish').map((x) => `    <xhtml:link rel="alternate" hreflang="${x.hreflang}" href="${config.siteUrl}${alt[x.code]}" />`).join('\n')}
    <xhtml:link rel="alternate" hreflang="x-default" href="${config.siteUrl}${alt.en}" />
  </url>`).join('\n'))
  .join('\n')}
</urlset>
`;
  writeOut('sitemap.xml', sitemapXml);

  // 6. robots.txt
  writeOut('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${config.siteUrl}/sitemap.xml\n`);

  // 7. site.webmanifest
  const manifest = {
    name: `${config.siteName} — ${config.productName}`,
    short_name: config.productName,
    description: en.pages.home.description,
    start_url: '/',
    display: 'standalone',
    background_color: '#F5F2E9',
    theme_color: '#1F3D33',
    icons: [
      { src: '/assets/img/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
      { src: '/assets/img/logo-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    ],
  };
  writeOut('site.webmanifest', JSON.stringify(manifest, null, 2) + '\n');

  // 8. Security & cache headers (_headers for Cloudflare Pages / Netlify, plus vercel.json)
  const scriptHash = cspHash(HEAD_SCRIPT);
  const csp = [
    "default-src 'self'",
    `script-src 'self' 'sha256-${scriptHash}' https://plausible.io https://app.cal.com`,
    "style-src 'self' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data: https:",
    "connect-src 'self' https://plausible.io https://app.cal.com https://*.supabase.co https://script.google.com https://script.googleusercontent.com",
    "frame-src https://app.cal.com",
    "base-uri 'self'",
    "object-src 'none'",
    "frame-ancestors 'none'",
  ].join('; ');

  const headersTxt = `/*
  Content-Security-Policy: ${csp}
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/css/*
  Cache-Control: public, max-age=31536000, immutable

/assets/js/*
  Cache-Control: public, max-age=31536000, immutable

/assets/img/*
  Cache-Control: public, max-age=604800
`;
  writeOut('_headers', headersTxt);

  const vercelJson = {
    buildCommand: 'npm run build',
    outputDirectory: 'dist',
    cleanUrls: true,
    trailingSlash: true,
    headers: [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
      {
        source: '/assets/(css|js)/(.*)',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
    ],
  };
  fs.writeFileSync(path.join(ROOT, 'vercel.json'), JSON.stringify(vercelJson, null, 2) + '\n');

  if (warnings.size) {
    console.warn('\nTranslation warnings:');
    for (const w of warnings) console.warn(' ', w);
  }
  console.log(`Built ${pageCount} HTML pages into dist/ (css: ${cssOut}, js: ${jsOut}).`);
}

main();

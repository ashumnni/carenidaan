/**
 * Page layout: <head> (SEO, Open Graph, structured data), sticky emergency bar,
 * header with nav + language + theme switchers, footer, cookie notice.
 */
import { esc, plain, icon, logoMark, wordmark, attrs } from './lib.js';

/** Inline <head> script: sets theme before paint (no flash) and applies a saved
 *  language preference on direct visits. Its SHA-256 hash is added to the CSP. */
export const HEAD_SCRIPT = `(function(){var d=document.documentElement;d.className=d.className.replace('no-js','js');try{var t=localStorage.getItem('care-theme');if(t==='dark'||t==='light')d.setAttribute('data-theme',t);else if(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches)d.setAttribute('data-theme','dark');var l=localStorage.getItem('care-lang'),c=d.getAttribute('data-lang'),r=document.referrer,same=r&&r.indexOf(location.origin)===0,p=d.getAttribute('data-route'),valid=(d.getAttribute('data-langs')||'').split(',');if(l&&l!==c&&!same&&p&&valid.indexOf(l)!==-1){var pre=l==='en'?'':'/'+l;location.replace(pre+p+location.hash);}}catch(e){}})();`;

const NAV_MAIN = ['product', 'safety', 'partners', 'articles', 'about', 'careers'];
const PATHS = {
  home: '/', product: '/what-careos-does/', safety: '/safety/', partners: '/partners/', about: '/about/',
  careers: '/careers/', articles: '/articles/', blog: '/blog/', ads: '/ad-templates/', faq: '/faq/', contact: '/contact/', book: '/book-a-call/',
  early: '/early-access/', privacy: '/privacy/', terms: '/terms/',
};
export { PATHS };

function langSwitcher(ctx, { up = false, id }) {
  const { t, langs, lang, alternates } = ctx;
  const items = langs
    .map((l) => `<li><a href="${esc(alternates[l.code])}" hreflang="${l.htmlLang}" lang="${l.htmlLang}" data-set-lang="${l.code}"${l.code === lang.code ? ' aria-current="true"' : ''}>${esc(l.label)}</a></li>`)
    .join('');
  return `<details class="lang${up ? ' lang--up' : ''}" id="${id}">
    <summary class="icon-btn" aria-label="${esc(t('common.lang.choose'))}: ${esc(lang.label)}">${icon.globe}<span class="lang-code">${esc(lang.short)}</span></summary>
    <ul class="lang-menu" aria-label="${esc(t('common.lang.label'))}">${items}</ul>
  </details>`;
}

function themeToggle(ctx) {
  const { t } = ctx;
  return `<button type="button" class="icon-btn theme-toggle" data-theme-toggle aria-label="${esc(t('common.theme.toDark'))}" data-label-dark="${esc(t('common.theme.toDark'))}" data-label-light="${esc(t('common.theme.toLight'))}">${icon.moon}${icon.sun}</button>`;
}

function header(ctx) {
  const { t, url, page } = ctx;
  const cur = (k) => (page.nav === k ? ' aria-current="page"' : '');
  const links = NAV_MAIN.map((k) => `<li><a href="${url(PATHS[k])}"${cur(k)}>${t('common.nav.' + k)}</a></li>`).join('');
  const mobileLinks = ['home', ...NAV_MAIN, 'faq', 'book', 'contact']
    .map((k) => `<li><a href="${url(PATHS[k])}"${cur(k)}>${t('common.nav.' + k)}</a></li>`)
    .join('');
  return `<div class="site-top">
  <div class="emergency-bar" role="region" aria-label="${esc(t('common.emergency.text'))}">
    <div class="container">
      <p><span class="dot" aria-hidden="true"></span><strong>${t('common.emergency.text')}</strong></p>
      <a class="emergency-call" href="tel:112" aria-label="${esc(t('common.emergency.aria'))}">${icon.phone}<span>${t('common.emergency.cta')}</span></a>
    </div>
  </div>
  <header class="site-header">
    <div class="container">
      <a class="brand" href="${url('/')}" aria-label="${esc(t('common.homeLabel'))}">${logoMark()}${wordmark()}</a>
      <nav class="nav" aria-label="${esc(t('common.nav.label'))}">
        <ul class="nav-list">${links}</ul>
        ${langSwitcher(ctx, { id: 'lang-top' })}
        ${themeToggle(ctx)}
        <a class="btn btn-primary btn-small nav-cta" href="${url(PATHS.early)}">${t('common.cta.early')}</a>
        <button type="button" class="icon-btn menu-toggle" aria-expanded="false" aria-controls="mobile-nav" data-menu-toggle data-label-open="${esc(t('common.nav.menu'))}" data-label-close="${esc(t('common.nav.close'))}" aria-label="${esc(t('common.nav.menu'))}">${icon.menu}</button>
      </nav>
    </div>
    <div class="mobile-nav" id="mobile-nav" hidden>
      <div class="container">
        <ul>${mobileLinks}</ul>
        <a class="btn btn-primary" href="${url(PATHS.early)}">${t('common.cta.early')}</a>
      </div>
    </div>
  </header>
</div>`;
}

function footer(ctx) {
  const { t, url, config } = ctx;
  const col = (title, keys) => `<div><h2>${t(title)}</h2><ul>${keys.map((k) => `<li><a href="${k === 'ads' ? PATHS[k] : url(PATHS[k])}">${t('common.nav.' + k)}</a></li>`).join('')}</ul></div>`;
  const socials = ['x', 'facebook', 'linkedin', 'instagram']
    .map((k) => `<a href="${esc(config.social[k])}" rel="noopener me" target="_blank" aria-label="${esc(t('common.footer.social.' + k))}">${icon[k]}</a>`)
    .join('');
  return `<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a class="brand" href="${url('/')}" aria-label="${esc(t('common.homeLabel'))}">${logoMark()}${wordmark()}</a>
        <p class="footer-small mt-4">${t('common.footer.tagline')}</p>
        <p class="footer-small"><strong>${t('common.footer.notMedical')}</strong></p>
      </div>
      ${col('common.footer.company', ['about', 'careers', 'articles', 'blog', 'ads', 'contact', 'book'])}
      ${col('common.footer.product', ['product', 'safety', 'partners', 'faq', 'early'])}
      ${col('common.footer.legal', ['privacy', 'terms'])}
      <div class="footer-news">
        <h2>${t('common.footer.newsTitle')}</h2>
        <p class="footer-small">${t('common.footer.newsBody')}</p>
        <form class="form" data-form="newsletter" novalidate data-success-text="${esc(t('common.footer.newsSuccess'))}">
          <div class="field">
            <label for="news-email">${t('common.footer.newsLabel')}</label>
            <div class="news-row">
              <input id="news-email" name="email" type="email" autocomplete="email" required aria-describedby="news-email-error" placeholder="name@example.com">
              <button class="btn btn-light" type="submit">${t('common.footer.newsBtn')}</button>
            </div>
            <p class="field-error" id="news-email-error" aria-live="polite"></p>
          </div>
          <div class="hp" aria-hidden="true"><label>Website <input type="text" name="company_website" tabindex="-1" autocomplete="off"></label></div>
          <div class="form-live" role="status" aria-live="polite"></div>
        </form>
        <h2 class="mt-6">${t('common.footer.follow')}</h2>
        <div class="socials">${socials}</div>
      </div>
    </div>
    <div class="footer-bottom">
      <p class="footer-small">${t('common.footer.rights', { year: new Date().getFullYear(), legalName: esc(config.legalName) })}</p>
      <div class="btn-row">
        <button type="button" class="icon-btn" data-cookie-open>${t('common.footer.cookies')}</button>
        ${langSwitcher(ctx, { up: true, id: 'lang-bottom' })}
        ${themeToggle(ctx)}
      </div>
    </div>
  </div>
</footer>`;
}

function cookieNotice(ctx) {
  const { t, url } = ctx;
  return `<section class="cookie" id="cookie" role="region" aria-labelledby="cookie-title" hidden>
  <h2 id="cookie-title">${t('common.cookie.title')}</h2>
  <p>${t('common.cookie.body')} <a href="${url(PATHS.privacy)}#cookies">${t('common.cookie.more')}</a></p>
  <div class="btn-row">
    <button type="button" class="btn btn-primary btn-small" data-consent="yes">${t('common.cookie.accept')}</button>
    <button type="button" class="btn btn-secondary btn-small" data-consent="no">${t('common.cookie.decline')}</button>
  </div>
</section>`;
}

/** Strings + config the browser script needs (kept small). */
function clientData(ctx) {
  const { t, config, lang } = ctx;
  const f = t('common.forms');
  return {
    lang: lang.code,
    submitUrl: config.submitUrl,
    calLink: config.calLink,
    calOrigin: config.calOrigin,
    plausibleDomain: config.plausibleDomain,
    plausibleSrc: config.plausibleSrc,
    email: config.emails.hello,
    adminEmail: config.adminEmail,
    adminPasscode: config.adminPasscode,
    i18n: {
      ...Object.fromEntries(Object.entries(f).filter(([k]) => k.startsWith('err') || ['sending', 'demo', 'errorTitle'].includes(k))),
      faqResults: t('pages.faq.results'),
      faqResultsOne: t('pages.faq.resultsOne'),
      faqNone: t('pages.faq.none'),
      rolesCount: t('pages.careers.count'),
      rolesCountOne: t('pages.careers.countOne'),
      articlesCount: t('pages.articles.count'),
      articlesCountOne: t('pages.articles.countOne'),
      howCount: t('how.count'),
      calLoading: t('pages.book.loading'),
      calFail: t('pages.book.fail', { email: config.emails.hello }),
    },
  };
}

/**
 * Wrap page body in the full HTML document.
 * opts: { title, description, body, jsonLd: [], moment: 'pulse'|'leaf'|null, ogType }
 */
export function layout(ctx, opts) {
  const { t, lang, langs, config, alternates, page, assets } = ctx;
  const abs = (p) => config.siteUrl + p;
  const canonical = abs(alternates[lang.code]);
  const desc = plain(opts.description);
  const title = plain(opts.title);
  const ogImage = abs('/assets/img/og-image.png');

  const org = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: config.siteName,
    legalName: config.legalName,
    url: config.siteUrl,
    logo: abs('/assets/img/logo-512.png'),
    email: config.emails.hello,
    sameAs: Object.values(config.social),
    brand: { '@type': 'Brand', name: config.productName },
  };
  const ld = [org, ...(opts.jsonLd || [])]
    .map((o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`)
    .join('\n');

  const altLinks = langs
    .map((l) => `<link rel="alternate" hreflang="${l.hreflang}" href="${abs(alternates[l.code])}">`)
    .join('\n') + `\n<link rel="alternate" hreflang="x-default" href="${abs(alternates.en)}">`;
  const langCodes = langs.map((l) => l.code).join(',');
  const routePath = page.noindex ? '/' : page.path;

  const fonts = lang.code === 'hi'
    ? 'family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Noto+Sans+Devanagari:wght@400;500;600;700&family=Sora:wght@500;600;700'
    : 'family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&family=Sora:wght@500;600;700';
  const fontHref = `https://fonts.googleapis.com/css2?${fonts}&display=swap`;

  return `<!doctype html>
<html ${attrs({ lang: lang.htmlLang, dir: lang.dir || null, class: 'no-js', 'data-lang': lang.code, 'data-route': routePath, 'data-langs': langCodes })}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${canonical}">
${altLinks}
<meta name="theme-color" content="#F5F2E9" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#111C18" media="(prefers-color-scheme: dark)">
<meta name="color-scheme" content="light dark">
${page.noindex ? '<meta name="robots" content="noindex">' : ''}
<!-- Open Graph / social -->
<meta property="og:type" content="${opts.ogType || 'website'}">
<meta property="og:site_name" content="${esc(config.siteName)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(config.siteName)} — CareOS">
<meta property="og:locale" content="${t('meta.ogLocale')}">
<meta name="twitter:card" content="summary_large_image">
<!-- Icons -->
<link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<!-- Fonts: preconnect + swap; metric-matched fallbacks are in CSS -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fontHref}">
<link rel="stylesheet" href="${assets.css}">
<script>${HEAD_SCRIPT}</script>
<script type="application/json" id="care-data">${JSON.stringify(clientData(ctx)).replace(/</g, '\\u003c')}</script>
${ld}
<script src="${assets.js}" defer></script>
</head>
<body class="page-${page.id}">
<a class="skip-link" href="#main">${t('common.skip')}</a>
${header(ctx)}
<main id="main" tabindex="-1"${opts.moment ? ` class="moment-${opts.moment}"` : ''}>
${opts.body}
</main>
${footer(ctx)}
${cookieNotice(ctx)}
</body>
</html>
`;
}

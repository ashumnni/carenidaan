/**
 * Page templates and shared UI sections for Carenidaan.ai (CareOS).
 * Every route returns { title, description, body, moment, ogType, jsonLd }.
 */
import { esc, plain, fmt, icon, heroArt, leafSprig } from './lib.js';
import { PATHS } from './layout.js';

/* Module metadata: icon key + honest status token ('inDev' | 'planned') */
const MODULE_DEFS = [
  { key: 'doctor', icon: 'doctor', status: 'inDev' },
  { key: 'sos', icon: 'sos', status: 'inDev' },
  { key: 'ambulance', icon: 'ambulance', status: 'planned' },
  { key: 'hospital', icon: 'hospital', status: 'inDev' },
  { key: 'diagnostics', icon: 'flask', status: 'planned' },
  { key: 'medicine', icon: 'pill', status: 'planned' },
  { key: 'nursing', icon: 'nurse', status: 'planned' },
  { key: 'payments', icon: 'wallet', status: 'inDev' },
  { key: 'followup', icon: 'bell', status: 'inDev' },
  { key: 'language', icon: 'language', status: 'inDev' },
];

const AUDIENCE_DEFS = [
  { key: 'families', icon: 'heart' },
  { key: 'doctors', icon: 'doctor' },
  { key: 'hospitals', icon: 'hospital' },
  { key: 'ambulance', icon: 'ambulance' },
  { key: 'employers', icon: 'building' },
  { key: 'hotels', icon: 'bed' },
];

/* --------------------------------------------------------- Shared sections */

function breadcrumbs(ctx, items) {
  const { t, url } = ctx;
  const all = [{ label: t('common.breadcrumbHome'), href: url('/') }, ...items];
  return `<nav class="breadcrumbs" aria-label="Breadcrumb">${all
    .map((item, i) => (i < all.length - 1 ? `<a href="${item.href}">${esc(item.label)}</a>` : `<span aria-current="page">${esc(item.label)}</span>`))
    .join(' / ')}</nav>`;
}

function pageHero(ctx, { eyebrow, title, lead, badges = [], crumbs = null, actions = '' }) {
  const badgeHtml = badges.length
    ? `<div class="hero-badges">${badges.map((b) => `<span class="badge ${b.cls || ''}">${esc(b.text)}</span>`).join('')}</div>`
    : '';
  return `<section class="page-hero">
  <div class="container">
    ${crumbs ? breadcrumbs(ctx, crumbs) : ''}
    ${badgeHtml}
    <span class="eyebrow">${esc(eyebrow)}</span>
    <h1>${esc(title)}</h1>
    <p class="lead">${lead}</p>
    ${actions ? `<div class="btn-row mt-5">${actions}</div>` : ''}
  </div>
  <div class="page-hero-art" aria-hidden="true">${leafSprig()}</div>
</section>`;
}

function ctaBand(ctx) {
  const { t, url } = ctx;
  return `<section class="section">
  <div class="container">
    <div class="cta-band">
      <div>
        <h2>${t('common.ctaBand.title')}</h2>
        <p>${t('common.ctaBand.body')}</p>
      </div>
      <div class="btn-row">
        <a class="btn btn-light" href="${url(PATHS.early)}">${t('common.cta.early')}</a>
        <a class="btn btn-secondary" href="${url(PATHS.book)}">${t('common.cta.book')}</a>
      </div>
    </div>
  </div>
</section>`;
}

function moduleCard(ctx, mod) {
  const { t } = ctx;
  const m = t(`modules.${mod.key}`);
  const statusText = t(`common.status.${mod.status}`);
  const badgeCls = mod.status === 'inDev' ? 'badge--soon' : 'badge--outline';
  return `<article class="card module-card">
  <div class="card-top">
    <div class="card-icon">${icon[mod.icon]}</div>
    <span class="badge ${badgeCls}">${esc(statusText)}</span>
  </div>
  <h3>${esc(m.title)}</h3>
  <p>${esc(m.body)}</p>
</article>`;
}

function audienceGrid(ctx, title) {
  const { t } = ctx;
  const cards = AUDIENCE_DEFS.map((a) => {
    const item = t(`audiences.${a.key}`);
    return `<article class="card">
  <div class="card-icon">${icon[a.icon]}</div>
  <h3>${esc(item.title)}</h3>
  <p>${esc(item.body)}</p>
</article>`;
  }).join('');
  return `<section class="section">
  <div class="container">
    <div class="section-head">
      <h2>${esc(title)}</h2>
    </div>
    <div class="grid grid--3">${cards}</div>
  </div>
</section>`;
}

function phoneScreen(step, idx, t) {
  const s = step.screen;
  const hidden = idx === 0 ? '' : ' hidden';
  if (idx === 0) {
    return `<div class="screen" data-how-screen="0"${hidden}>
  <div class="s-top"><span>CareOS</span><span class="s-pill">${esc(s.top)}</span></div>
  <p class="s-muted mb-0">${esc(s.sub)}</p>
  <div class="s-sos" aria-hidden="true">SOS</div>
  <span class="s-btn">${esc(s.btn)}</span>
  <div class="s-card">
    <p class="mb-0"><strong>${esc(s.line)}</strong></p>
    <div class="s-q">
      <span class="sel">${esc(s.share)}</span>
      <span>${esc(s.skip)}</span>
    </div>
  </div>
</div>`;
  }
  if (idx === 1) {
    return `<div class="screen" data-how-screen="1"${hidden}>
  <div class="s-top"><span>CareOS</span><span class="s-pill">${esc(s.top)}</span></div>
  <div class="s-card">
    <p class="mb-0"><strong>${esc(s.q1)}</strong></p>
    <div class="s-q"><span>${esc(s.yes)}</span><span class="sel">${esc(s.no)}</span></div>
  </div>
  <div class="s-card">
    <p class="mb-0"><strong>${esc(s.q2)}</strong></p>
    <div class="s-q"><span class="sel">${esc(s.yes)}</span><span>${esc(s.no)}</span></div>
  </div>
  <div class="s-flag">${esc(s.flag)}</div>
  <p class="s-muted mb-0">${esc(s.disclaimer)}</p>
</div>`;
  }
  if (idx === 2) {
    return `<div class="screen" data-how-screen="2"${hidden}>
  <div class="s-top"><span>CareOS</span><span class="s-pill">${esc(s.top)}</span></div>
  <div class="s-map" role="img" aria-label="${esc(s.mapLabel)}">
    <svg viewBox="0 0 200 120" fill="none" aria-hidden="true">
      <path d="M0 30h200M0 78h200M55 0v120M145 0v120" stroke="#CFD9C9" stroke-width="4"/>
      <path d="M36 92C68 80 86 58 118 46s36-16 52-18" stroke="#0F766E" stroke-width="3.5" stroke-dasharray="6 4" stroke-linecap="round"/>
      <circle cx="36" cy="92" r="6" fill="#D9543A"/>
      <circle cx="170" cy="28" r="6" fill="#1F3D33"/>
    </svg>
  </div>
  <div class="s-card">
    <div class="s-row"><strong>${esc(s.operator)}</strong><span class="s-pill">${esc(s.status)}</span></div>
    <p class="s-muted mb-0 mt-4">${esc(s.eta)}</p>
  </div>
</div>`;
  }
  return `<div class="screen" data-how-screen="3"${hidden}>
  <div class="s-top"><span>CareOS</span><span class="s-pill">${esc(s.top)}</span></div>
  <div class="s-card">
    <strong>${esc(s.h1)}</strong>
    <p class="s-muted mb-0">${esc(s.h1meta)}</p>
  </div>
  <div class="s-card">
    <strong>${esc(s.h2)}</strong>
    <p class="s-muted mb-0">${esc(s.h2meta)}</p>
  </div>
  <div class="s-card">
    <p class="mb-0">${esc(s.consent)}</p>
  </div>
  <span class="s-btn">${esc(s.share)}</span>
</div>`;
}

function howCareOSWorks(ctx, { tint = true } = {}) {
  const { t } = ctx;
  const how = t('how');
  const total = how.steps.length;

  const tabs = how.steps
    .map((s, i) => `<li role="presentation">
  <button type="button" class="how-tab" role="tab" id="how-tab-${i}" aria-controls="how-panel-${i}" aria-selected="${i === 0 ? 'true' : 'false'}" data-how-tab="${i}" tabindex="${i === 0 ? '0' : '-1'}">
    <span class="n">${esc(how.stepWord)} ${i + 1}</span>
    <span class="l">${esc(s.label)}</span>
  </button>
</li>`)
    .join('');

  const progress = how.steps
    .map((_, i) => `<span class="${i === 0 ? 'on' : ''}" data-how-prog="${i}"></span>`)
    .join('');

  const panels = how.steps
    .map((s, i) => `<div class="how-panel" id="how-panel-${i}" role="tabpanel" aria-labelledby="how-tab-${i}" data-how-panel="${i}"${i === 0 ? '' : ' hidden'}>
  <h3>${esc(s.title)}</h3>
  <p>${esc(s.body)}</p>
  <div class="callout mt-4"><p>${esc(s.note)}</p></div>
</div>`)
    .join('');

  const screens = how.steps.map((s, i) => phoneScreen(s, i, t)).join('');

  return `<section class="section${tint ? ' section--tint' : ''}" id="how-careos-works">
  <div class="container">
    <div class="section-head">
      <span class="eyebrow">${esc(how.eyebrow)}</span>
      <h2>${esc(how.title)}</h2>
      <p class="lead">${esc(how.intro)}</p>
    </div>
    <div class="how" data-how data-total="${total}">
      <div>
        <ul class="how-tabs" role="tablist" aria-label="${esc(how.tablistLabel)}">${tabs}</ul>
        <div class="how-progress" aria-hidden="true">${progress}</div>
        ${panels}
        <div class="how-controls">
          <button type="button" class="btn btn-secondary btn-small" data-how-prev disabled>${icon.arrowL}<span>${esc(how.prev)}</span></button>
          <button type="button" class="btn btn-primary btn-small" data-how-next><span>${esc(how.next)}</span>${icon.arrowR}</button>
          <span class="count" data-how-count aria-live="polite">${esc(fmt(how.count, { n: 1, total }))}</span>
        </div>
      </div>
      <div class="phone-wrap">
        <span class="badge badge--illustration">${esc(t('common.status.illustration'))}</span>
        <div class="phone" role="region" aria-label="${esc(how.phoneLabel)}">
          ${screens}
        </div>
      </div>
    </div>
  </div>
</section>`;
}

/* --------------------------------------------------------- Form helpers */

function fieldShell({ id, name, label, hint, required, optionalLabel, controlHtml }) {
  const hintId = hint ? `${id}-hint` : '';
  const errId = `${id}-error`;
  const describedBy = [hintId, errId].filter(Boolean).join(' ');
  const opt = !required && optionalLabel ? ` <span class="opt">${esc(optionalLabel)}</span>` : '';
  return `<div class="field">
  <label for="${id}">${esc(label)}${opt}</label>
  ${hint ? `<p class="hint" id="${hintId}">${esc(hint)}</p>` : ''}
  ${controlHtml(describedBy)}
  <p class="field-error" id="${errId}" aria-live="polite"></p>
</div>`;
}

function inputField(ctx, { id, name, type = 'text', label, hint = '', required = false, autocomplete = '', placeholder = '', minLength = 0, validate = '' }) {
  const optLabel = ctx.t('common.forms.optional');
  return fieldShell({
    id, name, label, hint, required, optionalLabel: optLabel,
    controlHtml: (desc) => `<input id="${id}" name="${name}" type="${type}"${required ? ' required' : ''}${autocomplete ? ` autocomplete="${autocomplete}"` : ''}${placeholder ? ` placeholder="${esc(placeholder)}"` : ''}${minLength ? ` minlength="${minLength}"` : ''}${validate ? ` data-validate="${validate}"` : ''} aria-describedby="${desc}">`,
  });
}

function selectField(ctx, { id, name, label, options, required = false, selected = '' }) {
  const optLabel = ctx.t('common.forms.optional');
  const opts = Object.entries(options)
    .map(([v, text]) => `<option value="${esc(v)}"${v === selected ? ' selected' : ''}>${esc(text)}</option>`)
    .join('');
  return fieldShell({
    id, name, label, hint: '', required, optionalLabel: optLabel,
    controlHtml: (desc) => `<select id="${id}" name="${name}"${required ? ' required' : ''} aria-describedby="${desc}">${opts}</select>`,
  });
}

function textareaField(ctx, { id, name, label, hint = '', required = false, minLength = 0 }) {
  const optLabel = ctx.t('common.forms.optional');
  return fieldShell({
    id, name, label, hint, required, optionalLabel: optLabel,
    controlHtml: (desc) => `<textarea id="${id}" name="${name}"${required ? ' required' : ''}${minLength ? ` minlength="${minLength}"` : ''} aria-describedby="${desc}"></textarea>`,
  });
}

function fileField(ctx, { id, name, label, hint, accept, required = false }) {
  const optLabel = ctx.t('common.forms.optional');
  return fieldShell({
    id, name, label, hint, required, optionalLabel: optLabel,
    controlHtml: (desc) => `<input id="${id}" name="${name}" type="file" accept="${esc(accept)}"${required ? ' required' : ''} aria-describedby="${desc}">`,
  });
}

function radioGrid(ctx, { id, name, label, options, selected }) {
  const errId = `${id}-error`;
  const items = Object.entries(options)
    .map(([v, text]) => `<label class="choice"><input type="radio" name="${name}" value="${esc(v)}"${v === selected ? ' checked' : ''} required><span>${esc(text)}</span></label>`)
    .join('');
  return `<fieldset class="field" aria-describedby="${errId}">
  <legend>${esc(label)}</legend>
  <div class="choice-grid">${items}</div>
  <p class="field-error" id="${errId}" aria-live="polite"></p>
</fieldset>`;
}

function checkboxField({ id, name, htmlLabel, required = false }) {
  const errId = `${id}-error`;
  return `<div class="field">
  <label class="check" for="${id}">
    <input id="${id}" name="${name}" type="checkbox" value="yes"${required ? ' required' : ''} aria-describedby="${errId}">
    <span>${htmlLabel}</span>
  </label>
  <p class="field-error" id="${errId}" aria-live="polite"></p>
</div>`;
}

function formChrome(ctx) {
  return `<div class="hp" aria-hidden="true"><label>Company website <input type="text" name="company_website" tabindex="-1" autocomplete="off"></label></div>
<div class="error-summary" tabindex="-1" hidden>
  <h2>${ctx.t('common.forms.errorTitle')}</h2>
  <ul></ul>
</div>
<div class="form-live" role="status" aria-live="polite"></div>`;
}

/* --------------------------------------------------------- Individual pages */

function articleCard(ctx, slug, a) {
  const { t, url } = ctx;
  const ap = t('pages.articles');
  const b = t('pages.blog');
  const catLabel = ap.categories[a.category] || a.category;
  const pillCls = a.category === 'news' ? 'cat-pill cat-pill--news' : 'cat-pill';
  return `<article class="card post-card" data-article-cat="${esc(a.category)}">
  <div class="article-meta">
    <span class="${pillCls}">${esc(catLabel)}</span>
    <time datetime="${esc(a.date)}">${esc(a.date)}</time>
    <span>· ${esc(fmt(b.minutes, { n: a.minutes }))}</span>
  </div>
  <h3 class="mt-4"><a href="${url(`/articles/${slug}/`)}">${esc(a.title)}</a></h3>
  <p>${esc(a.excerpt)}</p>
  <p class="fine mb-0">${esc(fmt(ap.sourceLabel, { source: a.source }))}</p>
  <p class="mt-4 mb-0"><a href="${url(`/articles/${slug}/`)}"><strong>${esc(t('common.cta.readMore'))} →</strong></a></p>
</article>`;
}

function homePage(ctx) {
  const { t, url } = ctx;
  const h = t('pages.home');
  const modCards = MODULE_DEFS.map((m) => moduleCard(ctx, m)).join('');

  const body = `<section class="hero">
  <div class="container split">
    <div>
      <div class="hero-badges">
        <span class="badge badge--soon">${esc(t('common.status.pilot'))}</span>
        <span class="badge badge--outline">${esc(t('common.status.notLive'))}</span>
      </div>
      <span class="eyebrow">${esc(h.hero.eyebrow)}</span>
      <h1>${esc(h.hero.title)}</h1>
      <p class="lead">${esc(h.hero.lead)}</p>
      <div class="btn-row">
        <a class="btn btn-primary" href="${url(PATHS.early)}">${t('common.cta.early')}</a>
        <a class="btn btn-secondary" href="${url(PATHS.product)}">${t('common.cta.learn')}</a>
      </div>
      <p class="hero-note">${icon.shield}<span>${esc(h.hero.note)}</span></p>
    </div>
    <div class="hero-art">
      ${heroArt(h.hero.artLabel, t('meta.siteTagline'))}
    </div>
  </div>
</section>

<section class="section section--tint">
  <div class="container split split--top">
    <div>
      <span class="eyebrow">${esc(h.problem.eyebrow)}</span>
      <h2>${esc(h.problem.title)}</h2>
      <p class="lead">${esc(h.problem.body)}</p>
    </div>
    <div class="card">
      <ul class="checks mb-0">${h.problem.points.map((p) => `<li>${esc(p)}</li>`).join('')}</ul>
    </div>
  </div>
</section>

${howCareOSWorks(ctx, { tint: false })}

<section class="section section--tint">
  <div class="container">
    <div class="section-head">
      <h2>${esc(h.modulesTitle)}</h2>
      <p class="lead">${esc(h.modulesIntro)}</p>
    </div>
    <div class="grid grid--3">${modCards}</div>
  </div>
</section>

<section class="section">
  <div class="container split">
    <div>
      <span class="eyebrow">${esc(h.safety.eyebrow)}</span>
      <h2>${esc(h.safety.title)}</h2>
      <p class="lead">${esc(h.safety.body)}</p>
      <div class="btn-row mt-5">
        <a class="btn btn-secondary" href="${url(PATHS.safety)}">${t('common.cta.safety')}</a>
      </div>
    </div>
    <div class="stack">
      <div class="callout callout--alert">
        <h3>${esc(t('pages.safety.redFlags.title'))}</h3>
        <p>${esc(t('pages.safety.redFlags.note'))}</p>
        <p class="mt-4"><a class="btn btn-primary btn-small" href="tel:112">${icon.phone}<span>${esc(t('common.emergency.cta'))}</span></a></p>
      </div>
      <div class="card">
        <span class="eyebrow">${esc(h.status.eyebrow)}</span>
        <h3>${esc(h.status.title)}</h3>
        <p>${esc(h.status.body)}</p>
      </div>
    </div>
  </div>
</section>

${audienceGrid(ctx, h.audienceTitle)}

<section class="section section--tint" id="medical-news-articles">
  <div class="container">
    <div class="careers-bar">
      <div class="section-head">
        <span class="eyebrow">${esc(h.articles.eyebrow)}</span>
        <h2>${esc(h.articles.title)}</h2>
        <p class="lead">${esc(h.articles.lead)}</p>
      </div>
      <a class="btn btn-secondary btn-small" href="${url(PATHS.articles)}">${esc(h.articles.viewAll)} ${icon.arrowR}</a>
    </div>
    <div class="grid grid--3">
      ${['recognising-stroke-warning-signs-fast', 'heatwave-hydration-and-urgent-signs', 'home-emergency-card-for-elders']
      .map((slug) => articleCard(ctx, slug, t(`articles.${slug}`)))
      .join('')}
    </div>
  </div>
</section>

${ctaBand(ctx)}

<div class="promo-backdrop" id="care-promo-modal" role="dialog" aria-modal="true" aria-labelledby="promo-title" hidden>
  <div class="promo-card">
    <button type="button" class="promo-close" data-promo-close aria-label="${esc(t('common.promo.close'))}">${icon.close}</button>
    <div class="promo-media">
      <img src="/assets/img/hero-family.jpg" width="1020" height="726" alt="${esc(h.hero.artLabel)}" loading="lazy" decoding="async">
    </div>
    <div class="promo-body">
      <div><span class="badge badge--soon">${esc(t('common.promo.badge'))}</span></div>
      <h2 id="promo-title">${esc(t('common.promo.title'))}</h2>
      <p class="muted">${esc(t('common.promo.body'))}</p>
      <div class="btn-row mt-4">
        <a class="btn btn-primary btn-small" href="${url(PATHS.early)}" data-promo-cta>${esc(t('common.promo.cta'))} ${icon.arrowR}</a>
        <button type="button" class="btn btn-secondary btn-small" data-promo-close>${esc(t('common.promo.later'))}</button>
      </div>
      <p class="fine">${esc(t('common.promo.note'))}</p>
    </div>
  </div>
</div>`;

  return { title: h.title, description: h.description, body, moment: 'pulse', jsonLd: [] };
}

function aboutPage(ctx) {
  const { t } = ctx;
  const a = t('pages.about');
  const values = a.values.items
    .map((v) => `<article class="card"><h3>${esc(v.title)}</h3><p>${esc(v.body)}</p></article>`)
    .join('');

  const body = `${pageHero(ctx, { eyebrow: a.hero.eyebrow, title: a.hero.title, lead: a.hero.lead, badges: [{ text: t('common.status.pilot'), cls: 'badge--soon' }] })}

<section class="section section--tint">
  <div class="container prose">
    <h2>${esc(a.story.title)}</h2>
    ${a.story.body.map((p) => `<p>${esc(p)}</p>`).join('')}
  </div>
</section>

<section class="section">
  <div class="container">
    <div class="section-head"><h2>${esc(a.values.title)}</h2></div>
    <div class="grid grid--2">${values}</div>
  </div>
</section>

<section class="section section--tint">
  <div class="container">
    <div class="section-head">
      <h2>${esc(a.team.title)}</h2>
      <p class="lead">${esc(a.team.body)}</p>
    </div>
    <div class="grid grid--3">
      <div class="placeholder-tile">${esc(a.team.placeholder)}</div>
      <div class="placeholder-tile">${esc(a.team.placeholder)}</div>
      <div class="placeholder-tile">${esc(a.team.placeholder)}</div>
    </div>
    <div class="callout mt-6">
      <h3>${esc(a.advisors.title)}</h3>
      <p>${esc(a.advisors.body)}</p>
    </div>
  </div>
</section>

${ctaBand(ctx)}`;

  return { title: a.title, description: a.description, body, moment: 'leaf', jsonLd: [] };
}

function productPage(ctx) {
  const { t, url } = ctx;
  const p = t('pages.product');
  const modCards = MODULE_DEFS.map((m) => moduleCard(ctx, m)).join('');

  const body = `${pageHero(ctx, {
    eyebrow: p.hero.eyebrow, title: p.hero.title, lead: p.hero.lead,
    badges: [{ text: t('common.status.pilot'), cls: 'badge--soon' }],
    actions: `<a class="btn btn-primary" href="${url(PATHS.early)}">${t('common.cta.early')}</a><a class="btn btn-secondary" href="${url(PATHS.safety)}">${t('common.cta.safety')}</a>`,
  })}

<section class="section section--tint">
  <div class="container">
    <div class="section-head"><h2>${esc(p.modulesTitle)}</h2></div>
    <div class="grid grid--2">${modCards}</div>
  </div>
</section>

${howCareOSWorks(ctx, { tint: false })}

<section class="section section--tint">
  <div class="container">
    <div class="section-head"><h2>${esc(p.aiTitle)}</h2></div>
    <div class="grid grid--2">
      <article class="card">
        <h3>${esc(p.aiDoes.title)}</h3>
        <ul class="checks mb-0">${p.aiDoes.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      </article>
      <article class="card">
        <h3>${esc(p.aiDoesNot.title)}</h3>
        <ul class="checks crosses mb-0">${p.aiDoesNot.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      </article>
    </div>
  </div>
</section>

${audienceGrid(ctx, p.audienceTitle)}
${ctaBand(ctx)}`;

  return { title: p.title, description: p.description, body, moment: 'leaf', jsonLd: [] };
}

function safetyPage(ctx) {
  const { t, config } = ctx;
  const s = t('pages.safety');
  const icons = ['shield', 'sos', 'lock', 'log', 'check', 'info'];
  const cards = s.promises
    .map((item, i) => `<article class="card">
  <div class="card-icon">${icon[icons[i] || 'shield']}</div>
  <h3>${esc(item.title)}</h3>
  <p>${esc(item.body)}</p>
</article>`)
    .join('');

  const body = `${pageHero(ctx, { eyebrow: s.hero.eyebrow, title: s.hero.title, lead: s.hero.lead })}

<section class="section section--tint">
  <div class="container">
    <div class="grid grid--2">${cards}</div>
  </div>
</section>

<section class="section">
  <div class="container split split--top">
    <div class="callout">
      <span class="badge badge--outline mb-0">${esc(s.relay.badge)}</span>
      <h2 class="mt-4">${esc(s.relay.title)}</h2>
      ${s.relay.body.map((p) => `<p>${esc(p)}</p>`).join('')}
    </div>
    <div class="callout callout--alert">
      <h2>${esc(s.redFlags.title)}</h2>
      <ul>${s.redFlags.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      <p>${esc(s.redFlags.note)}</p>
      <p class="mt-4"><a class="btn btn-primary btn-small" href="tel:112">${icon.phone}<span>${esc(t('common.emergency.cta'))}</span></a></p>
    </div>
  </div>
</section>

<section class="section section--tint">
  <div class="container narrow">
    <div class="card">
      <h2>${esc(s.report.title)}</h2>
      <p>${fmt(esc(s.report.body), { email: `<a href="mailto:${esc(config.emails.safety)}">${esc(config.emails.safety)}</a>` })}</p>
    </div>
  </div>
</section>`;

  return { title: s.title, description: s.description, body, moment: 'leaf', jsonLd: [] };
}

function partnersPage(ctx) {
  const { t, url } = ctx;
  const pt = t('pages.partners');
  const groupIcons = { doctors: 'doctor', hospitals: 'hospital', ambulance: 'ambulance', others: 'users' };
  const groups = pt.groups
    .map((g) => `<article class="card">
  <div class="card-icon">${icon[groupIcons[g.key] || 'building']}</div>
  <h3>${esc(g.title)}</h3>
  <ul class="checks mb-0">${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
</article>`)
    .join('');

  const verifySteps = pt.verify.steps
    .map((st) => `<li><h3>${esc(st.title)}</h3><p class="mb-0">${esc(st.body)}</p></li>`)
    .join('');

  const f = pt.form;
  const cf = t('common.forms');
  const privacyLink = url(PATHS.privacy);

  const body = `${pageHero(ctx, {
    eyebrow: pt.hero.eyebrow, title: pt.hero.title, lead: pt.hero.lead,
    badges: [{ text: t('common.status.pilot'), cls: 'badge--soon' }],
    actions: `<a class="btn btn-primary" href="#partner-form">${t('common.cta.partner')}</a><a class="btn btn-secondary" href="${url(PATHS.book)}">${t('common.cta.book')}</a>`,
  })}

<section class="section section--tint">
  <div class="container">
    <div class="grid grid--2">${groups}</div>
  </div>
</section>

<section class="section">
  <div class="container split split--top">
    <div>
      <h2>${esc(pt.verify.title)}</h2>
      <ol class="steps mt-5">${verifySteps}</ol>
      <div class="mt-7">
        <h3>${esc(pt.pilotTitle)}</h3>
        <p class="muted">${esc(pt.pilotBody)}</p>
        <div class="grid grid--2 mt-4">
          <div class="placeholder-tile">[HOSPITAL PARTNER NAME]</div>
          <div class="placeholder-tile">[AMBULANCE PARTNER NAME]</div>
        </div>
      </div>
    </div>
    <div class="form-card" id="partner-form">
      <h2>${esc(f.title)}</h2>
      <p class="muted">${esc(f.intro)}</p>
      <form class="form mt-4" data-form="partner" novalidate data-success-title="${esc(f.successTitle)}" data-success-body="${esc(f.successBody)}">
        ${inputField(ctx, { id: 'p-org', name: 'org', label: f.org, required: true, autocomplete: 'organization' })}
        ${selectField(ctx, { id: 'p-type', name: 'partner_type', label: f.type, options: f.types, required: true })}
        <div class="form-row form-row--2">
          ${inputField(ctx, { id: 'p-name', name: 'name', label: cf.name, required: true, autocomplete: 'name' })}
          ${inputField(ctx, { id: 'p-role', name: 'role', label: f.role, required: true })}
        </div>
        <div class="form-row form-row--2">
          ${inputField(ctx, { id: 'p-email', name: 'email', type: 'email', label: cf.email, required: true, autocomplete: 'email' })}
          ${inputField(ctx, { id: 'p-phone', name: 'phone', type: 'tel', label: cf.phone, hint: cf.phoneHint, autocomplete: 'tel', validate: 'phone' })}
        </div>
        ${inputField(ctx, { id: 'p-city', name: 'city', label: cf.city, required: true, autocomplete: 'address-level2' })}
        ${textareaField(ctx, { id: 'p-msg', name: 'message', label: f.message, required: true, minLength: 10 })}
        ${checkboxField({ id: 'p-consent', name: 'consent', htmlLabel: fmt(cf.consentData, { privacy: privacyLink }), required: true })}
        ${formChrome(ctx)}
        <div><button class="btn btn-primary" type="submit">${esc(f.submit)}</button></div>
      </form>
    </div>
  </div>
</section>`;

  return { title: pt.title, description: pt.description, body, moment: 'leaf', jsonLd: [] };
}

function careersPage(ctx) {
  const { t, url, config } = ctx;
  const c = t('pages.careers');
  const ar = c.addRole;
  const rl = t('pages.role');
  const cf = t('common.forms');
  const roles = t('roles');
  const roleEntries = Object.entries(roles);
  const howIcons = ['shield', 'heart', 'users', 'clock'];

  const howCards = c.how.items
    .map((item, i) => `<article class="card">
  <div class="card-icon">${icon[howIcons[i] || 'shield']}</div>
  <h3>${esc(item.title)}</h3>
  <p>${esc(item.body)}</p>
</article>`)
    .join('');

  const filterChips = [
    `<button type="button" class="chip" data-team-filter="all" aria-pressed="true">${esc(c.all)}</button>`,
    ...Object.entries(c.teams).map(([k, label]) => `<button type="button" class="chip" data-team-filter="${esc(k)}" aria-pressed="false">${esc(label)}</button>`),
  ].join('');

  const roleItems = roleEntries
    .map(([slug, r]) => `<li data-role-team="${esc(r.team)}">
  <a class="card card--link role-card" href="${url(`/careers/${slug}/`)}">
    <div>
      <div class="role-head">
        <h3>${esc(r.title)}</h3>
        <span class="role-team-pill">${esc(c.teams[r.team] || r.team)}</span>
      </div>
      <p class="mt-4">${esc(r.summary)}</p>
      <ul class="role-meta mt-4">
        <li>${icon.pin}<span>${esc(r.location)}</span></li>
        <li>${icon.clock}<span>${esc(r.type)}</span></li>
      </ul>
    </div>
    <span class="more">${esc(t('common.cta.viewRole'))} ${icon.arrowR}</span>
  </a>
</li>`)
    .join('');

  const initialCount = roleEntries.length === 1 ? c.countOne : fmt(c.count, { n: roleEntries.length });

  const body = `${pageHero(ctx, { eyebrow: c.hero.eyebrow, title: c.hero.title, lead: c.hero.lead, badges: [{ text: c.remoteBadge, cls: 'badge--soon' }] })}

<section class="section section--tint">
  <div class="container">
    <div class="section-head"><h2>${esc(c.how.title)}</h2></div>
    <div class="grid grid--2">${howCards}</div>
  </div>
</section>

<section class="section" id="open-roles">
  <div class="container">
    <div class="careers-bar">
      <div class="section-head">
        <h2>${esc(c.openTitle)}</h2>
        <p class="muted mb-0" id="roles-count" aria-live="polite">${esc(initialCount)}</p>
      </div>
      <a class="btn btn-secondary btn-small" href="#add-role-panel" data-open-add-role hidden>${esc(ar.toggle)}</a>
    </div>

    <details class="add-role-box" id="add-role-panel" hidden>
      <summary>
        <span>${esc(ar.toggle)}</span>
        <span class="badge badge--outline">${esc(ar.customBadge)}</span>
      </summary>
      <div class="add-role-body">
        <p class="muted mt-4">${esc(ar.intro)}</p>
        <form class="form mt-4" id="add-role-form" novalidate
          data-team-labels="${esc(JSON.stringify(c.teams))}"
          data-view-label="${esc(t('common.cta.viewRole'))}"
          data-apply-label="${esc(t('common.cta.apply'))}"
          data-copy-label="${esc(ar.copyJson)}"
          data-copied-label="${esc(ar.copied)}"
          data-remove-label="${esc(ar.remove)}"
          data-badge-label="${esc(ar.customBadge)}"
          data-do-heading="${esc(rl.do)}"
          data-need-heading="${esc(rl.need)}"
          data-success-title="${esc(rl.form.successTitle)}"
          data-success-body="${esc(rl.form.successBody)}"
          data-submit-label="${esc(rl.form.submit)}"
          data-name-label="${esc(cf.name)}"
          data-email-label="${esc(cf.email)}"
          data-note-label="${esc(rl.form.note)}">
          <div class="form-row form-row--2">
            ${inputField(ctx, { id: 'nr-title', name: 'title', label: ar.title, required: true })}
            ${selectField(ctx, { id: 'nr-team', name: 'team', label: ar.team, options: c.teams, required: true })}
          </div>
          <div class="form-row form-row--2">
            ${inputField(ctx, { id: 'nr-location', name: 'location', label: ar.location, required: true, placeholder: 'Bengaluru / Remote (India)' })}
            ${selectField(ctx, { id: 'nr-type', name: 'type', label: ar.type, options: ar.types, required: true })}
          </div>
          ${inputField(ctx, { id: 'nr-summary', name: 'summary', label: ar.summary, required: true })}
          <div class="form-row form-row--2">
            ${textareaField(ctx, { id: 'nr-do', name: 'doList', label: ar.doList, required: false })}
            ${textareaField(ctx, { id: 'nr-need', name: 'needList', label: ar.needList, required: false })}
          </div>
          <div><button class="btn btn-primary" type="submit">${esc(ar.submit)}</button></div>
        </form>
      </div>
    </details>

    <div class="filters" role="group" aria-label="${esc(c.filterLabel)}">${filterChips}</div>
    <ul class="role-list" id="role-list">${roleItems}</ul>
    <div id="custom-role-detail" class="custom-role-detail" hidden></div>
    <div class="card mt-4" id="roles-empty" hidden><p class="mb-0">${esc(c.none)}</p></div>
      <div class="callout mt-7">
      <h3>${esc(c.general.title)}</h3>
      <p>${fmt(esc(c.general.body), { email: `<a href="mailto:${esc(config.emails.careers)}">${esc(config.emails.careers)}</a>` })}</p>
      <p class="fine mb-0">${fmt(esc(rl.form.dataNote), { careers: `<a href="mailto:${esc(config.emails.careers)}">${esc(config.emails.careers)}</a>` })}</p>
    </div>

    <div class="admin-bar">
      <span class="fine">${esc(ar.adminPrompt)}</span>
      <div class="btn-row">
        <button type="button" class="btn btn-secondary btn-small" data-admin-toggle aria-expanded="false" aria-controls="admin-gate">${icon.lock}<span>${esc(ar.adminBtn)}</span></button>
        <button type="button" class="btn btn-secondary btn-small" data-admin-lock hidden>${esc(ar.adminLock)}</button>
      </div>
    </div>
    <form class="admin-gate form" id="admin-gate" hidden novalidate data-error-msg="${esc(ar.adminError)}">
      <div class="field">
        <label for="admin-email">${esc(ar.adminEmailLabel)}</label>
        <input id="admin-email" name="email" type="email" autocomplete="username" placeholder="name@company.com" required aria-describedby="admin-email-error">
        <p class="field-error" id="admin-email-error" aria-live="polite"></p>
      </div>
      <div class="field">
        <label for="admin-pass">${esc(ar.adminPassPlaceholder)}</label>
        <div class="btn-row">
          <input id="admin-pass" name="passcode" type="password" autocomplete="current-password" placeholder="${esc(ar.adminPassPlaceholder)}" required aria-describedby="admin-pass-error" style="flex:1 1 12rem;">
          <button type="submit" class="btn btn-primary btn-small">${esc(ar.adminUnlock)}</button>
        </div>
        <p class="field-error" id="admin-pass-error" aria-live="polite"></p>
      </div>
    </form>
  </div>
</section>`;

  return { title: c.title, description: c.description, body, moment: 'leaf', jsonLd: [] };
}

function rolePage(ctx, slug) {
  const { t, url, config } = ctx;
  const r = t(`roles.${slug}`);
  const rl = t('pages.role');
  const c = t('pages.careers');
  const cf = t('common.forms');
  const f = rl.form;
  const teamLabel = c.teams[r.team] || r.team;
  const privacyLink = url(PATHS.privacy);

  const jobLd = {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: r.title,
    description: `${r.summary} ${r.about}`,
    employmentType: 'FULL_TIME',
    hiringOrganization: { '@type': 'Organization', name: config.siteName, sameAs: config.siteUrl },
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: r.location, addressCountry: 'IN' } },
  };

  const body = `${pageHero(ctx, {
    eyebrow: teamLabel, title: r.title, lead: r.summary,
    crumbs: [{ label: t('common.nav.careers'), href: url(PATHS.careers) }, { label: r.title, href: '#' }],
  })}

<section class="section section--tint">
  <div class="container split split--top">
    <div class="prose">
      <h2>${esc(rl.about)}</h2>
      <p>${esc(r.about)}</p>
      <h2>${esc(rl.do)}</h2>
      <ul>${r.do.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      <h2>${esc(rl.need)}</h2>
      <ul>${r.need.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      <h2>${esc(rl.nice)}</h2>
      <ul>${r.nice.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      <h2>${esc(rl.process.title)}</h2>
      <ol class="steps">${rl.process.steps.map((s) => `<li><p class="mb-0">${esc(s)}</p></li>`).join('')}</ol>
      <p class="mt-6"><a href="${url(PATHS.careers)}#open-roles">← ${esc(rl.backToRoles)}</a></p>
    </div>
    <div class="stack">
      <div class="card">
        <dl class="facts">
          <div><dt>${esc(rl.team)}</dt><dd>${esc(teamLabel)}</dd></div>
          <div><dt>${esc(rl.location)}</dt><dd>${esc(r.location)}</dd></div>
          <div><dt>${esc(rl.type)}</dt><dd>${esc(r.type)}</dd></div>
        </dl>
      </div>
      <div class="form-card" id="apply">
        <h2>${esc(f.title)}</h2>
        <p class="muted">${esc(f.intro)}</p>
        <p class="fine">${fmt(esc(f.dataNote), { careers: `<a href="mailto:${esc(config.emails.careers)}">${esc(config.emails.careers)}</a>` })}</p>
        <form class="form mt-4" data-form="application" novalidate data-success-title="${esc(f.successTitle)}" data-success-body="${esc(f.successBody)}">
          <input type="hidden" name="role_slug" value="${esc(slug)}">
          <input type="hidden" name="role" value="${esc(r.title)}">
          ${inputField(ctx, { id: 'a-name', name: 'name', label: cf.name, required: true, autocomplete: 'name' })}
          ${inputField(ctx, { id: 'a-email', name: 'email', type: 'email', label: cf.email, required: true, autocomplete: 'email' })}
          ${inputField(ctx, { id: 'a-phone', name: 'phone', type: 'tel', label: cf.phone, hint: cf.phoneHint, autocomplete: 'tel', validate: 'phone' })}
          ${inputField(ctx, { id: 'a-city', name: 'city', label: cf.city, autocomplete: 'address-level2' })}
          ${inputField(ctx, { id: 'a-link', name: 'link', type: 'url', label: f.link, placeholder: 'https://', validate: 'url' })}
          ${fileField(ctx, { id: 'a-resume', name: 'resume', label: f.resume, hint: f.resumeHint, accept: '.pdf,.doc,.docx', required: true })}
          ${textareaField(ctx, { id: 'a-note', name: 'note', label: f.note, required: true, minLength: 10 })}
          ${checkboxField({ id: 'a-consent', name: 'consent', htmlLabel: fmt(cf.consentData, { privacy: privacyLink }), required: true })}
          ${formChrome(ctx)}
          <div><button class="btn btn-primary" type="submit">${esc(f.submit)}</button></div>
        </form>
      </div>
    </div>
  </div>
</section>`;

  const langTag = !['en', 'hi', 'hinglish'].includes(ctx.lang.code) ? ` (${ctx.lang.label})` : '';
  return { title: `${r.title} — ${rl.titleSuffix}${langTag}`, description: `${r.summary}${langTag}`, body, moment: 'leaf', jsonLd: [jobLd] };
}

function bookPage(ctx) {
  const { t, url, config } = ctx;
  const b = t('pages.book');
  const mailLink = `<a href="mailto:${esc(config.emails.hello)}">${esc(config.emails.hello)}</a>`;

  const calContent = config.calLink
    ? `<p class="tz">${esc(b.tz)}</p>
       <button type="button" class="btn btn-primary" data-cal-load>${icon.calendar}<span>${esc(b.load)}</span></button>
       <p class="fine mb-0">${esc(b.loadNote)}</p>
       <div id="cal-inline" hidden></div>`
    : `<p class="tz">${esc(b.tz)}</p>
       <p>${fmt(esc(b.notConfigured), { email: mailLink })}</p>
       <div class="btn-row">
         <a class="btn btn-primary" href="mailto:${esc(config.emails.hello)}">${esc(config.emails.hello)}</a>
         <a class="btn btn-secondary" href="${url(PATHS.contact)}">${t('common.cta.contact')}</a>
       </div>`;

  const body = `${pageHero(ctx, { eyebrow: b.hero.eyebrow, title: b.hero.title, lead: b.hero.lead })}

<section class="section section--tint">
  <div class="container split split--top">
    <div class="stack">
      <div class="card">
        <h2>${esc(b.expect.title)}</h2>
        <ul class="checks mb-0">${b.expect.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      </div>
      <div class="callout callout--alert">
        <p>${esc(b.notMedical)}</p>
      </div>
    </div>
    <div class="cal-box" data-cal-box>
      ${calContent}
    </div>
  </div>
</section>`;

  return { title: b.title, description: b.description, body, moment: 'leaf', jsonLd: [] };
}

function earlyPage(ctx) {
  const { t, url, lang } = ctx;
  const e = t('pages.early');
  const f = e.form;
  const cf = t('common.forms');
  const privacyLink = url(PATHS.privacy);

  const body = `${pageHero(ctx, {
    eyebrow: e.hero.eyebrow, title: e.hero.title, lead: e.hero.lead,
    badges: [{ text: t('common.status.pilot'), cls: 'badge--soon' }],
  })}

<section class="section section--tint">
  <div class="container split split--top">
    <div class="stack">
      <div class="card">
        <h2>${esc(e.why.title)}</h2>
        <ul class="checks mb-0">${e.why.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
      </div>
      <div class="callout callout--alert">
        <p>${esc(cf.notEmergency)}</p>
        <p class="mt-4"><a class="btn btn-primary btn-small" href="tel:112">${icon.phone}<span>${esc(t('common.emergency.cta'))}</span></a></p>
      </div>
    </div>
    <div class="form-card">
      <h2>${esc(f.title)}</h2>
      <form class="form mt-4" data-form="waitlist" novalidate data-success-title="${esc(f.successTitle)}" data-success-body="${esc(f.successBody)}" data-success-next="${esc(f.successNext)}" data-success-next-href="${url(PATHS.safety)}">
        ${inputField(ctx, { id: 'w-name', name: 'name', label: cf.name, required: true, autocomplete: 'name' })}
        ${inputField(ctx, { id: 'w-email', name: 'email', type: 'email', label: cf.email, required: true, autocomplete: 'email' })}
        <div class="form-row form-row--2">
          ${inputField(ctx, { id: 'w-phone', name: 'phone', type: 'tel', label: cf.phone, hint: cf.phoneHint, autocomplete: 'tel', validate: 'phone' })}
          ${inputField(ctx, { id: 'w-city', name: 'city', label: cf.city, hint: f.cityHint, required: true, autocomplete: 'address-level2' })}
        </div>
        ${selectField(ctx, { id: 'w-role', name: 'role', label: f.role, options: f.roles, required: true })}
        ${selectField(ctx, { id: 'w-lang', name: 'preferred_language', label: f.lang, options: Object.fromEntries(ctx.langs.map((l) => [l.code, l.label])), required: true, selected: lang.code })}
        ${checkboxField({ id: 'w-updates', name: 'updates', htmlLabel: esc(f.updates), required: false })}
        ${checkboxField({ id: 'w-consent', name: 'consent', htmlLabel: fmt(cf.consentData, { privacy: privacyLink }), required: true })}
        ${formChrome(ctx)}
        <div><button class="btn btn-primary" type="submit">${esc(f.submit)}</button></div>
      </form>
    </div>
  </div>
</section>`;

  return { title: e.title, description: e.description, body, moment: 'leaf', jsonLd: [] };
}

function contactPage(ctx) {
  const { t, url, config } = ctx;
  const c = t('pages.contact');
  const f = c.form;
  const d = c.details;
  const cf = t('common.forms');
  const privacyLink = url(PATHS.privacy);

  const phoneRow = config.phone
    ? `<div><dt>${esc(d.phone)}</dt><dd><a href="tel:${esc(config.phone.replace(/\s+/g, ''))}">${esc(config.phone)}</a></dd></div>`
    : '';

  const body = `${pageHero(ctx, { eyebrow: c.hero.eyebrow, title: c.hero.title, lead: c.hero.lead, badges: [{ text: c.remoteBadge, cls: 'badge--soon' }] })}

<section class="section section--tint">
  <div class="container split split--top">
    <div class="form-card">
      <h2>${esc(f.title)}</h2>
      <form class="form mt-4" data-form="contact" novalidate data-success-title="${esc(f.successTitle)}" data-success-body="${esc(f.successBody)}">
        ${selectField(ctx, { id: 'c-topic', name: 'topic', label: f.topic, options: f.topics, required: true })}
        ${inputField(ctx, { id: 'c-name', name: 'name', label: cf.name, required: true, autocomplete: 'name' })}
        <div class="form-row form-row--2">
          ${inputField(ctx, { id: 'c-email', name: 'email', type: 'email', label: cf.email, required: true, autocomplete: 'email' })}
          ${inputField(ctx, { id: 'c-phone', name: 'phone', type: 'tel', label: cf.phone, hint: cf.phoneHint, autocomplete: 'tel', validate: 'phone' })}
        </div>
        ${textareaField(ctx, { id: 'c-msg', name: 'message', label: cf.message, required: true, minLength: 10 })}
        ${checkboxField({ id: 'c-consent', name: 'consent', htmlLabel: fmt(cf.consentData, { privacy: privacyLink }), required: true })}
        ${formChrome(ctx)}
        <div><button class="btn btn-primary" type="submit">${esc(f.submit)}</button></div>
      </form>
    </div>
    <div class="stack">
      <div class="card">
        <h2>${esc(d.title)}</h2>
        <dl class="facts mt-4">
          <div><dt>${esc(d.general)}</dt><dd><a href="mailto:${esc(config.emails.hello)}">${esc(config.emails.hello)}</a></dd></div>
          <div><dt>${esc(d.partners)}</dt><dd><a href="mailto:${esc(config.emails.partners)}">${esc(config.emails.partners)}</a></dd></div>
          <div><dt>${esc(d.careers)}</dt><dd><a href="mailto:${esc(config.emails.careers)}">${esc(config.emails.careers)}</a></dd></div>
          <div><dt>${esc(d.privacy)}</dt><dd><a href="mailto:${esc(config.emails.privacy)}">${esc(config.emails.privacy)}</a></dd></div>
          ${phoneRow}
          <div><dt>${esc(d.address)}</dt><dd>${esc(config.address)}</dd></div>
        </dl>
        <div class="btn-row mt-5">
          <a class="btn btn-secondary btn-small" href="${url(PATHS.book)}">${t('common.cta.book')}</a>
        </div>
      </div>
      <div class="callout callout--alert">
        <p>${esc(cf.notEmergency)}</p>
      </div>
    </div>
  </div>
</section>`;

  return { title: c.title, description: c.description, body, moment: 'leaf', jsonLd: [] };
}

function faqPage(ctx) {
  const { t, url, config } = ctx;
  const fq = t('pages.faq');
  const privacyLink = `<a href="mailto:${esc(config.emails.privacy)}">${esc(config.emails.privacy)}</a>`;

  const allQuestions = [];
  const groupsHtml = fq.groups
    .map((g) => {
      const items = g.items
        .map((item) => {
          const ans = fmt(esc(item.a), { privacy: privacyLink });
          allQuestions.push({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: { '@type': 'Answer', text: plain(fmt(item.a, { privacy: config.emails.privacy })) },
          });
          return `<details class="acc" data-faq-item>
  <summary>${esc(item.q)}</summary>
  <div class="acc-body"><p>${ans}</p></div>
</details>`;
        })
        .join('');
      return `<section class="faq-group" data-faq-group>
  <h2>${esc(g.title)}</h2>
  ${items}
</section>`;
    })
    .join('');

  const faqLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allQuestions,
  };

  const body = `${pageHero(ctx, { eyebrow: fq.hero.eyebrow, title: fq.hero.title, lead: fq.hero.lead })}

<section class="section section--tint">
  <div class="container narrow">
    <div class="faq-tools">
      <div class="field">
        <label for="faq-search">${esc(fq.searchLabel)}</label>
        <div class="faq-search">
          ${icon.search}
          <input id="faq-search" type="search" placeholder="${esc(fq.searchPlaceholder)}" autocomplete="off">
        </div>
      </div>
      <p class="muted mb-0" id="faq-count" aria-live="polite"></p>
    </div>
    <div id="faq-list">${groupsHtml}</div>
    <div class="card" id="faq-none" hidden><p class="mb-0"></p></div>
    <div class="card mt-7">
      <h2>${esc(fq.stillTitle)}</h2>
      <p>${esc(fq.stillBody)}</p>
      <a class="btn btn-primary btn-small" href="${url(PATHS.contact)}">${t('common.cta.contact')}</a>
    </div>
  </div>
</section>`;

  return { title: fq.title, description: fq.description, body, moment: 'leaf', jsonLd: [faqLd] };
}

function legalPage(ctx, key) {
  const { t, config } = ctx;
  const pageData = t(`pages.${key}`);
  const vars = {
    legalName: esc(config.legalName),
    privacy: `<a href="mailto:${esc(config.emails.privacy)}">${esc(config.emails.privacy)}</a>`,
    hello: `<a href="mailto:${esc(config.emails.hello)}">${esc(config.emails.hello)}</a>`,
  };

  const toc = pageData.sections
    .map((s) => `<li><a href="#${esc(s.id)}">${esc(s.title)}</a></li>`)
    .join('');

  const keyBox = pageData.key
    ? `<div class="callout mb-0">
  <h2>${esc(pageData.key.title)}</h2>
  <ul class="mb-0">${pageData.key.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
</div>`
    : '';

  const sections = pageData.sections
    .map((s) => `<section id="${esc(s.id)}">
  <h2>${esc(s.title)}</h2>
  <p>${fmt(esc(s.summary), vars)}</p>
  ${s.legal ? `<p class="muted fine">${esc(s.legal)}</p>` : ''}
</section>`)
    .join('');

  const body = `${pageHero(ctx, { eyebrow: pageData.hero.eyebrow, title: pageData.hero.title, lead: pageData.hero.lead })}

<section class="section section--tint">
  <div class="container narrow stack">
    <p class="fine mb-0">${esc(t('common.lastUpdated', { date: config.legalUpdated }))}</p>
    <div class="callout callout--alert"><p>${esc(pageData.draft)}</p></div>
    ${keyBox}
    <nav class="card" aria-label="${esc(t('common.onThisPage'))}">
      <h2 class="mt-0">${esc(t('common.onThisPage'))}</h2>
      <ul class="mb-0">${toc}</ul>
    </nav>
    <div class="prose">${sections}</div>
  </div>
</section>`;

  return { title: pageData.title, description: pageData.description, body, moment: 'leaf', jsonLd: [] };
}

function articlesPage(ctx) {
  const { t, lang } = ctx;
  const ap = t('pages.articles');
  const entries = Object.entries(t('articles')).sort(([, a], [, b]) => b.date.localeCompare(a.date));
  const chips = [
    `<button type="button" class="chip" data-article-filter="all" aria-pressed="true">${esc(ap.all)}</button>`,
    ...Object.entries(ap.categories).map(([k, label]) => `<button type="button" class="chip" data-article-filter="${esc(k)}" aria-pressed="false">${esc(label)}</button>`),
  ].join('');
  const cards = entries.map(([slug, a]) => articleCard(ctx, slug, a)).join('');
  const initCount = entries.length === 1 ? ap.countOne : fmt(ap.count, { n: entries.length });

  const body = `${pageHero(ctx, { eyebrow: ap.hero.eyebrow, title: ap.hero.title, lead: ap.hero.lead })}

<section class="section section--tint">
  <div class="container">
    <div class="callout callout--alert mb-0">
      <p>${esc(ap.disclaimer)}</p>
    </div>
    <div class="careers-bar mt-6">
      <div class="filters mb-0" role="group" aria-label="${esc(ap.filterLabel)}">${chips}</div>
      <p class="muted mb-0" id="articles-count" aria-live="polite">${esc(initCount)}</p>
    </div>
    <div class="grid grid--3 mt-5" id="articles-grid">${cards}</div>
  </div>
</section>

${ctaBand(ctx)}`;

  const langTag = lang.code !== 'en' ? ` (${lang.label})` : '';
  return { title: `${ap.title}${langTag}`, description: `${ap.description}${langTag}`, body, moment: 'leaf', jsonLd: [] };
}

function articlePage(ctx, slug) {
  const { t, url, config, alternates, lang } = ctx;
  const ap = t('pages.articles');
  const b = t('pages.blog');
  const a = t(`articles.${slug}`);
  const catLabel = ap.categories[a.category] || a.category;

  const articleLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: a.title,
    description: a.excerpt,
    datePublished: a.date,
    publisher: { '@type': 'Organization', name: config.siteName, url: config.siteUrl },
    mainEntityOfPage: config.siteUrl + alternates[lang.code],
  };

  const body = `${pageHero(ctx, {
    eyebrow: catLabel, title: a.title, lead: a.excerpt,
    crumbs: [{ label: ap.hero.eyebrow, href: url(PATHS.articles) }, { label: a.title, href: '#' }],
  })}

<section class="section section--tint">
  <div class="container narrow">
    <p class="post-meta">${esc(fmt(ap.sourceLabel, { source: a.source }))} · <time datetime="${esc(a.date)}">${esc(a.date)}</time> · ${esc(fmt(b.minutes, { n: a.minutes }))}</p>
    <div class="callout callout--alert mt-4"><p>${esc(ap.disclaimer)}</p></div>
    <div class="prose mt-5">
      ${a.body.map((para) => `<p>${esc(para)}</p>`).join('')}
    </div>
    <p class="mt-7"><a href="${url(PATHS.articles)}">← ${esc(ap.backToAll)}</a></p>
  </div>
</section>

${ctaBand(ctx)}`;

  const langTag = lang.code !== 'en' ? ` (${lang.label})` : '';
  return { title: `${a.title} — ${config.siteName}${langTag}`, description: `${a.excerpt}${langTag}`, body, moment: 'leaf', ogType: 'article', jsonLd: [articleLd] };
}

function blogPage(ctx) {
  const { t, url } = ctx;
  const b = t('pages.blog');
  const posts = Object.entries(t('posts')).sort(([, a], [, c]) => c.date.localeCompare(a.date));

  const cards = posts
    .map(([slug, p]) => `<article class="card post-card">
  <span class="badge badge--outline">${esc(t('common.placeholderPost'))}</span>
  <p class="post-meta mt-4 mb-0"><time datetime="${esc(p.date)}">${esc(p.date)}</time> · ${esc(fmt(b.minutes, { n: p.minutes }))}</p>
  <h3 class="mt-4"><a href="${url(`/blog/${slug}/`)}">${esc(p.title)}</a></h3>
  <p>${esc(p.excerpt)}</p>
  <p class="mb-0"><a href="${url(`/blog/${slug}/`)}"><strong>${esc(t('common.cta.readMore'))} →</strong></a></p>
</article>`)
    .join('');

  const body = `${pageHero(ctx, { eyebrow: b.hero.eyebrow, title: b.hero.title, lead: b.hero.lead })}

<section class="section section--tint">
  <div class="container">
    <div class="grid grid--3">${cards}</div>
  </div>
</section>

${ctaBand(ctx)}`;

  return { title: b.title, description: b.description, body, moment: 'leaf', jsonLd: [] };
}

function postPage(ctx, slug) {
  const { t, url, config, alternates, lang } = ctx;
  const b = t('pages.blog');
  const p = t(`posts.${slug}`);

  const postLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.title,
    description: p.excerpt,
    datePublished: p.date,
    author: { '@type': 'Person', name: p.author },
    publisher: { '@type': 'Organization', name: config.siteName, url: config.siteUrl },
    mainEntityOfPage: config.siteUrl + alternates[lang.code],
  };

  const body = `${pageHero(ctx, {
    eyebrow: t('common.placeholderPost'), title: p.title, lead: p.excerpt,
    crumbs: [{ label: t('common.nav.blog'), href: url(PATHS.blog) }, { label: p.title, href: '#' }],
  })}

<section class="section section--tint">
  <div class="container narrow">
    <p class="post-meta">${esc(fmt(b.by, { author: p.author }))} · <time datetime="${esc(p.date)}">${esc(p.date)}</time> · ${esc(fmt(b.minutes, { n: p.minutes }))}</p>
    <div class="prose mt-5">
      ${p.body.map((para) => `<p>${esc(para)}</p>`).join('')}
    </div>
    <p class="mt-7"><a href="${url(PATHS.blog)}">← ${esc(t('common.cta.allPosts'))}</a></p>
  </div>
</section>

${ctaBand(ctx)}`;

  const langTag = !['en', 'hi', 'hinglish'].includes(ctx.lang.code) ? ` (${ctx.lang.label})` : '';
  return { title: `${p.title} — ${config.siteName}${langTag}`, description: `${p.excerpt}${langTag}`, body, moment: 'leaf', ogType: 'article', jsonLd: [postLd] };
}

function notFoundPage(ctx) {
  const { t, url } = ctx;
  const nf = t('pages.notFound');
  const body = `${pageHero(ctx, {
    eyebrow: nf.hero.eyebrow, title: nf.hero.title, lead: nf.hero.lead,
    actions: `<a class="btn btn-primary" href="${url('/')}">${t('common.nav.home')}</a><a class="btn btn-secondary" href="${url(PATHS.product)}">${t('common.nav.product')}</a><a class="btn btn-secondary" href="${url(PATHS.contact)}">${t('common.nav.contact')}</a>`,
  })}`;
  return { title: nf.title, description: nf.description, body, moment: 'leaf', jsonLd: [] };
}

export function renderPage(pageKey, ctx, slug = '') {
  switch (pageKey) {
    case 'home': return homePage(ctx);
    case 'about': return aboutPage(ctx);
    case 'product': return productPage(ctx);
    case 'safety': return safetyPage(ctx);
    case 'partners': return partnersPage(ctx);
    case 'careers': return careersPage(ctx);
    case 'role': return rolePage(ctx, slug);
    case 'book': return bookPage(ctx);
    case 'early': return earlyPage(ctx);
    case 'contact': return contactPage(ctx);
    case 'faq': return faqPage(ctx);
    case 'privacy': return legalPage(ctx, 'privacy');
    case 'terms': return legalPage(ctx, 'terms');
    case 'articles': return articlesPage(ctx);
    case 'article': return articlePage(ctx, slug);
    case 'blog': return blogPage(ctx);
    case 'post': return postPage(ctx, slug);
    case 'notFound': return notFoundPage(ctx);
    default: throw new Error(`Unknown page key: ${pageKey}`);
  }
}

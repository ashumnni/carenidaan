/**
 * Shared template helpers: escaping, translation lookup, icons, logo and
 * leaf illustrations. Everything returns HTML strings (no runtime framework).
 */

/** Escape text for safe use inside HTML attributes / text. */
export const esc = (s) =>
  String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/** Strip tags (for meta descriptions, JSON-LD, aria labels built from content). */
export const plain = (s) => String(s ?? '').replace(/<[^>]+>/g, '');

const get = (obj, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);

const interpolate = (str, vars) => str.replace(/\{(\w+)\}/g, (m, k) => (vars[k] !== undefined ? vars[k] : m));

/**
 * Build a translator for one language. Falls back to English and logs a
 * warning at build time if a key is missing in the target language.
 */
export function makeT(dict, fallback, globals, langCode, warnings) {
  return function t(key, vars = {}) {
    let v = get(dict, key);
    if (v === undefined) {
      v = get(fallback, key);
      if (v === undefined) throw new Error(`Missing translation key: ${key}`);
      warnings.add(`[${langCode}] missing key → English fallback: ${key}`);
    }
    const all = { ...globals, ...vars };
    if (typeof v === 'string') return interpolate(v, all);
    return v; // arrays / objects are returned as-is; callers interpolate items with t.fmt
  };
}
export const fmt = (str, vars = {}) => interpolate(String(str), vars);

/** Render an attribute string from an object, skipping null/false. */
export const attrs = (o) =>
  Object.entries(o)
    .filter(([, v]) => v !== null && v !== undefined && v !== false)
    .map(([k, v]) => (v === true ? k : `${k}="${esc(v)}"`))
    .join(' ');

/* ---------------------------------------------------------------- Icons
   24×24 stroke icons drawn for this site. All decorative by default
   (aria-hidden); pair with visible text or an aria-label on the parent. */
const I = (d, extra = '') =>
  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"${extra}>${d}</svg>`;

export const icon = {
  doctor: I('<path d="M6 3v5a4 4 0 0 0 8 0V3"/><path d="M10 12v2a5 5 0 0 0 10 0v-2"/><circle cx="20" cy="10" r="2"/><path d="M6 3h1M13 3h1"/>'),
  sos: I('<path d="M12 3 2.5 20h19L12 3Z"/><path d="M12 10v4M12 17h.01"/>'),
  ambulance: I('<path d="M3 16V7a1 1 0 0 1 1-1h9v10"/><path d="M13 9h4l4 4v3h-8"/><circle cx="7" cy="17" r="2"/><circle cx="17" cy="17" r="2"/><path d="M8 9v4M6 11h4"/>'),
  hospital: I('<path d="M4 21V6a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v15"/><path d="M2 21h20M12 8v6M9 11h6M10 21v-3h4v3"/>'),
  flask: I('<path d="M9 3h6M10 3v6L4.5 18.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3"/><path d="M7 15h10"/>'),
  pill: I('<rect x="2.5" y="8.5" width="19" height="7" rx="3.5" transform="rotate(-45 12 12)"/><path d="m9.5 9.5 5 5"/>'),
  nurse: I('<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/><path d="M12 17s-3-1.8-3-3.8A1.6 1.6 0 0 1 12 12a1.6 1.6 0 0 1 3 1.2c0 2-3 3.8-3 3.8Z"/>'),
  wallet: I('<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 15h2"/>'),
  bell: I('<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4l2-2Z"/><path d="M10 21h4"/>'),
  language: I('<path d="M4 5h9M8.5 3v2M6 5c.5 3 2.5 6 5.5 7.5M11 5c-.5 3-3 6.5-6.5 8"/><path d="m13 21 4-9 4 9M14.5 18h5"/>'),
  phone: I('<path d="M5 3h3l2 5-2.5 1.5a11 11 0 0 0 5 5L14 12l5 2v3a2 2 0 0 1-2 2A15 15 0 0 1 3 5a2 2 0 0 1 2-2Z"/>'),
  arrowR: I('<path d="M5 12h14M13 6l6 6-6 6"/>'),
  arrowL: I('<path d="M19 12H5M11 6l-6 6 6 6"/>'),
  sun: I('<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>', ' class="i-sun"'),
  moon: I('<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"/>', ' class="i-moon"'),
  globe: I('<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>'),
  search: I('<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'),
  pin: I('<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z"/><circle cx="12" cy="9.5" r="2.5"/>'),
  briefcase: I('<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>'),
  clock: I('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
  check: I('<path d="m5 12.5 4.5 4.5L19 7.5"/>'),
  shield: I('<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.3 7.5 9.5 4.3-1.2 7.5-5 7.5-9.5V6L12 3Z"/><path d="m9 12 2 2 4-4"/>'),
  info: I('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>'),
  users: I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6"/>'),
  building: I('<rect x="4" y="3" width="16" height="18" rx="1"/><path d="M9 7h1M14 7h1M9 11h1M14 11h1M9 15h1M14 15h1M10 21v-3h4v3"/>'),
  bed: I('<path d="M3 19V6M3 15h18v4M21 15v-3a3 3 0 0 0-3-3h-7v6"/><circle cx="7" cy="11" r="2"/>'),
  lock: I('<rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>'),
  log: I('<path d="M8 6h12M8 12h12M8 18h12"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>'),
  leaf: I('<path d="M5 19c0-8 5-14 15-15-1 10-7 15-15 15Z"/><path d="M5 19 13 11"/>'),
  heart: I('<path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10Z"/>'),
  mail: I('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>'),
  menu: I('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: I('<path d="M6 6l12 12M18 6 6 18"/>'),
  calendar: I('<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'),
  // Social (filled marks)
  x: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.4 21H2.3l7.2-8.3L1.8 3h6.4l4.4 5.8L17.8 3Zm-1.1 16.2h1.7L7.4 4.7H5.6l11.1 14.5Z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M6.9 8.8H3.6V20h3.3V8.8ZM5.3 3.5a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.6c0-3-1.6-5-4.3-5-1.3 0-2.3.7-2.8 1.4V8.8H10V20h3.3v-5.9c0-1.5.6-2.6 2-2.6 1.3 0 1.8 1 1.8 2.6V20h3.3v-6.4Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true" focusable="false"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none"/></svg>',
};

/* ---------------------------------------------------------------- Logo
   Heart outline + ECG pulse line passing through it, ending in a coral dot. */
export function logoMark({ title = '' } = {}) {
  return `<svg viewBox="0 0 72 60" width="44" height="37" ${title ? `role="img" aria-label="${esc(title)}"` : 'aria-hidden="true" focusable="false"'}>
  <path d="M32 54C13 42 6 31 6 20.5 6 12.5 12 6.5 19.5 6.5c5.2 0 9.6 2.8 12.5 7.3 2.9-4.5 7.3-7.3 12.5-7.3C52 6.5 58 12.5 58 20.5 58 31 51 42 32 54Z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/>
  <path d="M2 31h15l4-7 5 14 6-22 5.5 26 4-11H62" fill="none" stroke="#0F766E" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" class="logo-pulse"/>
  <circle cx="67" cy="31" r="4.2" fill="#D9543A"/>
</svg>`;
}

/** Wordmark: "carenidaan.ai" with a coral dot on the i of nidaan. */
export function wordmark() {
  return `<span class="wordmark" aria-hidden="true">care<span class="w-nidaan">n<span class="idot">ı</span>daan</span><span class="w-ai">.ai</span></span>`;
}

/* ---------------------------------------------------------------- Leaves
   Soft botanical illustrations. .leaf-fill = soft sage fill, .leaf-line = vein
   strokes (pathLength=1 so the "moment" animation can draw them once). */
const leaf = (x, y, rot, s = 1) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
    <path class="leaf-fill" d="M0 0C15-11 18-37 0-58-18-37-15-11 0 0Z"/>
    <path class="leaf-line" pathLength="1" d="M0-2V-52M0-16l8-9M0-28l7-8M0-16l-8-9M0-28l-7-8" fill="none" stroke-width="1.6" stroke-linecap="round"/>
  </g>`;

/** A branch with leaves — used in inner-page heroes (the page's one moment). */
export function leafSprig() {
  return `<svg viewBox="0 0 300 340" aria-hidden="true" focusable="false">
  <path class="leaf-line" pathLength="1" d="M70 335C95 260 130 180 230 30" fill="none" stroke-width="2.2" stroke-linecap="round"/>
  ${leaf(92, 270, -55, 1.05)}${leaf(110, 228, 40, 1)}${leaf(140, 175, -60, .95)}${leaf(160, 140, 38, .9)}${leaf(190, 95, -52, .8)}${leaf(206, 72, 30, .72)}${leaf(230, 30, 20, .62)}
</svg>`;
}

/** Small decorative leaf pair for section corners. */
export function leafPair() {
  return `<svg viewBox="0 0 160 120" aria-hidden="true" focusable="false">
  <path class="leaf-line" d="M10 115C40 90 70 70 150 55" fill="none" stroke-width="1.8" stroke-linecap="round"/>
  ${leaf(55, 86, -70, .8)}${leaf(95, 70, -105, .75)}${leaf(125, 60, -80, .6)}
</svg>`;
}

/** Home hero art: warm family illustration with CareOS pulse-line signature. */
export function heroArt(label, pulseLabel = 'CareOS') {
  return `<div class="hero-visual">
  <img src="/assets/img/hero-family.jpg" width="1020" height="726" alt="${esc(label)}" decoding="async">
</div>
<div class="hero-pulse-bar" aria-hidden="true">
  <svg viewBox="0 0 180 42" fill="none">
    <path class="pulse" pathLength="1" d="M4 22h48l9-13 11 26 14-31 14 34 10-16h56" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle class="pulse-dot" cx="170" cy="22" r="4.5"/>
  </svg>
  <span>${esc(pulseLabel)}</span>
</div>`;
}

/**
 * Deep-merge helper so each language pack inherits structural defaults from en.js
 * and overrides every user-facing string in its own script/language.
 */
import en from './en.js';

function isPlain(v) {
  return v !== null && typeof v === 'object' && !Array.isArray(v);
}

function merge(base, over) {
  if (Array.isArray(over)) return over;
  if (!isPlain(base) || !isPlain(over)) return over === undefined ? base : over;
  const out = { ...base };
  for (const k of Object.keys(over)) {
    out[k] = merge(base[k], over[k]);
  }
  return out;
}

export function defineLang(overrides) {
  return merge(en, overrides);
}

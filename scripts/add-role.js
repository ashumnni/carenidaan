/**
 * CLI helper to permanently add a new role to src/roles.json and rebuild.
 * Usage:
 *   npm run add-role -- --title "Android Engineer" --team engineering --location "Bengaluru / Remote" --summary "Build CareOS for Android."
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ROLES_PATH = path.join(ROOT, 'src', 'roles.json');

const args = process.argv.slice(2);
const getArg = (name, fallback = '') => {
  const idx = args.indexOf(`--${name}`);
  return idx !== -1 && args[idx + 1] ? args[idx + 1].trim() : fallback;
};

const title = getArg('title');
const team = getArg('team', 'engineering');
const location = getArg('location', '[CITY] / Remote (India)');
const type = getArg('type', 'Full-time');
const summary = getArg('summary');
const about = getArg('about', summary);
const doList = getArg('do') ? getArg('do').split('|').map((s) => s.trim()).filter(Boolean) : ['Collaborate with product, design and clinical teams.'];
const needList = getArg('need') ? getArg('need').split('|').map((s) => s.trim()).filter(Boolean) : ['Relevant production experience.', 'Clear, simple writing.'];
const niceList = getArg('nice') ? getArg('nice').split('|').map((s) => s.trim()).filter(Boolean) : ['Speaks Hindi or another Indian language.'];

if (!title || !summary) {
  console.error('Usage: npm run add-role -- --title "Role Title" --team engineering|design|clinical|operations --location "City" --summary "Short summary"');
  process.exit(1);
}

const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const existing = fs.existsSync(ROLES_PATH) ? JSON.parse(fs.readFileSync(ROLES_PATH, 'utf8')) : {};
existing[slug] = { team, title, location, type, summary, about, do: doList, need: needList, nice: niceList };
fs.writeFileSync(ROLES_PATH, JSON.stringify(existing, null, 2) + '\n');
console.log(`Added role "${title}" (${slug}) to src/roles.json. Run "npm run build" to publish.`);

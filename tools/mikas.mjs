// Mika's Mysteries texts for its pages (mikas-mysteries/*), 7 languages. The data is tools/mikas.json, copied from the
// game repo (docs/privacy/privacy_policy.json + store-assets/store_copy.json), so the hosted policy never drifts from
// the game's own. Only the privacy page exists until the app is public (it is on Internal Testing since 30 Dec 2026).
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const data = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'mikas.json'), 'utf8'));
const LOCALE = { en: 'en-US', he: 'he-IL', es: 'es-ES', de: 'de-DE', fr: 'fr-FR', pt: 'pt-BR', it: 'it-IT' };
export const MK = Object.fromEntries(Object.entries(data.langs).map(([code, c]) => [code, { ...c,
  updatedDate: new Date(data.policy_date + 'T12:00:00Z').toLocaleDateString(LOCALE[code], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) }]));

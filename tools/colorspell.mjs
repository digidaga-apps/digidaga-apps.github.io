// Color & Spell texts for its pages (color-and-spell/*), 7 languages. The data is tools/colorspell.json, exported from
// the game repo (color-and-spell/tools/export_website.mjs: store_copy.json "website" + the privacy policy and guide the
// app itself shows), so the hosted policy never drifts from the app. Edit the game repo, re-export, then build.
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const data = JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'colorspell.json'), 'utf8'));
// Google Play: flip CS_PLAY_LIVE to true once the listing is approved and public, then node tools/build.mjs and publish.
export const CS_PLAY_LIVE = false;
export const CS_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.digidaga.colorspell';
const LOCALE = { en: 'en-US', he: 'he-IL', es: 'es-ES', de: 'de-DE', fr: 'fr-FR', pt: 'pt-BR', it: 'it-IT' };
export const CS = Object.fromEntries(Object.entries(data.langs).map(([code, c]) => [code, { ...c,
  updatedDate: new Date(data.policy_date + 'T12:00:00Z').toLocaleDateString(LOCALE[code], { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }) }]));

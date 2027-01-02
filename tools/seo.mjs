// Search and sharing metadata per language: URL prefix, Open Graph locale, keywords per page, the studio's profiles.
// English keeps the root URLs (x-default); every other language has its own copy of the site under /<code>/.
export const PREFIX = { en: '', he: 'he/', es: 'es/', de: 'de/', fr: 'fr/', pt: 'pt/', it: 'it/' };
export const OG_LOCALE = { en: 'en_US', he: 'he_IL', es: 'es_ES', de: 'de_DE', fr: 'fr_FR', pt: 'pt_BR', it: 'it_IT' };
// hreflang: pt is Brazilian Portuguese, like the app and its Play listing
export const HREFLANG = { en: 'en', he: 'he', es: 'es', de: 'de', fr: 'fr', pt: 'pt-BR', it: 'it' };

// Keywords for the Cryptex Vault pages (the app's store keywords per language, from the game repo's store_copy.json)
const APP_KW = {
  en: ['kids puzzle game', 'educational games for kids', 'spelling game', 'learn to read', 'ABC game', 'phonics', 'math for kids', 'counting game', 'preschool learning', 'kindergarten games', 'colors and shapes', 'logic puzzles for kids', 'no ads kids game', 'offline kids game', 'learning games ages 3-9'],
  he: ['משחקים לילדים', 'משחק חינוכי', 'פאזלים לילדים', 'משחקי חשיבה לילדים', 'לימוד קריאה', 'אותיות', 'אלף בית', 'ניקוד', 'חשבון לילדים', 'ספירה', 'משחקים לגן', 'כיתה א', 'צבעים וצורות', 'משחק בלי פרסומות', 'משחק בלי אינטרנט'],
  es: ['juegos para niños', 'juegos educativos', 'puzles para niños', 'aprender a leer', 'abecedario', 'letras', 'matemáticas para niños', 'contar', 'preescolar', 'infantil', 'colores y formas', 'lógica para niños', 'juegos sin anuncios', 'juegos sin internet'],
  de: ['Kinderspiele', 'Lernspiele für Kinder', 'Rätsel für Kinder', 'lesen lernen', 'Buchstaben lernen', 'ABC', 'Anlaute', 'Rechnen lernen', 'Zählen', 'Vorschule', 'Kindergarten', 'Farben und Formen', 'Logikspiele', 'ohne Werbung', 'offline spielen'],
  fr: ['jeux pour enfants', 'jeux éducatifs', 'puzzle enfant', 'apprendre à lire', 'alphabet', 'lettres', 'maths pour enfants', 'compter', 'maternelle', 'CP', 'couleurs et formes', 'logique enfant', 'jeu sans pub', 'jeu hors ligne'],
  pt: ['jogos infantis', 'jogos educativos', 'quebra-cabeça infantil', 'alfabetização', 'aprender a ler', 'ABC', 'letras', 'matemática para crianças', 'contar', 'educação infantil', 'cores e formas', 'lógica', 'jogo sem anúncios', 'jogo offline'],
  it: ['giochi per bambini', 'giochi educativi', 'puzzle per bambini', 'imparare a leggere', 'alfabeto', 'lettere', 'matematica per bambini', 'contare', 'scuola dell’infanzia', 'prima elementare', 'colori e forme', 'logica', 'senza pubblicità', 'gioco offline'],
};
const STUDIO_KW = {   // the studio as a whole (kids + all ages + everyday apps); no-ads claims live on each kids app's pages
  en: ['mobile games', 'puzzle games', 'everyday apps', 'educational apps for kids', 'brain games'],
  he: ['משחקים לנייד', 'משחקי פאזל', 'אפליקציות ליומיום', 'אפליקציות חינוכיות לילדים', 'משחקי חשיבה'],
  es: ['juegos para móvil', 'juegos de puzles', 'apps para el día a día', 'apps educativas para niños', 'juegos de lógica'],
  de: ['Handyspiele', 'Puzzlespiele', 'Alltags-Apps', 'Lern-Apps für Kinder', 'Denkspiele'],
  fr: ['jeux mobiles', 'jeux de réflexion', 'applis du quotidien', 'applis éducatives pour enfants', 'casse-têtes'],
  pt: ['jogos para celular', 'jogos de quebra-cabeça', 'apps para o dia a dia', 'apps educativos para crianças', 'jogos de raciocínio'],
  it: ['giochi per cellulare', 'giochi rompicapo', 'app per tutti i giorni', 'app educative per bambini', 'giochi di logica'],
};
const PRIVACY_KW = { en: 'privacy policy', he: 'מדיניות פרטיות', es: 'política de privacidad', de: 'Datenschutz', fr: 'politique de confidentialité', pt: 'política de privacidade', it: 'informativa sulla privacy' };
const SUPPORT_KW = { en: 'help, support, FAQ', he: 'עזרה, תמיכה, שאלות נפוצות', es: 'ayuda, soporte, preguntas frecuentes', de: 'Hilfe, Support, FAQ', fr: 'aide, assistance, FAQ', pt: 'ajuda, suporte, perguntas frequentes', it: 'aiuto, assistenza, domande frequenti' };
const GUIDE_KW = { en: 'parent guide, screen time, learning through play', he: 'מדריך להורים, זמן מסך, למידה דרך משחק', es: 'guía para padres, tiempo de pantalla, aprender jugando', de: 'Ratgeber für Eltern, Bildschirmzeit, spielend lernen', fr: 'guide pour les parents, temps d’écran, apprendre en jouant', pt: 'guia para pais, tempo de tela, aprender brincando', it: 'guida per genitori, tempo davanti allo schermo, imparare giocando' };

export function keywords(page, code) {
  const base = ['DigiDaga Apps'];
  if (page === 'home') return [...base, 'Cryptex Vault', ...STUDIO_KW[code]].join(', ');
  if (page === 'studio-privacy') return [...base, PRIVACY_KW[code], ...STUDIO_KW[code].slice(0, 2)].join(', ');
  const app = ['Cryptex Vault', ...base];
  if (page === 'privacy') return [...app, PRIVACY_KW[code]].join(', ');
  if (page === 'support') return [...app, SUPPORT_KW[code]].join(', ');
  if (page === 'guide') return [...app, GUIDE_KW[code], ...APP_KW[code].slice(0, 8)].join(', ');
  return [...app, ...APP_KW[code]].join(', ');
}

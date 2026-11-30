// The 1080p (landscape) promo film per language on the DigiDaga Apps YouTube channel (ids from the game repo's
// store-assets/youtube_urls.json, "landscape"). A language without its own film yet shows the English one, labelled.
// The page loads nothing from YouTube until the visitor presses play (a local poster, then a youtube-nocookie.com iframe).
export const YT_CHANNEL = 'https://www.youtube.com/@DigiDagaApps';
export const YT_VIDEO = {
  en: 'utYo1p4bTQo',
  he: 'LHjqq0wQmNA',
  es: 'RzeulwoIEzY',
  de: 'k5_GHWjmfu8',
  fr: 'fGtXbSOahdw',
  pt: '2ukStu8HpmE',
  it: 'WQ0a9kNzIFg',
};
export const YT_FALLBACK = 'en';
// upload time of each film (VideoObject.uploadDate in the page's JSON-LD)
export const YT_UPLOADED = {
  en: '2026-11-29T16:48:59+02:00',
  he: '2026-11-29T16:49:09+02:00',
  es: '2026-11-29T16:49:21+02:00',
  de: '2026-11-29T16:49:32+02:00',
  fr: '2026-11-29T16:49:43+02:00',
  pt: '2026-11-30T16:56:08+02:00',
  it: '2026-11-30T16:56:21+02:00',
};
export const VIDEO_T = {
  en: { h: 'Watch it in action', play: 'Play the video', note: 'The video loads from YouTube only once you press play.', channel: 'Watch on YouTube', inEn: '' },
  he: { h: 'רואים את המשחק בפעולה', play: 'הפעלת הסרטון', note: 'הסרטון נטען מ־YouTube רק אחרי לחיצה על הפעלה.', channel: 'צפייה ב־YouTube', inEn: 'הסרטון באנגלית' },
  es: { h: 'Míralo en acción', play: 'Reproducir el vídeo', note: 'El vídeo se carga desde YouTube solo al pulsar reproducir.', channel: 'Ver en YouTube', inEn: 'Vídeo en inglés' },
  de: { h: 'So sieht es aus', play: 'Video abspielen', note: 'Das Video wird erst beim Abspielen von YouTube geladen.', channel: 'Auf YouTube ansehen', inEn: 'Video auf Englisch' },
  fr: { h: 'Découvrez-le en action', play: 'Lire la vidéo', note: 'La vidéo n’est chargée depuis YouTube qu’au moment où vous la lancez.', channel: 'Voir sur YouTube', inEn: 'Vidéo en anglais' },
  pt: { h: 'Veja em ação', play: 'Assistir ao vídeo', note: 'O vídeo só é carregado do YouTube quando você toca em assistir.', channel: 'Ver no YouTube', inEn: 'Vídeo em inglês' },
  it: { h: 'Guardalo in azione', play: 'Guarda il video', note: 'Il video viene caricato da YouTube solo quando premi play.', channel: 'Guarda su YouTube', inEn: 'Video in inglese' },
};

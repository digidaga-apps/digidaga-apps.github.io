// The studio-wide privacy policy (privacy.html at the site root + /he/ /es/ …), 7 languages. Created 1 Jan 2027.
// It summarises every app and links to each app's own policy, which has the details and wins for that app.
// n = short app names in the page's language: { cx, cs, mk, wo }. The "This website" section is taken from the Cryptex
// policy (content.mjs) in build.mjs, so both pages always say the same about the site.
export const SP_DATE = { en: 'January 1, 2027', he: '1 בינואר 2027', es: '1 de enero de 2027', de: '1. Januar 2027',
  fr: '1er janvier 2027', pt: '1 de janeiro de 2027', it: '1 gennaio 2027' };

export const SP = {
  en: (n) => ({
    title: 'Privacy Policy · DigiDaga Apps',
    desc: 'How DigiDaga Apps handles information in its apps, on this website and by email. Our apps for children collect no personal data.',
    h1: 'Privacy Policy', sub: 'DigiDaga Apps: all our apps and this website', updated: 'Last updated:', summaryH: 'In short',
    summary: [
      `Our apps for children (${n.cx}, ${n.cs} and ${n.mk}) collect no personal data: no accounts, no ads, no analytics and no tracking.`,
      `${n.wo}, our puzzle game for ages 13 and over, shows ads from Google AdMob, which may process device data as its own policy explains.`,
      'Progress and settings stay on your device. We run no server that receives them.',
      'Purchases are handled by Google Play. We never see payment details.',
      'We never sell personal data.'],
    appsH: 'Each app’s own policy',
    appsIntro: 'This page is the general policy of DigiDaga Apps. Each app also has its own privacy policy with the details for that app; where they differ, the app’s own policy applies to that app.',
    s: [
      ['Who we are', ['DigiDaga Apps (“we”) makes mobile games for families. This policy covers our apps, this website, our YouTube channel and our support email.']],
      ['Apps for children', [
        `${n.cx}, ${n.cs} and ${n.mk} are made for young children. They have no accounts or sign-in and do not collect names, email addresses, photos, voice, location, contacts, device identifiers or advertising identifiers. They contain no advertising, no third-party analytics and no tracking, and they never use the microphone or the camera.`,
        'Purchases and settings sit behind a grown-ups’ gate, so children do not reach them by accident. These apps are designed to comply with the US Children’s Online Privacy Protection Act (COPPA), the GDPR including its rules for children, the UK Age Appropriate Design Code and Google Play’s Families Policy.']],
      ['Games for a general audience', [
        `${n.wo} is made for ages 13 and over and is not directed at children. It shows ads from Google AdMob (a service of Google LLC), limited to general-audience content. To deliver and measure ads, Google may process the advertising ID, the IP address and device and app information. Where the law requires it, Google asks for consent before any ad is requested, and you can change that choice in the game. This data is processed by Google, not by us.`]],
      ['What stays on your device', ['Game progress and settings are saved on the device itself. We cannot see them, and deleting the app or clearing its data removes them. If Android backup is turned on, the device may keep a copy in your own Google account.']],
      ['Purchases', ['Optional purchases are processed entirely by Google Play (and by the Apple App Store if an app comes to iOS). We never see or store payment details, names or email addresses. Google’s privacy policy applies to them: policies.google.com/privacy.']],
      ['When you email us', ['If you write to us, we receive your email address and whatever you include in the message. We use them only to answer you, we never share them, and we delete your messages if you ask. Our mailbox is hosted by Google (Gmail).']],
      ['This website and our YouTube channel', ['{site}', 'Videos on our YouTube channel are governed by YouTube’s terms and Google’s privacy policy.']],
      ['Sharing and sale of data', ['We do not sell, rent or share personal data. The only outside companies involved are Google (Google Play, YouTube, Gmail and, in ' + n.wo + ', AdMob) and GitHub (website hosting), each under its own privacy policy.']],
      ['Your rights', ['Depending on where you live, you may have the right to access, correct or delete personal data, or to object to its processing. Our apps give us no personal data, so there is usually nothing for us to access or delete; for ad data in ' + n.wo + ', Google’s tools apply. For emails you sent us, just ask and we will delete them.']],
      ['Changes', ['If this policy changes, we will update this page and the date above. We will never start collecting personal data from children.']],
      ['Contact', ['DigiDaga Apps: ']]],
    footerLink: 'Privacy Policy',
  }),
  he: (n) => ({
    title: 'מדיניות פרטיות · DigiDaga Apps',
    desc: 'איך DigiDaga Apps מטפלת במידע באפליקציות, באתר הזה ובדואר אלקטרוני. האפליקציות שלנו לילדים לא אוספות שום מידע אישי.',
    h1: 'מדיניות פרטיות', sub: 'DigiDaga Apps: כל האפליקציות שלנו והאתר הזה', updated: 'עודכן לאחרונה:', summaryH: 'בקצרה',
    summary: [
      `האפליקציות שלנו לילדים (${n.cx}, ${n.cs} ו${n.mk}) לא אוספות שום מידע אישי: בלי חשבונות, בלי פרסומות, בלי ניתוח נתונים ובלי מעקב.`,
      `${n.wo}, משחק הפאזל שלנו לגילאי ⁦13⁩ ומעלה, מציג פרסומות של Google AdMob, שעשויה לעבד נתוני מכשיר כפי שמוסבר במדיניות של המשחק.`,
      'ההתקדמות וההגדרות נשמרות במכשיר שלכם. אין לנו שרת שמקבל אותן.',
      'רכישות מטופלות על ידי Google Play. אנחנו אף פעם לא רואים פרטי תשלום.',
      'אנחנו אף פעם לא מוכרים מידע אישי.'],
    appsH: 'המדיניות של כל אפליקציה',
    appsIntro: 'זו המדיניות הכללית של DigiDaga Apps. לכל אפליקציה יש גם מדיניות פרטיות משלה עם הפרטים שלה; אם יש הבדל, המדיניות של האפליקציה היא שקובעת לגביה.',
    s: [
      ['מי אנחנו', ['DigiDaga Apps (״אנחנו״) מפתחת משחקים לנייד למשפחות. המדיניות הזו חלה על האפליקציות שלנו, על האתר הזה, על ערוץ היוטיוב שלנו ועל כתובת התמיכה שלנו.']],
      ['אפליקציות לילדים', [
        `${n.cx}, ${n.cs} ו${n.mk} נועדו לילדים צעירים. אין בהן חשבונות או התחברות, והן לא אוספות שמות, כתובות דואר אלקטרוני, תמונות, קול, מיקום, אנשי קשר, מזהי מכשיר או מזהי פרסום. אין בהן פרסומות, אין ניתוח נתונים של צד שלישי ואין מעקב, והן אף פעם לא משתמשות במיקרופון או במצלמה.`,
        'רכישות והגדרות נמצאות מאחורי שער הורים, כדי שילדים לא יגיעו אליהן בטעות. האפליקציות האלה בנויות לעמוד בחוק הגנת פרטיות הילדים ברשת של ארה״ב (COPPA), ב־GDPR כולל הכללים שלו לילדים, בקוד התכנון המותאם לגיל של בריטניה ובמדיניות המשפחות של Google Play.']],
      ['משחקים לקהל הרחב', [
        `${n.wo} מיועד לגילאי ⁦13⁩ ומעלה ואינו מכוון לילדים. הוא מציג פרסומות של Google AdMob (שירות של Google LLC), המוגבלות לתוכן המתאים לכל הגילים. כדי להציג פרסומות ולמדוד אותן, Google עשויה לעבד את מזהה הפרסום, את כתובת ה־IP ומידע על המכשיר והאפליקציה. היכן שהחוק מחייב, Google מבקשת הסכמה לפני שמוצגת פרסומת כלשהי, ואפשר לשנות את הבחירה במשחק. המידע הזה מעובד על ידי Google, לא על ידינו.`]],
      ['מה נשאר במכשיר', ['ההתקדמות וההגדרות במשחקים נשמרות במכשיר עצמו. אנחנו לא יכולים לראות אותן, ומחיקת האפליקציה או ניקוי הנתונים שלה מוחקים אותן. אם הגיבוי של Android מופעל, המכשיר עשוי לשמור עותק בחשבון Google שלכם.']],
      ['רכישות', ['רכישות אופציונליות מעובדות כולן על ידי Google Play (ועל ידי Apple App Store אם אפליקציה תגיע ל־iOS). אנחנו אף פעם לא רואים או שומרים פרטי תשלום, שמות או כתובות דואר אלקטרוני. חלה עליהן מדיניות הפרטיות של Google: policies.google.com/privacy.']],
      ['כשאתם כותבים לנו', ['אם תכתבו לנו, נקבל את כתובת הדואר האלקטרוני שלכם ואת מה שתכתבו בהודעה. נשתמש בהם רק כדי לענות לכם, לא נעביר אותם לאף אחד, ונמחק את ההודעות שלכם אם תבקשו. תיבת הדואר שלנו מתארחת אצל Google (Gmail).']],
      ['האתר הזה וערוץ היוטיוב שלנו', ['{site}', 'על הסרטונים בערוץ היוטיוב שלנו חלים תנאי YouTube ומדיניות הפרטיות של Google.']],
      ['שיתוף ומכירה של מידע', ['אנחנו לא מוכרים, לא משכירים ולא משתפים מידע אישי. החברות החיצוניות היחידות המעורבות הן Google (Google Play, YouTube, Gmail, וב־' + n.wo + ' גם AdMob) ו־GitHub (אחסון האתר), כל אחת לפי מדיניות הפרטיות שלה.']],
      ['הזכויות שלכם', ['בהתאם למקום מגוריכם, ייתכן שיש לכם זכות לעיין במידע אישי, לתקן או למחוק אותו, או להתנגד לעיבוד שלו. האפליקציות שלנו לא מעבירות אלינו מידע אישי, ולכן בדרך כלל אין לנו מה להציג או למחוק; לגבי נתוני פרסום ב־' + n.wo + ' חלים הכלים של Google. לגבי הודעות ששלחתם לנו, פשוט בקשו ונמחק אותן.']],
      ['שינויים', ['אם המדיניות תשתנה, נעדכן את הדף הזה ואת התאריך שלמעלה. לעולם לא נתחיל לאסוף מידע אישי מילדים.']],
      ['יצירת קשר', ['DigiDaga Apps: ']]],
    footerLink: 'מדיניות פרטיות',
  }),
  es: (n) => ({
    title: 'Política de privacidad · DigiDaga Apps',
    desc: 'Cómo trata DigiDaga Apps la información en sus apps, en este sitio web y por correo. Nuestras apps para niños no recogen datos personales.',
    h1: 'Política de privacidad', sub: 'DigiDaga Apps: todas nuestras apps y este sitio web', updated: 'Última actualización:', summaryH: 'En resumen',
    summary: [
      `Nuestras apps para niños (${n.cx}, ${n.cs} y ${n.mk}) no recogen datos personales: sin cuentas, sin anuncios, sin analítica y sin rastreo.`,
      `${n.wo}, nuestro juego de puzles para mayores de 13 años, muestra anuncios de Google AdMob, que puede tratar datos del dispositivo como explica su propia política.`,
      'El progreso y los ajustes se quedan en tu dispositivo. No tenemos ningún servidor que los reciba.',
      'Las compras las gestiona Google Play. Nunca vemos los datos de pago.',
      'Nunca vendemos datos personales.'],
    appsH: 'La política de cada app',
    appsIntro: 'Esta página es la política general de DigiDaga Apps. Cada app tiene además su propia política de privacidad con los detalles de esa app; si hay diferencias, para esa app se aplica su propia política.',
    s: [
      ['Quiénes somos', ['DigiDaga Apps («nosotros») crea juegos para móviles pensados para familias. Esta política cubre nuestras apps, este sitio web, nuestro canal de YouTube y nuestro correo de soporte.']],
      ['Apps para niños', [
        `${n.cx}, ${n.cs} y ${n.mk} están hechas para niños pequeños. No tienen cuentas ni inicio de sesión y no recogen nombres, direcciones de correo, fotos, voz, ubicación, contactos, identificadores del dispositivo ni identificadores de publicidad. No contienen publicidad, analítica de terceros ni rastreo, y nunca usan el micrófono ni la cámara.`,
        'Las compras y los ajustes están detrás de un control parental, para que los niños no lleguen a ellos por accidente. Estas apps están diseñadas para cumplir la ley estadounidense de protección de la privacidad infantil en línea (COPPA), el RGPD con sus normas para menores, el Código de diseño adecuado a la edad del Reino Unido y la Política para familias de Google Play.']],
      ['Juegos para todos los públicos', [
        `${n.wo} está hecho para mayores de 13 años y no está dirigido a niños. Muestra anuncios de Google AdMob (un servicio de Google LLC), limitados a contenido apto para todos los públicos. Para mostrar y medir los anuncios, Google puede tratar el identificador de publicidad, la dirección IP e información del dispositivo y de la app. Donde la ley lo exige, Google pide el consentimiento antes de solicitar cualquier anuncio, y puedes cambiar tu elección en el juego. Estos datos los trata Google, no nosotros.`]],
      ['Lo que se queda en tu dispositivo', ['El progreso y los ajustes de los juegos se guardan en el propio dispositivo. Nosotros no podemos verlos, y al borrar la app o sus datos se eliminan. Si la copia de seguridad de Android está activada, el dispositivo puede guardar una copia en tu propia cuenta de Google.']],
      ['Compras', ['Las compras opcionales las procesa íntegramente Google Play (y el App Store de Apple si alguna app llega a iOS). Nunca vemos ni guardamos datos de pago, nombres ni direcciones de correo. Se les aplica la política de privacidad de Google: policies.google.com/privacy.']],
      ['Cuando nos escribes', ['Si nos escribes, recibimos tu dirección de correo y lo que incluyas en el mensaje. Los usamos solo para responderte, nunca los compartimos y borramos tus mensajes si nos lo pides. Nuestro buzón está alojado en Google (Gmail).']],
      ['Este sitio web y nuestro canal de YouTube', ['{site}', 'Los vídeos de nuestro canal de YouTube se rigen por las condiciones de YouTube y la política de privacidad de Google.']],
      ['Compartir y vender datos', ['No vendemos, alquilamos ni compartimos datos personales. Las únicas empresas externas que intervienen son Google (Google Play, YouTube, Gmail y, en ' + n.wo + ', AdMob) y GitHub (alojamiento del sitio web), cada una con su propia política de privacidad.']],
      ['Tus derechos', ['Según dónde vivas, puedes tener derecho a acceder a tus datos personales, rectificarlos o suprimirlos, o a oponerte a su tratamiento. Nuestras apps no nos dan datos personales, así que normalmente no hay nada que consultar ni borrar; para los datos de publicidad de ' + n.wo + ' se aplican las herramientas de Google. Si nos enviaste correos, pídenoslo y los borraremos.']],
      ['Cambios', ['Si esta política cambia, actualizaremos esta página y la fecha de arriba. Nunca empezaremos a recoger datos personales de niños.']],
      ['Contacto', ['DigiDaga Apps: ']]],
    footerLink: 'Política de privacidad',
  }),
  de: (n) => ({
    title: 'Datenschutzerklärung · DigiDaga Apps',
    desc: 'Wie DigiDaga Apps mit Informationen in seinen Apps, auf dieser Website und per E-Mail umgeht. Unsere Kinder-Apps erheben keine personenbezogenen Daten.',
    h1: 'Datenschutzerklärung', sub: 'DigiDaga Apps: alle unsere Apps und diese Website', updated: 'Zuletzt aktualisiert:', summaryH: 'Kurz gesagt',
    summary: [
      `Unsere Apps für Kinder (${n.cx}, ${n.cs} und ${n.mk}) erheben keine personenbezogenen Daten: keine Konten, keine Werbung, keine Analyse und kein Tracking.`,
      `${n.wo}, unser Puzzlespiel ab 13 Jahren, zeigt Werbung von Google AdMob, das Gerätedaten verarbeiten kann, wie die eigene Datenschutzerklärung des Spiels erklärt.`,
      'Fortschritt und Einstellungen bleiben auf deinem Gerät. Wir betreiben keinen Server, der sie empfängt.',
      'Käufe wickelt Google Play ab. Zahlungsdaten sehen wir nie.',
      'Wir verkaufen niemals personenbezogene Daten.'],
    appsH: 'Die Datenschutzerklärung jeder App',
    appsIntro: 'Diese Seite ist die allgemeine Datenschutzerklärung von DigiDaga Apps. Jede App hat außerdem eine eigene Datenschutzerklärung mit den Einzelheiten zu dieser App; weichen sie ab, gilt für die App ihre eigene Erklärung.',
    s: [
      ['Wer wir sind', ['DigiDaga Apps („wir“) entwickelt Handyspiele für Familien. Diese Erklärung gilt für unsere Apps, diese Website, unseren YouTube-Kanal und unsere Support-E-Mail.']],
      ['Apps für Kinder', [
        `${n.cx}, ${n.cs} und ${n.mk} sind für kleine Kinder gemacht. Sie haben keine Konten und keine Anmeldung und erheben keine Namen, E-Mail-Adressen, Fotos, Stimmaufnahmen, Standortdaten, Kontakte, Gerätekennungen oder Werbe-IDs. Sie enthalten keine Werbung, keine Analyse durch Dritte und kein Tracking und nutzen nie das Mikrofon oder die Kamera.`,
        'Käufe und Einstellungen liegen hinter einer Elternsperre, damit Kinder sie nicht aus Versehen erreichen. Diese Apps sind so gestaltet, dass sie das US-Kinderdatenschutzgesetz (COPPA), die DSGVO mit ihren Regeln für Kinder, den britischen Age Appropriate Design Code und die Familienrichtlinie von Google Play einhalten.']],
      ['Spiele für alle Altersgruppen', [
        `${n.wo} ist für Spielerinnen und Spieler ab 13 Jahren gemacht und richtet sich nicht an Kinder. Es zeigt Werbung von Google AdMob (einem Dienst der Google LLC), beschränkt auf Inhalte für alle Altersgruppen. Um Werbung auszuliefern und zu messen, kann Google die Werbe-ID, die IP-Adresse sowie Geräte- und App-Informationen verarbeiten. Wo das Gesetz es verlangt, fragt Google vor jeder Werbeanfrage nach der Einwilligung, und du kannst deine Wahl im Spiel ändern. Diese Daten verarbeitet Google, nicht wir.`]],
      ['Was auf deinem Gerät bleibt', ['Spielfortschritt und Einstellungen werden auf dem Gerät selbst gespeichert. Wir können sie nicht sehen, und wenn du die App oder ihre Daten löschst, sind sie weg. Ist die Android-Sicherung eingeschaltet, kann das Gerät eine Kopie in deinem eigenen Google-Konto speichern.']],
      ['Käufe', ['Optionale Käufe werden vollständig von Google Play abgewickelt (und vom Apple App Store, falls eine App auf iOS erscheint). Wir sehen oder speichern nie Zahlungsdaten, Namen oder E-Mail-Adressen. Für sie gilt die Datenschutzerklärung von Google: policies.google.com/privacy.']],
      ['Wenn du uns schreibst', ['Wenn du uns schreibst, erhalten wir deine E-Mail-Adresse und den Inhalt deiner Nachricht. Wir nutzen sie nur, um dir zu antworten, geben sie nie weiter und löschen deine Nachrichten auf Wunsch. Unser Postfach liegt bei Google (Gmail).']],
      ['Diese Website und unser YouTube-Kanal', ['{site}', 'Für die Videos auf unserem YouTube-Kanal gelten die Nutzungsbedingungen von YouTube und die Datenschutzerklärung von Google.']],
      ['Weitergabe und Verkauf von Daten', ['Wir verkaufen, vermieten oder teilen keine personenbezogenen Daten. Die einzigen beteiligten Unternehmen sind Google (Google Play, YouTube, Gmail und in ' + n.wo + ' AdMob) und GitHub (Hosting der Website), jeweils nach ihrer eigenen Datenschutzerklärung.']],
      ['Deine Rechte', ['Je nach Wohnort hast du möglicherweise das Recht auf Auskunft, Berichtigung oder Löschung personenbezogener Daten oder auf Widerspruch gegen ihre Verarbeitung. Unsere Apps geben uns keine personenbezogenen Daten, daher gibt es bei uns meist nichts einzusehen oder zu löschen; für Werbedaten in ' + n.wo + ' gelten die Werkzeuge von Google. E-Mails, die du uns geschickt hast, löschen wir auf Wunsch.']],
      ['Änderungen', ['Wenn sich diese Erklärung ändert, aktualisieren wir diese Seite und das Datum oben. Wir werden niemals beginnen, personenbezogene Daten von Kindern zu erheben.']],
      ['Kontakt', ['DigiDaga Apps: ']]],
    footerLink: 'Datenschutzerklärung',
  }),
  fr: (n) => ({
    title: 'Politique de confidentialité · DigiDaga Apps',
    desc: 'Comment DigiDaga Apps traite les informations dans ses applications, sur ce site et par e-mail. Nos applications pour enfants ne collectent aucune donnée personnelle.',
    h1: 'Politique de confidentialité', sub: 'DigiDaga Apps : toutes nos applications et ce site', updated: 'Dernière mise à jour :', summaryH: 'En bref',
    summary: [
      `Nos applications pour enfants (${n.cx}, ${n.cs} et ${n.mk}) ne collectent aucune donnée personnelle : pas de compte, pas de publicité, pas d’analyse et pas de pistage.`,
      `${n.wo}, notre jeu de réflexion pour les 13 ans et plus, affiche des publicités Google AdMob, qui peut traiter des données de l’appareil comme l’explique la politique du jeu.`,
      'La progression et les réglages restent sur votre appareil. Nous n’avons aucun serveur qui les reçoit.',
      'Les achats sont gérés par Google Play. Nous ne voyons jamais les données de paiement.',
      'Nous ne vendons jamais de données personnelles.'],
    appsH: 'La politique de chaque application',
    appsIntro: 'Cette page est la politique générale de DigiDaga Apps. Chaque application a aussi sa propre politique de confidentialité avec les détails qui la concernent ; en cas de différence, c’est la politique de l’application qui s’applique à celle-ci.',
    s: [
      ['Qui nous sommes', ['DigiDaga Apps (« nous ») crée des jeux mobiles pour les familles. Cette politique couvre nos applications, ce site, notre chaîne YouTube et notre adresse e-mail d’assistance.']],
      ['Applications pour enfants', [
        `${n.cx}, ${n.cs} et ${n.mk} sont conçues pour les jeunes enfants. Elles n’ont ni compte ni connexion et ne collectent ni noms, ni adresses e-mail, ni photos, ni voix, ni localisation, ni contacts, ni identifiants de l’appareil ou publicitaires. Elles ne contiennent aucune publicité, aucune analyse tierce et aucun pistage, et n’utilisent jamais le micro ni la caméra.`,
        'Les achats et les réglages sont protégés par un contrôle parental, pour que les enfants n’y accèdent pas par accident. Ces applications sont conçues pour respecter la loi américaine sur la protection de la vie privée des enfants en ligne (COPPA), le RGPD et ses règles pour les enfants, le code britannique de conception adaptée à l’âge et le règlement Familles de Google Play.']],
      ['Jeux tous publics', [
        `${n.wo} est conçu pour les 13 ans et plus et ne s’adresse pas aux enfants. Il affiche des publicités Google AdMob (un service de Google LLC), limitées aux contenus tous publics. Pour diffuser et mesurer les publicités, Google peut traiter l’identifiant publicitaire, l’adresse IP ainsi que des informations sur l’appareil et l’application. Là où la loi l’exige, Google demande le consentement avant toute demande de publicité, et vous pouvez modifier ce choix dans le jeu. Ces données sont traitées par Google, pas par nous.`]],
      ['Ce qui reste sur votre appareil', ['La progression et les réglages des jeux sont enregistrés sur l’appareil lui-même. Nous ne pouvons pas les voir, et supprimer l’application ou ses données les efface. Si la sauvegarde Android est activée, l’appareil peut en garder une copie dans votre propre compte Google.']],
      ['Achats', ['Les achats facultatifs sont entièrement traités par Google Play (et par l’App Store d’Apple si une application arrive sur iOS). Nous ne voyons ni ne conservons jamais de données de paiement, de noms ou d’adresses e-mail. La politique de confidentialité de Google s’y applique : policies.google.com/privacy.']],
      ['Quand vous nous écrivez', ['Si vous nous écrivez, nous recevons votre adresse e-mail et ce que vous mettez dans votre message. Nous les utilisons uniquement pour vous répondre, ne les partageons jamais et supprimons vos messages si vous le demandez. Notre messagerie est hébergée par Google (Gmail).']],
      ['Ce site et notre chaîne YouTube', ['{site}', 'Les vidéos de notre chaîne YouTube sont régies par les conditions de YouTube et la politique de confidentialité de Google.']],
      ['Partage et vente de données', ['Nous ne vendons, ne louons ni ne partageons aucune donnée personnelle. Les seules entreprises extérieures concernées sont Google (Google Play, YouTube, Gmail et, dans ' + n.wo + ', AdMob) et GitHub (hébergement du site), chacune selon sa propre politique de confidentialité.']],
      ['Vos droits', ['Selon l’endroit où vous vivez, vous pouvez avoir le droit d’accéder à vos données personnelles, de les rectifier ou de les supprimer, ou de vous opposer à leur traitement. Nos applications ne nous transmettent aucune donnée personnelle, il n’y a donc en général rien à consulter ni à supprimer chez nous ; pour les données publicitaires de ' + n.wo + ', ce sont les outils de Google qui s’appliquent. Pour les e-mails que vous nous avez envoyés, demandez-le et nous les supprimerons.']],
      ['Modifications', ['Si cette politique change, nous mettrons à jour cette page et la date ci-dessus. Nous ne commencerons jamais à collecter des données personnelles d’enfants.']],
      ['Contact', ['DigiDaga Apps : ']]],
    footerLink: 'Politique de confidentialité',
  }),
  pt: (n) => ({
    title: 'Política de privacidade · DigiDaga Apps',
    desc: 'Como a DigiDaga Apps trata as informações nos seus apps, neste site e por e-mail. Nossos apps para crianças não coletam dados pessoais.',
    h1: 'Política de privacidade', sub: 'DigiDaga Apps: todos os nossos apps e este site', updated: 'Última atualização:', summaryH: 'Em resumo',
    summary: [
      `Nossos apps para crianças (${n.cx}, ${n.cs} e ${n.mk}) não coletam dados pessoais: sem contas, sem anúncios, sem análises e sem rastreamento.`,
      `${n.wo}, nosso jogo de quebra-cabeça para maiores de 13 anos, mostra anúncios do Google AdMob, que pode tratar dados do dispositivo conforme explica a política do jogo.`,
      'O progresso e as configurações ficam no seu dispositivo. Não temos nenhum servidor que os receba.',
      'As compras são feitas pelo Google Play. Nunca vemos os dados de pagamento.',
      'Nunca vendemos dados pessoais.'],
    appsH: 'A política de cada app',
    appsIntro: 'Esta página é a política geral da DigiDaga Apps. Cada app também tem sua própria política de privacidade, com os detalhes daquele app; se houver diferença, vale para o app a sua própria política.',
    s: [
      ['Quem somos', ['A DigiDaga Apps (“nós”) cria jogos para celular pensados para famílias. Esta política cobre nossos apps, este site, nosso canal no YouTube e nosso e-mail de suporte.']],
      ['Apps para crianças', [
        `${n.cx}, ${n.cs} e ${n.mk} são feitos para crianças pequenas. Eles não têm contas nem login e não coletam nomes, endereços de e-mail, fotos, voz, localização, contatos, identificadores do dispositivo ou identificadores de publicidade. Não têm anúncios, análises de terceiros nem rastreamento, e nunca usam o microfone ou a câmera.`,
        'Compras e configurações ficam atrás de um controle para adultos, para que as crianças não cheguem a elas por acidente. Esses apps foram criados para cumprir a lei norte-americana de proteção da privacidade infantil on-line (COPPA), o GDPR com suas regras para crianças, o Código de design adequado à idade do Reino Unido e a Política para famílias do Google Play.']],
      ['Jogos para todos os públicos', [
        `${n.wo} é feito para maiores de 13 anos e não é direcionado a crianças. Ele mostra anúncios do Google AdMob (um serviço da Google LLC), limitados a conteúdo adequado para todos os públicos. Para exibir e medir os anúncios, o Google pode tratar o ID de publicidade, o endereço IP e informações do dispositivo e do app. Onde a lei exige, o Google pede consentimento antes de solicitar qualquer anúncio, e você pode mudar essa escolha no jogo. Esses dados são tratados pelo Google, não por nós.`]],
      ['O que fica no seu dispositivo', ['O progresso e as configurações dos jogos são salvos no próprio dispositivo. Nós não conseguimos vê-los, e apagar o app ou os dados dele os remove. Se o backup do Android estiver ativado, o dispositivo pode guardar uma cópia na sua própria conta Google.']],
      ['Compras', ['As compras opcionais são processadas inteiramente pelo Google Play (e pela App Store da Apple, se algum app chegar ao iOS). Nunca vemos nem guardamos dados de pagamento, nomes ou endereços de e-mail. A elas se aplica a política de privacidade do Google: policies.google.com/privacy.']],
      ['Quando você nos escreve', ['Se você nos escrever, recebemos o seu endereço de e-mail e o que você incluir na mensagem. Usamos essas informações só para responder, nunca as compartilhamos e apagamos suas mensagens se você pedir. Nossa caixa de e-mail é hospedada pelo Google (Gmail).']],
      ['Este site e nosso canal no YouTube', ['{site}', 'Os vídeos do nosso canal no YouTube seguem os termos do YouTube e a política de privacidade do Google.']],
      ['Compartilhamento e venda de dados', ['Não vendemos, alugamos nem compartilhamos dados pessoais. As únicas empresas externas envolvidas são o Google (Google Play, YouTube, Gmail e, em ' + n.wo + ', o AdMob) e o GitHub (hospedagem do site), cada uma com sua própria política de privacidade.']],
      ['Seus direitos', ['Dependendo de onde você mora, você pode ter o direito de acessar, corrigir ou excluir dados pessoais, ou de se opor ao seu tratamento. Nossos apps não nos passam dados pessoais, então normalmente não há nada para consultar ou apagar; para os dados de anúncios de ' + n.wo + ', valem as ferramentas do Google. Para e-mails que você nos enviou, é só pedir que nós os apagamos.']],
      ['Alterações', ['Se esta política mudar, atualizaremos esta página e a data acima. Nunca começaremos a coletar dados pessoais de crianças.']],
      ['Contato', ['DigiDaga Apps: ']]],
    footerLink: 'Política de privacidade',
  }),
  it: (n) => ({
    title: 'Informativa sulla privacy · DigiDaga Apps',
    desc: 'Come DigiDaga Apps tratta le informazioni nelle sue app, su questo sito e via e-mail. Le nostre app per bambini non raccolgono dati personali.',
    h1: 'Informativa sulla privacy', sub: 'DigiDaga Apps: tutte le nostre app e questo sito', updated: 'Ultimo aggiornamento:', summaryH: 'In breve',
    summary: [
      `Le nostre app per bambini (${n.cx}, ${n.cs} e ${n.mk}) non raccolgono dati personali: niente account, niente pubblicità, niente analisi e niente tracciamento.`,
      `${n.wo}, il nostro gioco rompicapo dai 13 anni in su, mostra annunci di Google AdMob, che può trattare dati del dispositivo come spiega l’informativa del gioco.`,
      'I progressi e le impostazioni restano sul tuo dispositivo. Non abbiamo alcun server che li riceva.',
      'Gli acquisti sono gestiti da Google Play. Non vediamo mai i dati di pagamento.',
      'Non vendiamo mai dati personali.'],
    appsH: 'L’informativa di ogni app',
    appsIntro: 'Questa pagina è l’informativa generale di DigiDaga Apps. Ogni app ha anche una propria informativa sulla privacy con i dettagli che la riguardano; se ci sono differenze, per quell’app vale la sua informativa.',
    s: [
      ['Chi siamo', ['DigiDaga Apps («noi») crea giochi per smartphone pensati per le famiglie. Questa informativa riguarda le nostre app, questo sito, il nostro canale YouTube e il nostro indirizzo e-mail di assistenza.']],
      ['App per bambini', [
        `${n.cx}, ${n.cs} e ${n.mk} sono fatte per bambini piccoli. Non hanno account né accesso e non raccolgono nomi, indirizzi e-mail, foto, voce, posizione, contatti, identificativi del dispositivo o identificativi pubblicitari. Non contengono pubblicità, analisi di terze parti né tracciamento, e non usano mai il microfono o la fotocamera.`,
        'Acquisti e impostazioni sono protetti da un controllo per adulti, così i bambini non ci arrivano per sbaglio. Queste app sono progettate per rispettare la legge statunitense sulla privacy dei minori online (COPPA), il GDPR con le sue regole per i minori, il codice britannico di progettazione adeguata all’età e le norme per le famiglie di Google Play.']],
      ['Giochi per tutti', [
        `${n.wo} è pensato per chi ha dai 13 anni in su e non è rivolto ai bambini. Mostra annunci di Google AdMob (un servizio di Google LLC), limitati a contenuti adatti a tutti. Per mostrare e misurare gli annunci, Google può trattare l’ID pubblicità, l’indirizzo IP e informazioni sul dispositivo e sull’app. Dove la legge lo richiede, Google chiede il consenso prima di richiedere qualsiasi annuncio, e puoi cambiare la scelta nel gioco. Questi dati sono trattati da Google, non da noi.`]],
      ['Cosa resta sul tuo dispositivo', ['I progressi e le impostazioni dei giochi sono salvati sul dispositivo stesso. Noi non possiamo vederli, e cancellando l’app o i suoi dati vengono eliminati. Se il backup di Android è attivo, il dispositivo può conservarne una copia nel tuo account Google.']],
      ['Acquisti', ['Gli acquisti facoltativi sono gestiti interamente da Google Play (e dall’App Store di Apple, se un’app arriverà su iOS). Non vediamo né conserviamo mai dati di pagamento, nomi o indirizzi e-mail. Si applica l’informativa sulla privacy di Google: policies.google.com/privacy.']],
      ['Quando ci scrivi', ['Se ci scrivi, riceviamo il tuo indirizzo e-mail e quello che inserisci nel messaggio. Li usiamo solo per risponderti, non li condividiamo mai e cancelliamo i tuoi messaggi se ce lo chiedi. La nostra casella di posta è ospitata da Google (Gmail).']],
      ['Questo sito e il nostro canale YouTube', ['{site}', 'I video del nostro canale YouTube sono regolati dai termini di YouTube e dall’informativa sulla privacy di Google.']],
      ['Condivisione e vendita dei dati', ['Non vendiamo, affittiamo né condividiamo dati personali. Le uniche aziende esterne coinvolte sono Google (Google Play, YouTube, Gmail e, in ' + n.wo + ', AdMob) e GitHub (hosting del sito), ciascuna con la propria informativa sulla privacy.']],
      ['I tuoi diritti', ['A seconda di dove vivi, potresti avere il diritto di accedere ai dati personali, correggerli o cancellarli, o di opporti al loro trattamento. Le nostre app non ci danno dati personali, quindi di solito non c’è nulla da consultare o cancellare; per i dati pubblicitari di ' + n.wo + ' valgono gli strumenti di Google. Per le e-mail che ci hai inviato, basta chiedere e le cancelleremo.']],
      ['Modifiche', ['Se questa informativa cambia, aggiorneremo questa pagina e la data qui sopra. Non inizieremo mai a raccogliere dati personali dei bambini.']],
      ['Contatti', ['DigiDaga Apps: ']]],
    footerLink: 'Informativa sulla privacy',
  }),
};

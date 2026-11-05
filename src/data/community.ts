/* Craftattack page (/craftattack/). Every fact on the page comes from the
   brief of 13 Oct 2026; nothing here is invented.

   Open points stay `null` in `facts` until Fabian supplies them. Wherever one
   is used the page shows a visible TODO marker instead, so nothing ships
   looking finished while it is not.

   Copy is keyed by language. German is the main language (`de`); an English
   version is a second object of the same `Copy` shape under `en`. Strings may contain inline HTML
   (<a>, <code>, <mark>) and are rendered with set:html. No dashes as
   punctuation in the copy (house style for this page). */

export const facts = {
  name: 'Craftattack' as string | null,
  address: 'craftattack.avocloud.net' as string | null,
  /** planned, not final */
  start: 'Fr. 23. Oktober 2026, 17 Uhr' as string | null,
  /** start instant for the countdown: 17:00 in Germany (CEST, UTC+2) */
  startAt: '2026-10-23T17:00:00+02:00',
  /** the three stages of the opening, 17:00 German time (CEST, UTC+2) */
  schedule: [
    { id: 'start', at: '2026-10-23T17:00:00+02:00', date: 'Fr. 23.10., 17 Uhr' },
    { id: 'nether', at: '2026-10-31T17:00:00+02:00', date: 'Sa. 31.10., 17 Uhr' },
    { id: 'end', at: '2026-11-07T17:00:00+01:00', date: 'Sa. 7.11., 17 Uhr' },
  ],
  bedrock: true as boolean | null,
  mapUrl: 'https://map.craftattack.avocloud.net' as string | null,
  version: '26.2',
  discord: '/discord/',
  /** Flip once every TODO is gone: drops noindex. Also remove the
      /craftattack/ line from the sitemap filter in astro.config.mjs. */
  launched: true,
  /** Discord channels, exactly as they are named on the server */
  ticketChannel: { name: '📯〢ticket', url: 'https://discord.com/channels/1303089030996426752/1303089032162447363' },
  helpChannel: { name: '❓〢help-desk', url: 'https://discord.com/channels/1303089030996426752/1303124233903276043' },
};

/** Visible placeholder for HTML strings. */
export const todo = (what: string) => `<mark class="todo">TODO: ${what}</mark>`;
/** Same, for plain-text contexts (meta tags, the wordmark). */
export const todoText = (what: string) => `TODO: ${what}`;

const addressHtml = facts.address ? `<code>${facts.address}</code>` : todo('server address');
const startHtml = facts.start ?? todo('start date');
/** A Discord channel: its exact name in the code frame, linked to the channel. */
const channel = (c: { name: string; url: string }) =>
  `<a class="mc-channel" href="${c.url}" target="_blank" rel="noopener"><code>${c.name}</code></a>`;
const bedrockHtml =
  facts.bedrock === null ? todo('Bedrock crossplay yes or no') : facts.bedrock ? 'Java und Bedrock' : 'nur Java';

type Row = { title: string; body: string };
/** `icon`: inner markup of a 24x24 Lucide icon (stroke, no fill) */
type Card = { title: string; body: string; icon: string };
type QA = { q: string; a: string };

const icons = {
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" x2="12" y1="19" y2="22"/>',
  map: '<path d="M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"/><path d="M15 5.764v15"/><path d="M9 3.236v15"/>',
  chat: '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  archive: '<rect width="20" height="5" x="2" y="3" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/>',
  package: '<path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z"/><path d="M12 22V12"/><path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7"/><path d="m7.5 4.27 9 5.15"/>',
  heartPulse: '<path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"/><path d="M3.22 12H9.5l.5-1 2 4.5 2-7 1.5 3.5h5.27"/>',
  swords: '<polyline points="14.5 17.5 3 6 3 3 6 3 17.5 14.5"/><line x1="13" x2="19" y1="19" y2="13"/><line x1="16" x2="20" y1="16" y2="20"/><line x1="19" x2="21" y1="21" y2="19"/><polyline points="14.5 6.5 18 3 21 3 21 6 17.5 9.5"/><line x1="5" x2="9" y1="14" y2="18"/><line x1="7" x2="4" y1="17" y2="20"/><line x1="3" x2="5" y1="19" y2="21"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/>',
  pin: '<path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  wind: '<path d="M12.8 19.6A2 2 0 1 0 14 16H2"/><path d="M17.5 8a2.5 2.5 0 1 1 2 4H2"/><path d="M9.8 4.4A2 2 0 1 1 11 8H2"/>',
  play: '<circle cx="12" cy="12" r="10"/><polygon points="10 8 16 12 10 16 10 8"/>',
  book: '<path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H19a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H6.5a1 1 0 0 1 0-5H20"/>',
};

export type Copy = {
  meta: { title: string; description: string; ogImageAlt: string };
  /** back link at the top of the join and rules pages */
  back: string;
  /** `#…` links are sections of the main page; CommunityApp prefixes them
      with /craftattack/ on the subpages */
  nav: { href: string; label: string }[];
  hero: {
    claim: string;
    stats: { n: string; l: string }[];
    join: string;
    discord: string;
    countdown: { label: string; d: string; h: string; m: string; s: string; live: string };
  };
  schedule: { label: string; headline: string; items: { id: string; title: string; body: string }[]; opens: string; inDays: string; today: string; open: string };
  about: { label: string; headline: string; body: string[]; glanceLabel: string; glance: Row[] };
  world: { label: string; title: string; body: string; rows: Row[] };
  gallery: { label: string; prev: string; next: string; slide: string; pause: string; play: string };
  /** two groups: the server's own plugin first, then the rest */
  features: { label: string; headline: string; groups: { title: string; cards: Card[] }[] };
  start: { label: string; headline: string; cards: (Card & { href: string; cta: string })[] };
  faq: { label: string; headline: string; items: QA[] };
  finale: { label: string; sub: string; start: string; join: string; discord: string };
  joinPage: {
    meta: { title: string; description: string };
    label: string;
    headline: string;
    intro: string;
    addressLabel: string;
    copy: string;
    copied: string;
    copyAria: string;
    editions: { id: string; title: string; note: string; steps: Row[] }[];
    voice: Row;
    help: Row;
    discord: string;
    rules: string;
  };
  rulesPage: {
    meta: { title: string; description: string };
    label: string;
    headline: string;
    intro: string;
    items: Row[];
    help: Row;
    note: string;
    join: string;
  };
};

const kickStep = {
  title: 'Beitreten und Code holen',
  body: 'Tritt dem Server bei. Du bist noch eingefroren und siehst im Chat, als Titel und in der Action-Bar deinen Code samt Link. Du wirst nicht rausgeworfen.',
};
const linkStep = {
  title: 'Im Discord verbinden',
  body: 'Klick auf den Link aus dem Chat oder gib im <a href="/discord/">Discord</a> <code>/mc link &lt;code&gt;</code> mit deinem Code ein. Melde dich bei Discord an.',
};
const confirmStep = {
  title: 'Bestätigen',
  body: 'Auf der Seite siehst du deinen Discord- und deinen Minecraft-Namen. Bestätige, dass beide zu dir gehören.',
};
const againStep = { title: 'Freigeschaltet', body: 'Du wirst sofort freigegeben und musst nicht neu beitreten. Willkommen auf Craftattack!' };

/* Für Spieler geschrieben, nicht für Admins: kurze Sätze, du-Form, was man
   auf dem Server machen kann. Keine Plugin- oder Technik-Namen, außer dort,
   wo Spieler selbst etwas installieren müssen (der Voice-Chat-Mod). */
const de: Copy = {
  meta: {
    title: `${facts.name ?? todoText('Servername')} · Kostenloser Community-Minecraft-Server | Avocloud.net`,
    description:
      'Ein entspannter, kostenloser Minecraft-Server für die AvoCloud-Community. Bauen, farmen, entdecken und zusammen Spaß haben. Java und Bedrock, ohne Bewerbung.',
    ogImageAlt: 'Fichtenwald mit goldenen Lärchen unter einer Klippe auf dem Craftattack-Server',
  },
  back: 'Zurück zu Craftattack',
  nav: [
    { href: '#about', label: 'Über' },
    { href: '#world', label: 'Welt' },
    { href: '#features', label: 'Features' },
    { href: '/craftattack/join/', label: 'Mitspielen' },
    { href: '/craftattack/rules/', label: 'Regeln' },
    { href: '#faq', label: 'FAQ' },
  ],
  hero: {
    claim: 'Ein entspannter Survival-Server zum Bauen, Farmen, Chillen und Lachen.',
    stats: [
      { n: 'Survival', l: 'Spielmodus' },
      { n: facts.version, l: 'Version' },
      { n: 'Voice', l: 'Chat' },
    ],
    join: 'So kommst du rein',
    discord: 'Discord',
    countdown: { label: 'Der Server startet in', d: 'Tage', h: 'Std', m: 'Min', s: 'Sek', live: 'Der Server ist online. Komm rein!' },
  },
  schedule: {
    label: 'Zeitplan',
    headline: 'Die Welt öffnet sich Stück für Stück.',
    items: [
      { id: 'start', title: 'Overworld', body: 'Der Server startet. Bauen, farmen, entdecken.' },
      { id: 'nether', title: 'Nether', body: 'Das Portal öffnet sich. Bring Vorräte mit.' },
      { id: 'end', title: 'End', body: 'Der Weg zum Enderdrachen ist frei.' },
    ],
    opens: 'Öffnet',
    inDays: 'in {n} Tagen',
    today: 'heute',
    open: 'Offen',
  },
  about: {
    label: 'Über den Server',
    headline: 'Hier triffst du die Community.',
    body: [
      'Auf Craftattack trifft sich die AvoCloud-Community. Bau dir ein Zuhause, leg Farmen an, geh auf Entdeckungstour oder quatsch einfach mit den anderen.',
      '<strong>Kein Wettbewerb, kein Streamer-Event, kein Druck.</strong> Du spielst in deinem Tempo.',
      'Wir starten klein mit etwa 10 bis 15 Leuten. Platz ist für viele mehr.',
    ],
    glanceLabel: 'Auf einen Blick',
    glance: [
      { title: 'Start', body: startHtml },
      { title: 'Nether', body: facts.schedule[1].date },
      { title: 'End', body: facts.schedule[2].date },
      { title: 'Spielbar auf', body: bedrockHtml },
      { title: 'Version', body: facts.version },
    ],
  },
  world: {
    label: 'Die Welt',
    title: 'Eine ganze Welt zum Entdecken.',
    body: 'Hohe Berge, tiefe Täler und wilde Wälder. Du startest auf der Spawn-Insel, das Festland ist gleich nebenan.',
    rows: [
      {
        title: 'Neue Landschaften',
        body: 'Die Welt steckt voller Gegenden, die es im normalen Minecraft nicht gibt. Du brauchst dafür keine Mods.',
      },
      {
        title: 'Start auf der Insel',
        body: 'Alle starten auf der Spawn-Insel. Das Festland ist nah, du kannst also gleich loslegen.',
      },
      {
        title: 'Die Welt bleibt',
        body: 'Kein Reset. Die Welt läuft mindestens 3 Monate. Danach stimmen wir gemeinsam ab, und falls sie je endet, weißt du es mindestens 4 Wochen vorher.',
      },
    ],
  },
  gallery: {
    label: 'Galerie',
    prev: 'Vorheriger Screenshot',
    next: 'Nächster Screenshot',
    slide: 'Screenshot',
    pause: 'Automatisches Weiterblättern anhalten',
    play: 'Automatisches Weiterblättern starten',
  },
  features: {
    label: 'Features',
    headline: 'Das erwartet dich.',
    groups: [
      {
        /* Craftattack's own plugin. Commands named only where a player
           types them. */
        title: 'Extra für Craftattack',
        cards: [
          {
            title: 'Deine Items bleiben',
            body: 'Wenn du stirbst, landet dein Inventar in einem Kopf an der Stelle, wo du gestorben bist. Mit <code>/death</code> findest du zurück.',
            icon: icons.package,
          },
          {
            title: 'Erste Hilfe',
            body: 'Wirst du niedergeschlagen, bist du nicht sofort tot. Andere Spieler können dich im Takt wiederbeleben.',
            icon: icons.heartPulse,
          },
          {
            title: 'PvP nur, wenn du willst',
            body: 'Niemand kann dich einfach so angreifen. Gekämpft wird nur, wenn du PvP selbst einschaltest.',
            icon: icons.swords,
          },
          {
            title: 'Clans',
            body: 'Spiel mit deinen Freunden als Clan, mit eigenem Chat und eigenem Tag vor dem Namen.',
            icon: icons.flag,
          },
          {
            title: 'Teleport zu Freunden',
            body: 'Schick eine Anfrage und teleportier dich zu deinen Freunden. Niemand wird ohne Zustimmung teleportiert. Mit <code>/spawn</code> geht es zurück zum Spawn.',
            icon: icons.pin,
          },
          {
            title: 'Elytra am Spawn',
            body: 'Vom Spawn aus kannst du direkt mit einer Elytra losgleiten und die Welt von oben sehen.',
            icon: icons.wind,
          },
        ],
      },
      {
        title: 'Außerdem dabei',
        cards: [
          {
            title: 'Voice-Chat',
            body: 'Red mit den Leuten in deiner Nähe, direkt im Spiel. Je näher ihr euch seid, desto lauter hört ihr euch. Dafür brauchst du den Mod Simple Voice Chat (nur Java).',
            icon: icons.mic,
          },
          {
            title: 'Live-Karte',
            body: `Schau dir die ganze Welt im Browser an, such dir einen Platz für deine Base und sieh zu, wie alles wächst. ${
              facts.mapUrl ? `<a href="${facts.mapUrl}" target="_blank" rel="noopener">Karte öffnen</a>` : todo('map URL')
            }`,
            icon: icons.map,
          },
          {
            title: 'Chat mit Discord',
            body: 'Der Chat im Spiel ist mit Discord verbunden. So kannst du mitreden, auch wenn du gerade nicht online bist.',
            icon: icons.chat,
          },
          {
            title: 'Hilfe, wenn was kaputtgeht',
            body: 'Jemand hat an deinem Bau herumgepfuscht? Mach ein Ticket auf, wir kümmern uns. Das meiste können wir wiederherstellen.',
            icon: icons.shield,
          },
          {
            title: 'Gemeinsam bauen',
            body: 'Stimm im Discord über das nächste große Gemeinschaftsprojekt ab. Dann bauen wir es zusammen.',
            icon: icons.users,
          },
          {
            title: 'Tägliche Backups',
            body: 'Die Welt wird jeden Tag gesichert. Es geht also nichts verloren.',
            icon: icons.archive,
          },
        ],
      },
    ],
  },
  start: {
    label: 'Los geht’s',
    headline: 'Bereit zum Spielen?',
    cards: [
      {
        title: 'So kommst du rein',
        body: 'Schritt für Schritt für Java und Bedrock. Keine Bewerbung, nur Discord verbinden.',
        icon: icons.play,
        href: '/craftattack/join/',
        cta: 'Zur Anleitung',
      },
      {
        title: 'Regeln',
        body: 'Acht einfache Regeln, damit sich alle wohlfühlen.',
        icon: icons.book,
        href: '/craftattack/rules/',
        cta: 'Regeln lesen',
      },
    ],
  },
  faq: {
    label: 'FAQ',
    headline: 'Häufige Fragen.',
    items: [
      { q: 'Kostet das etwas?', a: 'Nein. Craftattack ist kostenlos.' },
      {
        q: 'Was passiert, wenn ich sterbe?',
        a: 'Erst einmal nichts Schlimmes: Andere Spieler können dich wiederbeleben. Und falls nicht, liegt dein Inventar in einem Kopf an deiner Todesstelle. Mit <code>/death</code> findest du dorthin zurück.',
      },
      {
        q: 'Muss ich mich bewerben?',
        a: 'Nein. Server betreten, Konto im Discord verbinden, losspielen. Mehr dazu unter <a class="accent-link" href="/craftattack/join/">So kommst du rein</a>.',
      },
      {
        q: 'Brauche ich Mods?',
        a: 'Nein. Nur für den Voice-Chat brauchst du den Mod Simple Voice Chat (nur Java). Alles andere läuft mit dem normalen Spiel.',
      },
      {
        q: 'Kann ich mit Bedrock spielen?',
        a: 'Ja. Java- und Bedrock-Spieler spielen zusammen auf demselben Server. Den Voice-Chat gibt es nur auf Java.',
      },
      {
        q: 'Wie lange läuft der Server?',
        a: 'Mindestens 3 Monate. Danach entscheiden wir gemeinsam. Falls der Server endet, erfährst du es mindestens 4 Wochen vorher.',
      },
      {
        q: 'Wo kann ich Fragen stellen?',
        a: `Im Forum ${channel(facts.helpChannel)} auf unserem <a class="accent-link" href="/discord/">Discord</a>. Probleme mit anderen Spielern meldest du per Ticket in ${channel(facts.ticketChannel)}.`,
      },
      {
        q: 'Wer betreibt den Server?',
        a: 'AvoCloud. Du erreichst uns auf <a class="accent-link" href="/discord/">Discord</a>.',
      },
    ],
  },
  finale: {
    label: 'Wir sehen uns',
    sub: 'Java und Bedrock · Kostenlos · Ohne Bewerbung',
    start: `Start: ${startHtml}`,
    join: 'So kommst du rein',
    discord: 'Discord',
  },
  joinPage: {
    meta: {
      title: 'So kommst du rein · Craftattack | Avocloud.net',
      description:
        'So trittst du dem kostenlosen Minecraft-Server Craftattack bei, Schritt für Schritt für Java und Bedrock. Ohne Bewerbung.',
    },
    label: 'Mitspielen',
    headline: 'In vier Schritten dabei.',
    intro:
      'Kostenlos und offen für alle. Du brauchst Minecraft (Java oder Bedrock) und einen Discord-Account. Eine Bewerbung gibt es nicht.',
    addressLabel: 'Serveradresse',
    copy: 'Kopieren',
    copied: 'Kopiert',
    copyAria: 'Serveradresse kopieren',
    editions: [
      {
        id: 'java',
        title: 'Java Edition',
        note: `PC, Version ${facts.version}`,
        steps: [
          {
            title: 'Server hinzufügen',
            body: `Öffne Minecraft, klick auf <strong>Mehrspieler</strong> und dann auf <strong>Server hinzufügen</strong>. Gib als Adresse ${addressHtml} ein.`,
          },
          kickStep,
          linkStep,
          confirmStep,
          againStep,
        ],
      },
      {
        id: 'bedrock',
        title: 'Bedrock Edition',
        note: 'Windows, Handy und Tablet',
        steps: [
          {
            title: 'Server hinzufügen',
            body: `Öffne Minecraft, tipp auf <strong>Spielen</strong>, wechsle zum Tab <strong>Server</strong> und tipp auf <strong>Server hinzufügen</strong>. Gib als Adresse ${addressHtml} ein und lass den Port auf <code>19132</code>.`,
          },
          kickStep,
          linkStep,
          confirmStep,
          againStep,
        ],
      },
    ],
    voice: {
      title: 'Voice-Chat (nur Java)',
      body: 'Du willst im Spiel reden? Installier den Mod Simple Voice Chat für deine Minecraft-Version. <a class="accent-link" href="https://modrinth.com/plugin/simple-voice-chat" target="_blank" rel="noopener">Auf Modrinth herunterladen</a>',
    },
    help: {
      title: 'Kommst du nicht weiter?',
      body: `Frag in ${channel(facts.helpChannel)} auf unserem Discord, dann hilft dir jemand.`,
    },
    discord: 'Zum Discord',
    rules: 'Regeln lesen',
  },
  rulesPage: {
    meta: {
      title: 'Regeln · Craftattack | Avocloud.net',
      description: 'Acht einfache Regeln für den Minecraft-Server Craftattack, damit sich alle wohlfühlen.',
    },
    label: 'Regeln',
    headline: 'Fair spielen. Nett sein.',
    intro: 'Ein paar einfache Regeln, damit sich alle wohlfühlen. Der Rest ist gesunder Menschenverstand.',
    items: [
      {
        title: 'Sei nett',
        body: 'Behandle andere so, wie du selbst behandelt werden willst, im Spiel und auf Discord. Keine Beleidigungen, kein Hass, kein Mobbing, kein Spam.',
      },
      {
        title: 'Respektiere, was andere bauen',
        body: 'Bauten, Farmen und Kisten gehören dem, der sie gebaut hat. Mach nichts kaputt und nimm nichts, was dir nicht gehört.',
      },
      {
        title: 'Lass etwas Platz',
        body: 'Bau mit etwas Abstand zu anderen. Willst du direkt neben jemandem bauen, frag einfach vorher.',
      },
      {
        title: 'Kämpfen nur, wenn beide wollen',
        body: 'PvP gibt es nur, wenn beide es eingeschaltet haben. Lock niemanden in eine Falle, der nicht mitspielen will.',
      },
      {
        title: 'Bleib fair',
        body: 'Mods, die nur das Aussehen oder die Leistung verbessern, sind erlaubt. Cheats, X-Ray und das Ausnutzen von Bugs (zum Beispiel Duping) nicht. Bug gefunden? Sag uns Bescheid.',
      },
      {
        title: 'Halte die Welt schön',
        body: 'Pflanz Bäume nach, die du in der Nähe vom Spawn und von anderen Basen fällst. Lass keine schwebenden Baumkronen oder großen Krater zurück.',
      },
      {
        title: 'Schon den Server',
        body: 'Farmen jeder Größe sind willkommen. Bau nur nichts, was den Server absichtlich lahmlegt.',
      },
      {
        title: 'Keine Werbung',
        body: 'Keine Werbung für andere Server oder Discords. Schilder für deinen Shop im Spiel sind okay.',
      },
    ],
    help: {
      title: 'Ist etwas passiert?',
      body: `Mach ein Ticket in ${channel(facts.ticketChannel)} auf. Fragen gehören in ${channel(facts.helpChannel)}.`,
    },
    note: 'Das Team hat ein Auge auf alles. Wenn etwas kaputtgeht, können wir es meistens wiederherstellen.',
    join: 'So kommst du rein',
  },
};

/** Hauptsprache ist Deutsch. Eine englische Fassung wäre ein zweites Objekt
    derselben `Copy`-Form unter `en`. */
export const copy: Record<'de', Copy> = { de };

/** Carousel screenshots: public/assets/images/craftattack/ca-world-<n>.webp,
    plus a 720px ca-world-<n>-thumb.webp that phones load instead. Shown in
    this order. To add one, drop both files in and append a line. */
export const shots: { n: number; alt: string; cap: string }[] = [
  { n: 3, alt: 'Blick über einen Fichtenwald mit goldenen Lärchen auf eine helle Felsklippe mit Kirschbäumen', cap: 'Goldene Lärchen unter einer Klippe mit Kirschbäumen' },
  { n: 1, alt: 'Ein Geysir dampft aus einer heißen Quelle, umgeben von orangen und gelben Blöcken, dahinter Birken', cap: 'Ein Geysir in einer heißen Quelle' },
  { n: 2, alt: 'Eine hohe Spitze aus blauem Eis und Schnee über einem gefrorenen See', cap: 'Eisspitze über einem gefrorenen See' },
  { n: 5, alt: 'Grüner Hügel mit Felsen unter einem Kamm aus Fichten und goldenen Lärchen', cap: 'Wiese unter einem Fichtenkamm' },
  { n: 6, alt: 'Blick von einer Steinklippe in ein tiefes Tal voller Fichten und goldener Lärchen', cap: 'Ein bewaldetes Tal von oben' },
  { n: 7, alt: 'Ein See zwischen zwei Bäumen, mit blauen Eisspitzen im Wasser und einer hohen Felsnadel in der Ferne', cap: 'See mit Eisspitzen und Felsnadel' },
  { n: 4, alt: 'Abenddämmerung in einem Wald aus goldenen und dunkelgrünen Fichten mit Birkenstämmen', cap: 'Dämmerung im Wald' },
];

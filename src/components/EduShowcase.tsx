import { useRef, useState, type KeyboardEvent } from 'react';

/* ---------------------------------------------------------------------------
   EduShowcase — the product in a browser window, one tab per job.

   Replaces three stacked screenshot rows. A teacher wants to see the screen
   they will actually sit in front of, and which one is a choice: the window
   stays, the screen changes. All five images are in the DOM at once and
   cross-fade, so switching never waits on a network request (they are ~60 KB
   each and `loading="lazy"` does not fire inside <main>, see the note in
   edugrade/index.astro).

   The screenshots show the app's English interface; the app itself comes in
   German and English.
--------------------------------------------------------------------------- */
const TABS = [
  {
    id: 'klassen',
    tab: 'Klassen',
    shot: 'classes',
    title: 'Die Klassenliste steht in Minuten.',
    body: 'Klassen anlegen, Schüler einzeln eintragen oder als CSV-Liste importieren. Schuljahre laufen parallel, und Fächer haben je Schuljahr eigene Regeln, auch für die Anwesenheit.',
    chips: ['CSV-Import', 'Mehrere Schuljahre', 'Fächer je Schuljahr'],
    alt: 'EduGrade: Klassenliste mit Schülern, Semesternoten und Schnellaktionen',
  },
  {
    id: 'noten',
    tab: 'Noten',
    shot: 'grades',
    title: 'Eintragen. Der Durchschnitt rechnet sich selbst.',
    body: 'Noten mit Kategorien, Gewichtung und Plus/Minus erfassen. Pro Schüler sehen Sie Durchschnitt, Endnote, Trend, den Vergleich zum Klassenschnitt und den Notenverlauf über das Schuljahr, getrennt nach Semestern.',
    chips: ['Gewichtung', 'Plus/Minus', 'Notenverlauf', 'Tastenkürzel'],
    alt: 'EduGrade: Notenverlauf, Trend und Notenhistorie eines Schülers',
  },
  {
    id: 'anwesenheit',
    tab: 'Anwesenheit',
    shot: 'attendance',
    title: 'Fehlzeiten erfassen, Grenzen im Blick behalten.',
    body: 'Anwesenheit, Verspätungen und Abwesenheiten schnell festhalten. Unterschreitet jemand die Mindestpräsenz des Fachs, warnt EduGrade automatisch.',
    chips: ['Verspätungen', 'Abwesenheiten', 'Warnung bei Mindestpräsenz'],
    alt: 'EduGrade: Anwesenheit erfassen, mit Warnung bei Unterschreitung der Mindestpräsenz',
  },
  {
    id: 'zugang',
    tab: 'Schüler-Zugang',
    shot: 'share',
    title: 'Noten teilen, ohne Daten aus der Hand zu geben.',
    body: 'Für die Klasse entsteht ein zeitbegrenzter Zugangslink mit QR-Code. Jeder Schüler meldet sich mit einem persönlichen, sechsstelligen PIN an. Die PINs werden nur im Moment der Erstellung angezeigt.',
    chips: ['Link + QR-Code', '6-stelliger PIN', 'Zeitbegrenzt'],
    alt: 'EduGrade: Schüler-Zugang mit Zugangslink, QR-Code und persönlichen PINs',
  },
] as const;

const img = (n: string) => `/assets/images/edugrade/edugrade-${n}-dark.webp`;

export default function EduShowcase() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const cur = TABS[i];

  const onKey = (e: KeyboardEvent) => {
    const k = e.key;
    const next =
      k === 'ArrowDown' || k === 'ArrowRight' ? (i + 1) % TABS.length
      : k === 'ArrowUp' || k === 'ArrowLeft' ? (i + TABS.length - 1) % TABS.length
      : -1;
    if (next < 0) return;
    e.preventDefault();
    setI(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="edu-show">
      <div className="edu-show-tabs" role="tablist" aria-label="Bereiche von EduGrade" aria-orientation="vertical" onKeyDown={onKey}>
        {TABS.map((t, j) => (
          <button
            key={t.id}
            ref={(el) => { tabs.current[j] = el; }}
            type="button"
            role="tab"
            id={`show-tab-${t.id}`}
            aria-selected={i === j}
            aria-controls="show-panel"
            tabIndex={i === j ? 0 : -1}
            onClick={() => setI(j)}
          >
            <span className="edu-show-n">0{j + 1}</span>
            <span className="edu-show-t">{t.tab}</span>
          </button>
        ))}
      </div>

      <div className="edu-show-stage" role="tabpanel" id="show-panel" aria-labelledby={`show-tab-${cur.id}`}>
        <div className="edu-frame">
          <div className="edu-frame-bar" aria-hidden="true">
            <i /><i /><i />
            <span>edugrade.at</span>
          </div>
          <div className="edu-frame-view">
            {TABS.map((t, j) => (
              <img
                key={t.id}
                src={img(t.shot)}
                alt={j === i ? t.alt : ''}
                aria-hidden={j === i ? undefined : true}
                width={2547}
                height={1487}
                decoding="async"
                fetchPriority="low"
                className={j === i ? 'on' : undefined}
              />
            ))}
          </div>
        </div>

        <div className="edu-show-copy">
          <h3>{cur.title}</h3>
          <p>{cur.body}</p>
          <div className="chips">
            {cur.chips.map((c) => <span className="chip" key={c}>{c}</span>)}
          </div>
        </div>
      </div>
    </div>
  );
}

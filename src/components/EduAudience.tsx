import { useRef, useState, type KeyboardEvent } from 'react';

/* ---------------------------------------------------------------------------
   EduAudience — "Ich bin …". Three readers reach this page with three
   different questions: the teacher who will use it, the Schulleitung who has
   to approve it, and whoever answers for IT and data protection. One page
   section, one segmented control, each reader gets their own answer instead of
   scrolling past the other two's.

   Server-rendered with the first panel open, so without JS the first reader's
   answer is still there.
--------------------------------------------------------------------------- */
const WHO = [
  {
    id: 'lehrkraft',
    tab: 'Lehrkraft',
    heading: 'Weniger Rechnen, mehr Unterrichten.',
    points: [
      ['Noten in Sekunden', 'Note, Kategorie und Gewichtung eintragen. Durchschnitt, Endnote und Trend stehen sofort da.'],
      ['Fehlzeiten im Griff', 'Anwesenheit und Verspätungen erfassen. EduGrade warnt, wenn die Mindestpräsenz unterschritten wird.'],
      ['Schüler informieren sich selbst', 'Link, QR-Code und persönlicher PIN verteilen. Rückfragen zur Note erübrigen sich.'],
      ['Gespräche vorbereiten', 'PDF-Bericht pro Schüler oder Klasse, oder direkt drucken.'],
    ],
  },
  {
    id: 'schulleitung',
    tab: 'Schulleitung',
    heading: 'Eine Lösung, die niemanden aufhält.',
    points: [
      ['Keine Einführung nötig', 'EduGrade läuft im Browser. Es gibt nichts zu installieren und nichts auszurollen, und ein Tutorial begleitet den ersten Login.'],
      ['Für die ganze Schule', 'Neben persönlichen Accounts gibt es Organisations-Accounts für Schulen und Bildungseinrichtungen.'],
      ['Ein Ansprechpartner', 'Schullizenz direkt bei uns, ohne Ticket-System und ohne Zwischenhändler.'],
      ['Aus Österreich', 'Entwickelt und betrieben von Avocloud.net in Österreich. Keine Werbung.'],
    ],
  },
  {
    id: 'it',
    tab: 'IT & Datenschutz',
    heading: 'Wenig, was Sie betreuen müssen.',
    points: [
      ['Kein Server an der Schule', 'Keine Installation, keine Wartung, keine Updates, die Sie einspielen müssen.'],
      ['Verschlüsselt, Zero-Knowledge', 'Alle Daten sind mit AES-256-GCM verschlüsselt. Auch wir können sie nicht lesen.'],
      ['Kontrollierte Freigabe', 'Der Schüler-Zugang ist zeitbegrenzt und läuft über persönliche, sechsstellige PINs.'],
      ['Daten gehören Ihnen', 'Backup als .edugrade-Datei, Berichte als PDF. Fragen zur Auftragsverarbeitung beantworten wir direkt.'],
    ],
  },
] as const;

export default function EduAudience() {
  const [i, setI] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent) => {
    const next = e.key === 'ArrowRight' ? (i + 1) % WHO.length : e.key === 'ArrowLeft' ? (i + WHO.length - 1) % WHO.length : -1;
    if (next < 0) return;
    e.preventDefault();
    setI(next);
    tabs.current[next]?.focus();
  };

  const w = WHO[i];

  return (
    <div className="edu-aud">
      <div className="edu-aud-tabs" role="tablist" aria-label="Ich bin" onKeyDown={onKey}>
        {WHO.map((x, j) => (
          <button
            key={x.id}
            ref={(el) => { tabs.current[j] = el; }}
            type="button"
            role="tab"
            id={`aud-tab-${x.id}`}
            aria-selected={i === j}
            aria-controls="aud-panel"
            tabIndex={i === j ? 0 : -1}
            onClick={() => setI(j)}
          >
            {x.tab}
          </button>
        ))}
      </div>

      <div className="edu-aud-panel" role="tabpanel" id="aud-panel" aria-labelledby={`aud-tab-${w.id}`} key={w.id}>
        <h3>{w.heading}</h3>
        <ul>
          {w.points.map(([t, b]) => (
            <li key={t}>
              <strong>{t}</strong>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

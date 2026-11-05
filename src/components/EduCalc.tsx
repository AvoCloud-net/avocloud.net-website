import { useState } from 'react';

/* ---------------------------------------------------------------------------
   EduCalc — the weighted average, tried instead of described.

   EduGrade's pitch to a teacher is "the average calculates itself". A sentence
   says that; a row of buttons the visitor can press shows it. The categories
   and weights are the kind a teacher sets up (the product lets you choose
   categories and weights freely), the scale is the Austrian 1–5.

   Deliberately a demo, not a copy of the product's maths: it is labelled as an
   example, and does not claim to reproduce EduGrade's rounding rules.
--------------------------------------------------------------------------- */
type Row = { name: string; grade: number; weight: number };

const NAMES = ['', 'Sehr gut', 'Gut', 'Befriedigend', 'Genügend', 'Nicht genügend'];

const START: Row[] = [
  { name: 'Schularbeiten', grade: 2, weight: 50 },
  { name: 'Tests', grade: 3, weight: 30 },
  { name: 'Mitarbeit', grade: 2, weight: 20 },
];

const fmt = (n: number) => n.toFixed(2).replace('.', ',');

export default function EduCalc() {
  const [rows, setRows] = useState<Row[]>(START);

  const total = rows.reduce((s, r) => s + r.weight, 0);
  const avg = total > 0 ? rows.reduce((s, r) => s + r.grade * r.weight, 0) / total : 0;
  const final = Math.min(5, Math.max(1, Math.round(avg)));

  const set = (i: number, patch: Partial<Row>) =>
    setRows((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));

  return (
    <div className="edu-calc">
      <div className="edu-calc-rows">
        {rows.map((r, i) => (
          <div className="edu-calc-row" key={r.name}>
            <div className="edu-calc-name">
              <strong>{r.name}</strong>
              <span>{NAMES[r.grade]}</span>
            </div>

            <div className="edu-calc-grades" role="group" aria-label={`Note für ${r.name}`}>
              {[1, 2, 3, 4, 5].map((g) => (
                <button
                  key={g}
                  type="button"
                  className="edu-calc-g"
                  aria-pressed={r.grade === g}
                  aria-label={`${g}, ${NAMES[g]}`}
                  onClick={() => set(i, { grade: g })}
                >
                  {g}
                </button>
              ))}
            </div>

            <label className="edu-calc-weight">
              <span>Gewicht</span>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={r.weight}
                aria-label={`Gewichtung ${r.name} in Prozent`}
                onChange={(e) => set(i, { weight: Number(e.target.value) })}
              />
              <output>{r.weight}%</output>
            </label>
          </div>
        ))}
      </div>

      <div className="edu-calc-result" aria-live="polite">
        <div>
          <span className="edu-calc-k">Durchschnitt</span>
          <span className="edu-calc-avg">{total > 0 ? fmt(avg) : '–'}</span>
        </div>
        <div>
          <span className="edu-calc-k">Endnote</span>
          <span className="edu-calc-final">
            {total > 0 ? final : '–'}
            {total > 0 && <small>{NAMES[final]}</small>}
          </span>
        </div>
        {/* the scale: where the average sits between 1 and 5 */}
        <div className="edu-calc-scale" aria-hidden="true">
          <span className="edu-calc-pin" style={{ left: `${total > 0 ? ((avg - 1) / 4) * 100 : 0}%` }} />
          {[1, 2, 3, 4, 5].map((g) => (
            <span key={g}>{g}</span>
          ))}
        </div>
      </div>

      <p className="edu-calc-note">
        Beispielrechnung. In EduGrade legen Sie Kategorien und Gewichtungen selbst fest.
      </p>
    </div>
  );
}

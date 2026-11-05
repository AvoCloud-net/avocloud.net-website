import { useEffect, useState } from 'react';

type Copy = { label: string; d: string; h: string; m: string; s: string; live: string };

/* Launch timer. Renders nothing until mounted so the server HTML never shows
   a stale number, and the visible digits are aria-hidden: a screen reader gets
   one sentence that updates once a minute instead of a tick every second. */
export function Countdown({ to, copy }: { to: string; copy: Copy }) {
  const target = new Date(to).getTime();
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null) return <div className="mc-count" aria-hidden="true" style={{ minHeight: '5.5rem' }} />;

  const left = Math.max(0, target - now);
  if (left === 0) return <p className="mc-count-live">{copy.live}</p>;

  const sec = Math.floor(left / 1000);
  const parts = [
    { n: Math.floor(sec / 86400), l: copy.d },
    { n: Math.floor((sec % 86400) / 3600), l: copy.h },
    { n: Math.floor((sec % 3600) / 60), l: copy.m },
    { n: sec % 60, l: copy.s },
  ];
  const spoken = `${copy.label} ${parts[0].n} ${copy.d}, ${parts[1].n} ${copy.h}, ${parts[2].n} ${copy.m}`;

  return (
    <div className="mc-count">
      <span className="mc-count-label">{copy.label}</span>
      <span className="sr-only" role="timer" aria-live="off">{spoken}</span>
      <div className="mc-count-row" aria-hidden="true">
        {parts.map((p) => (
          <div className="mc-tile glass" key={p.l}>
            <span className="n">{String(p.n).padStart(2, '0')}</span>
            <span className="u">{p.l}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

type Sched = { label: string; headline: string; items: { id: string; title: string; body: string }[]; opens: string; inDays: string; today: string; open: string };

/* The three opening stages. The status line is filled in on the client only,
   so the static HTML never claims a stale "in N days". */
export function Schedule({ stages, copy }: { stages: { id: string; at: string; date: string }[]; copy: Sched }) {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 60000);
    return () => clearInterval(id);
  }, []);

  const status = (at: string) => {
    if (now === null) return '\u00a0';
    const ms = new Date(at).getTime() - now;
    if (ms <= 0) return copy.open;
    const days = Math.ceil(ms / 86400000);
    return days <= 1 ? copy.today : copy.inDays.replace('{n}', String(days));
  };

  return (
    <ol className="mc-sched">
      {copy.items.map((it, i) => {
        const st = stages.find((x) => x.id === it.id)!;
        const open = now !== null && new Date(st.at).getTime() <= now;
        return (
          <li className={`mc-stage glass${open ? ' is-open' : ''}`} key={it.id}>
            <span className="mc-stage-n">{String(i + 1).padStart(2, '0')}</span>
            <h3>{it.title}</h3>
            <p className="mc-stage-date">{st.date}</p>
            <p className="mc-stage-body">{it.body}</p>
            <span className="mc-stage-status">{status(st.at)}</span>
          </li>
        );
      })}
    </ol>
  );
}

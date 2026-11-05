import type { ReactNode } from "react";
import { useRef } from "react";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";
import { useLang } from "@/hooks/useLang";
import { Nav, Footer } from "./Site";
import { useSlotMotion } from "./slot-motion";
import { Btn } from "./Btn";
import { HeroShell } from "./HeroShell";

const LaunchIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </svg>
);

const MailIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </svg>
);

export const APP_STORE_URL = "https://apps.apple.com/at/app/edugrade/id6823955905";

export const AppStoreBadge = () => (
  <a className="appstore-badge" href={APP_STORE_URL} target="_blank" rel="noopener">
    <img src="/assets/images/edugrade/app-store-badge-de.svg" alt="Laden im App Store" height={44} />
  </a>
);

/* `.mc-theme .edu-theme` on <main>: the same scoped-accent mechanism the
   Craftattack page uses (human voice instead of terminal-isms, own accent),
   with the accent swapped to chalkboard green in global.css. It stops at
   <main>, so the nav logo and the footer wordmark keep the brand coral.

   Nav + Hero + Footer as one React root — same shape as BaxiApp/EntreeApp,
   and for the same reason (the Wordmark reveal needs to share a gsap context
   with Shell). See BaxiApp.tsx.

   Replaces public/edugrade/index.html, a standalone 2183-line page that pulled
   Tailwind off a CDN at runtime and linked assets/css/main.css and
   assets/js/theme.js — neither of which exists, so its own stylesheet and its
   theme toggle 404'd in production. */
export default function EduGradeApp({ children }: { children: ReactNode }) {
  useSmoothScroll();
  const slot = useRef<HTMLElement>(null);
  useSlotMotion(slot);
  const { lang, t, toggle } = useLang();

  return (
    <>
      <Nav active="" t={t} lang={lang} toggle={toggle} base="/" />

      <main id="main" className="mc-theme edu-theme" tabIndex={-1} ref={slot}>
        <HeroShell
          id="hero"
          word="EDUGRADE"
          coralFrom={3}
          tone="#2f6a50"
          round={new Set()}
          kicker="Notenverwaltung für Lehrkräfte und Schulen"
          claim="Noten, Anwesenheit und Berichte. Ohne Zettelwirtschaft."
          stats={
            <>
              <div className="stat">
                <span className="n">0</span>
                <span className="l">Installation</span>
              </div>
              <div className="stat">
                <span className="n">AES-256</span>
                <span className="l">verschlüsselt</span>
              </div>
              <div className="stat">
                <span className="n">AT</span>
                <span className="l">Entwickelt in</span>
              </div>
            </>
          }
          links={
            <>
              <Btn href="mailto:support@avocloud.net?subject=EduGrade%20Schullizenz" icon={<MailIcon />} primary>
                Schullizenz anfragen
              </Btn>
              <Btn href="https://edugrade.at" rel="noreferrer" icon={<LaunchIcon />}>
                EduGrade öffnen
              </Btn>
              <AppStoreBadge />
            </>
          }
          footnote={
            <>
              <span className="chip">Für Lehrkräfte</span>
              <span className="chip">Für Schulen</span>
              <span className="chip">Im Browser</span>
              <span className="chip">Zero-Knowledge</span>
            </>
          }
        />

        {children}
      </main>
      <Footer t={t} />
    </>
  );
}

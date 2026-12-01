import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../motion/smooth';

export const INTRO_DONE = 'bally:intro-done';
let introDone = false;
export const isIntroDone = () => introDone;
const markDone = () => {
  introDone = true;
  window.dispatchEvent(new Event(INTRO_DONE));
};
const KEY = 'bally-intro-seen';

function alreadySeen() {
  try {
    return sessionStorage.getItem(KEY) === '1';
  } catch {
    return false;
  }
}

/** Écran d'ouverture : le logotype se dévoile, puis un rideau se lève sur le hero. Une fois par session. */
export function Preloader() {
  const skip = prefersReducedMotion() || alreadySeen();
  const [stage, setStage] = useState<'in' | 'out' | 'gone'>(skip ? 'gone' : 'in');

  useEffect(() => {
    if (skip) {
      markDone();
      return;
    }
    document.documentElement.classList.add('is-intro');
    const t1 = window.setTimeout(() => {
      setStage('out');
      markDone();
    }, 1900);
    const t2 = window.setTimeout(() => {
      setStage('gone');
      document.documentElement.classList.remove('is-intro');
      try {
        sessionStorage.setItem(KEY, '1');
      } catch {
        /* rien */
      }
    }, 3000);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      document.documentElement.classList.remove('is-intro');
    };
  }, [skip]);

  if (stage === 'gone') return null;
  return (
    <div className={`preloader is-${stage}`} aria-hidden="true">
      <div className="preloader__inner">
        <p className="preloader__brand">
          <span className="preloader__word">
            <span>Bally</span>
          </span>
          <span className="preloader__word preloader__word--italic">
            <span>Glamour</span>
          </span>
        </p>
        <span className="preloader__line" />
        <p className="preloader__caption">Bijoux dorés · Sénégal</p>
      </div>
    </div>
  );
}

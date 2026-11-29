import { useEffect, useRef, useState } from 'react';
import { site } from '../../data/site';

// Intro screen: the logo slides up, a red line draws underneath, then the whole screen lifts away.
// Calls onDone() when it is gone.
export default function Preloader({ onDone }) {
  const [phase, setPhase] = useState('in'); // 'in' -> 'out' -> 'done'
  const [go, setGo] = useState(false);
  const done = useRef(onDone);
  done.current = onDone;

  useEffect(() => {
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => setGo(true)));
    // The page is locked while the intro plays. It MUST be unlocked as soon as the intro ends:
    // this component is not always unmounted afterwards, so relying on the cleanup alone
    // would leave the page unscrollable.
    const prev = document.body.style.overflow;
    const unlock = () => {
      document.body.style.overflow = prev;
    };
    document.body.style.overflow = 'hidden';

    const toOut = setTimeout(() => setPhase('out'), reduce ? 0 : 2200);
    const toDone = setTimeout(
      () => {
        unlock();
        setPhase('done');
        done.current?.();
      },
      reduce ? 50 : 3000,
    );
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(toOut);
      clearTimeout(toDone);
      unlock();
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-[60] overflow-hidden bg-navy transition-transform duration-[800ms] ease-in-out"
      style={{ transform: phase === 'out' ? 'translateY(-100%)' : 'translateY(0)' }}
    >
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-8">
        <div className="overflow-hidden">
          <img
            alt=""
            src="/images/logo-white.png"
            width="750"
            height="239"
            className="w-[240px] sm:w-[320px]"
            style={{
              opacity: go ? 1 : 0,
              transform: go ? 'translateY(0)' : 'translateY(100%)',
              transition: 'transform 800ms cubic-bezier(.2,.8,.2,1), opacity 500ms ease',
              transitionDelay: '0.2s',
            }}
          />
        </div>
        <div className="h-[3px] w-[120px] overflow-hidden bg-white/10">
          <div
            className="h-full w-full origin-left bg-flag"
            style={{
              transform: go ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'transform 1200ms cubic-bezier(.2,.8,.2,1)',
              transitionDelay: '0.7s',
            }}
          />
        </div>
        <span className="sr-only">{site.name}</span>
      </div>
    </div>
  );
}

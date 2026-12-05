import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { banners, hero } from '../../data/home';
import { site } from '../../data/site';
import { prefersReducedMotion } from '../../hooks/useInView';
import { Arrow } from '../Icons';

const AUTOPLAY_MS = 5000;

export default function Hero({ ready }) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    if (!ready) return;
    const t = setTimeout(() => setShown(true), 80);
    return () => clearTimeout(t);
  }, [ready]);

  // Banners advance by themselves until the visitor hovers, focuses or uses the controls.
  useEffect(() => {
    if (paused || prefersReducedMotion()) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % count), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [step, paused]);

  const count = banners.length;
  const go = (n) => setStep((n + count) % count);
  const animate = !paused && !prefersReducedMotion();

  const line = (text, i) => (
    <div key={i} className="relative overflow-hidden" style={{ padding: '0.12em 0', margin: '-0.12em 0' }}>
      <div
        className="leading-[1.1] transition-[transform,opacity] duration-[800ms] ease-out"
        style={{
          opacity: shown ? 1 : 0,
          transform: shown ? 'none' : 'translateY(110%)',
          transitionDelay: `${0.15 + i * 0.12}s`,
        }}
      >
        {text}
      </div>
    </div>
  );

  return (
    <section id="giris" className="bg-navy pb-24 pt-28 lg:pb-16 lg:pt-36">
      <div className="container mx-auto space-y-14 px-6">
        <div className="space-y-10 lg:grid lg:grid-cols-12 lg:items-end lg:gap-8 lg:space-y-0">
          <div className="space-y-6 lg:col-span-8">
            <p className="font-medium text-white/70 lg:text-xl">{hero.eyebrow}</p>
            <h1 className="text-[clamp(1.9rem,8.8vw,3rem)] font-medium text-white lg:text-7xl xl:text-8xl">
              {hero.lines.map(line)}
            </h1>
          </div>
          <p className="text-white/70 lg:col-span-4 lg:text-lg xl:text-xl">{hero.paragraph}</p>
        </div>

        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Duyurular"
          className="relative"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative aspect-[2/1] overflow-hidden rounded-3xl bg-white sm:aspect-[1920/600]">
            {banners.map((b, i) => {
              const img = (
                <img
                  src={b.src}
                  alt={b.alt}
                  width="1920"
                  height="600"
                  loading={i === 0 ? 'eager' : 'lazy'}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: b.pos }}
                />
              );
              return (
                <div
                  key={b.src}
                  aria-hidden={i !== step}
                  className={`absolute inset-0 transition-opacity duration-700 ${i === step ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
                >
                  {b.to ? (
                    <Link to={b.to} tabIndex={i === step ? 0 : -1} className="block h-full w-full">
                      {img}
                    </Link>
                  ) : (
                    img
                  )}
                </div>
              );
            })}
          </div>

          {[
            { dir: -1, label: 'Önceki duyuru', pos: 'left-3 sm:left-5 lg:left-8', icon: 'rotate-180' },
            { dir: 1, label: 'Sonraki duyuru', pos: 'right-3 sm:right-5 lg:right-8', icon: '' },
          ].map((a) => (
            <button
              key={a.dir}
              type="button"
              onClick={() => go(step + a.dir)}
              aria-label={a.label}
              className={`group absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-flag shadow-xl shadow-black/30 ring-4 ring-white/30 transition-all duration-300 hover:scale-110 hover:bg-flag hover:text-white hover:ring-flag/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:h-14 sm:w-14 lg:h-16 lg:w-16 ${a.pos}`}
            >
              <Arrow
                className={`h-4 w-4 fill-current transition-transform duration-300 sm:h-5 sm:w-5 lg:h-6 lg:w-6 ${a.icon} ${a.dir > 0 ? 'group-hover:translate-x-0.5' : 'group-hover:-translate-x-0.5'}`}
              />
            </button>
          ))}

          <Link
            to={site.levelTest.to}
            className="absolute -bottom-[72px] right-4 z-10 transition-transform hover:scale-105 sm:-bottom-12 lg:-bottom-14 lg:right-12"
          >
            <span className="relative flex h-[100px] w-[100px] items-center justify-center rounded-full bg-flag p-3 text-center text-sm font-medium leading-tight text-white shadow-xl shadow-black/30 sm:h-[124px] sm:w-[124px] sm:p-4 sm:text-base lg:h-[140px] lg:w-[140px] lg:text-lg">
              {hero.bubble}
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-3" role="group" aria-label="Duyuru seçimi">
          <style>{'@keyframes hero-fill{from{transform:scaleX(0)}to{transform:scaleX(1)}}'}</style>
          <span
            className="mr-1 min-w-[3.5rem] text-sm font-medium tabular-nums text-white/80 lg:text-base"
            aria-live="off"
          >
            {String(step + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          {banners.map((b, i) => (
            <button
              key={b.src}
              type="button"
              onClick={() => go(i)}
              aria-label={`${i + 1}. duyuruya git`}
              aria-current={i === step}
              className={`relative h-2.5 overflow-hidden rounded-full bg-white/30 transition-all duration-300 hover:bg-white/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${i === step ? 'w-14 lg:w-20' : 'w-2.5'}`}
            >
              {i === step && (
                <span
                  key={`${step}-${animate}`}
                  className="absolute inset-0 origin-left rounded-full bg-flag"
                  style={
                    prefersReducedMotion()
                      ? undefined
                      : animate
                        ? { animation: `hero-fill ${AUTOPLAY_MS}ms linear forwards` }
                        : { transform: 'scaleX(1)' }
                  }
                />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

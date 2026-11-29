import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { banners, hero } from '../../data/home';
import { site } from '../../data/site';
import { prefersReducedMotion } from '../../hooks/useInView';
import StepControl from '../ui/StepControl';

const AUTOPLAY_MS = 6000;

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
    const t = setTimeout(() => setStep((s) => (s + 1) % banners.length), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [step, paused]);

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

          <Link
            to={site.levelTest.to}
            className="absolute -bottom-[72px] right-4 z-10 transition-transform hover:scale-105 sm:-bottom-12 lg:-bottom-14 lg:right-12"
          >
            <span className="relative flex h-[100px] w-[100px] items-center justify-center rounded-full bg-flag p-3 text-center text-sm font-medium leading-tight text-white shadow-xl shadow-black/30 sm:h-[124px] sm:w-[124px] sm:p-4 sm:text-base lg:h-[140px] lg:w-[140px] lg:text-lg">
              {hero.bubble}
            </span>
          </Link>
        </div>

        <StepControl
          count={banners.length}
          index={step}
          onChange={setStep}
          label="Duyuru kaydırıcısı"
          className="!w-[177px]"
        />
      </div>
    </section>
  );
}

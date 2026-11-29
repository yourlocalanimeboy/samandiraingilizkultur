import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { whyImages } from '../../data/home';
import { whyUs } from '../../data/whyUs';
import { Arrow } from '../Icons';
import SplitText from '../ui/SplitText';
import StepControl from '../ui/StepControl';

const pad = (n) => String(n).padStart(2, '0');

// Left: a stack of photos that peel away. Right: the reasons slide sideways. Both follow `index`.
export default function WhyUsSlider() {
  const [index, setIndex] = useState(0);
  const items = whyUs.reasons;
  const count = items.length;
  const touchX = useRef(null);
  const go = (i) => setIndex(Math.min(count - 1, Math.max(0, i)));

  const onTouchStart = (e) => (touchX.current = e.touches[0].clientX);
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <section id="neden-biz" className="bg-paper pb-24 pt-32">
      <div className="container mx-auto space-y-16 px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SplitText text={whyUs.heading} className="text-3xl font-medium text-navy lg:text-5xl" />
          <Link
            to="/neden-biz"
            className="inline-flex items-center gap-3 self-start font-medium text-navy underline-offset-4 hover:underline lg:self-auto lg:text-xl"
          >
            Tümünü gör
            <Arrow className="h-3 w-3 fill-navy" />
          </Link>
        </div>

        <div>
          <div className="mb-12 flex select-none items-center lg:mb-[180px] lg:space-x-16">
            {/* Photo stack (desktop only) */}
            <div
              aria-hidden="true"
              className="pointer-events-none relative z-10 hidden h-full w-full max-w-[480px] flex-shrink-0 items-center justify-center lg:flex"
              style={{ perspective: 800 }}
            >
              <div className="relative aspect-square w-full">
                {items.map((_, k) => {
                  const p = k - index; // 0 = front card, 1.. = behind, <0 = already flipped away
                  if (p < -1 || p > 4) return null;
                  const gone = p < 0;
                  return (
                    <div
                      key={k}
                      className="absolute left-0 h-full w-full rounded-3xl bg-navy bg-cover bg-center transition-[transform,opacity,top] duration-700 ease-out"
                      style={{
                        backgroundImage: `url(${whyImages[k % whyImages.length]})`,
                        zIndex: 5 - Math.max(p, 0),
                        top: gone ? 180 : 150 - 30 * p,
                        opacity: gone ? 0 : 1,
                        transform: gone ? 'translateZ(60px)' : `translateZ(${-50 * p}px)`,
                      }}
                    />
                  );
                })}
              </div>
            </div>

            {/* Text track */}
            <div
              className="relative z-0 min-w-0 flex-1 overflow-hidden"
              onTouchStart={onTouchStart}
              onTouchEnd={onTouchEnd}
            >
              <div
                className="-lg:-ml-6 relative z-10 flex transition-transform duration-700 ease-out [--pitch:calc(80vw_+_4rem)] lg:[--pitch:420px]"
                style={{ transform: `translateX(calc(${index} * -1 * var(--pitch)))` }}
              >
                {items.map((text, i) => (
                  <div
                    key={i}
                    aria-hidden={i !== index}
                    className="mx-8 w-[80vw] flex-shrink-0 space-y-10 lg:w-[356px]"
                  >
                    <div className="text-5xl font-bold text-flag lg:text-7xl">{pad(i + 1)}</div>
                    <p className="text-lg text-navy lg:text-xl">{text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <StepControl tone="light" count={count} index={index} onChange={go} label="Neden biz ilerleme" />
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';
import { referencesSection } from '../../data/home';
import { references } from '../../data/references';
import { Arrow } from '../Icons';
import SplitText from '../ui/SplitText';

// Reference logos scroll sideways forever (pauses on hover). Each logo sits on a white tile.
export default function ReferencesMarquee() {
  return (
    <section id="referanslar" className="bg-royal pb-24 pt-32">
      <div className="container mx-auto flex flex-col justify-between gap-8 px-6 pb-12 lg:flex-row lg:items-end">
        <SplitText text={referencesSection.heading} className="text-3xl font-medium text-white lg:text-6xl" />
        <Link
          to="/referanslar"
          className="inline-flex items-center gap-3 self-start rounded-full border border-white px-8 py-3 font-medium leading-none text-white transition-colors hover:bg-white hover:text-royal lg:self-auto lg:text-xl"
        >
          Tüm referanslar
          <Arrow className="h-3 w-3 fill-current" />
        </Link>
      </div>

      <div className="group flex select-none overflow-hidden">
        {[0, 1].map((copy) => (
          <div
            key={copy}
            aria-hidden={copy === 1}
            className="flex flex-shrink-0 animate-marquee items-center space-x-6 pr-6 will-change-transform group-hover:[animation-play-state:paused]"
          >
            {references.map((r) => (
              <div key={r.src} className="h-[119px] w-[187px] flex-shrink-0 overflow-hidden rounded-2xl bg-white">
                <img
                  src={r.src}
                  alt={copy === 0 ? r.name : ''}
                  width="187"
                  height="119"
                  loading="lazy"
                  draggable="false"
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

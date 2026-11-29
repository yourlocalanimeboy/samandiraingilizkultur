import { Link } from 'react-router-dom';
import { programs } from '../../data/home';
import { Arrow } from '../Icons';
import DragCarousel from '../ui/DragCarousel';
import SplitText from '../ui/SplitText';

const pad = (n) => String(n).padStart(2, '0');

export default function Programs() {
  return (
    <section id="programlar" className="bg-navy pb-16 pt-32">
      <div className="container mx-auto space-y-24 px-6">
        <div className="space-y-6 lg:w-1/2">
          <SplitText text={programs.heading} className="text-4xl font-medium text-white lg:text-6xl" />
        </div>
        <DragCarousel tone="dark" label="Programlarımız">
          {programs.cards.map((card, i) => (
            <div key={card.title} className="flex-shrink-0 pr-4 last:pr-0">
              <article className="relative flex h-full w-[300px] flex-shrink-0 flex-col overflow-hidden border border-white/10 lg:w-[380px]">
                <img
                  src={card.img}
                  alt=""
                  width="1200"
                  height="675"
                  loading="lazy"
                  draggable="false"
                  className="aspect-[16/10] w-full object-cover"
                />
                <div className="flex flex-grow flex-col justify-between gap-8 px-6 pb-7 pt-5">
                  <div className="space-y-1">
                    <div className="text-sm text-white/60 lg:text-base">{pad(i + 1)}</div>
                    <h3 className="text-xl text-white lg:text-3xl">{card.title}</h3>
                  </div>
                  {card.to && (
                    <Link
                      to={card.to}
                      draggable="false"
                      className="inline-flex items-center gap-2 text-sm font-medium text-white underline-offset-4 hover:underline lg:text-base"
                    >
                      İncele
                      <Arrow className="h-3 w-3 fill-white" />
                    </Link>
                  )}
                </div>
              </article>
            </div>
          ))}
        </DragCarousel>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { examsSection } from '../../data/home';
import { exams } from '../../data/site';
import SplitText from '../ui/SplitText';

// Big list of exam names. Hovering / focusing a name shows its full title on the left (desktop).
export default function Exams() {
  const [active, setActive] = useState(0);
  const current = exams[active];

  return (
    <section id="sinav-egitimleri" className="relative space-y-20 bg-paper pb-24 pt-48">
      {/* Bubble that straddles the edge between the dark section above and this one */}
      <div className="container absolute inset-x-0 top-0 z-10 mx-auto px-6">
        <div className="w-[260px] -translate-y-1/2 rounded-[36px] rounded-bl-none bg-flag p-5 text-white shadow-xl shadow-navy/20 lg:w-[300px]">
          <div className="flex items-center gap-4">
            <img
              src="/images/meb.png"
              alt=""
              width="225"
              height="225"
              loading="lazy"
              className="h-16 w-16 flex-shrink-0 rounded-full bg-white object-contain p-1 lg:h-20 lg:w-20"
            />
            <p className="text-base font-medium uppercase leading-tight lg:text-lg">{examsSection.badge}</p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6">
        <SplitText text={examsSection.heading} className="max-w-[1000px] text-5xl font-medium text-navy lg:text-8xl" />
      </div>

      <div className="container mx-auto flex flex-col justify-between space-y-8 px-6 lg:flex-row lg:space-x-8 lg:space-y-0">
        <div className="-lg:hidden w-full lg:w-1/2" aria-hidden="true">
          <div className="max-w-sm space-y-8">
            <p className="text-3xl font-medium leading-tight text-navy">{current.full}</p>
            <Link
              to={`/${current.slug}`}
              tabIndex={-1}
              className="inline-flex items-center rounded-full bg-flag px-8 py-3 text-xl font-medium leading-none text-white transition-opacity hover:opacity-90"
            >
              {examsSection.cta}
            </Link>
          </div>
        </div>

        <nav aria-label={examsSection.heading} className="w-full lg:flex lg:w-1/2 lg:justify-end">
          <ul className="space-y-3 lg:w-72">
            {exams.map((exam, i) => {
              const isActive = i === active;
              return (
                <li
                  key={exam.slug}
                  className={`relative transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-60 hover:opacity-100'}`}
                  onMouseEnter={() => setActive(i)}
                >
                  <div
                    aria-hidden="true"
                    className="absolute right-full top-1/2 -mt-px mr-4 hidden h-0.5 w-10 origin-right bg-flag transition-transform duration-300 lg:block"
                    style={{ transform: `scaleX(${isActive ? 1 : 0.2})` }}
                  />
                  <Link to={`/${exam.slug}`} onFocus={() => setActive(i)} className="block">
                    <span className="text-3xl font-medium text-navy lg:text-4xl">{exam.name}</span>
                    <span className="block text-sm text-navy/70 lg:hidden">{exam.full}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}

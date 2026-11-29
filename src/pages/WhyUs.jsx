import { Link } from 'react-router-dom';
import { Arrow } from '../components/Icons';
import PageHero from '../components/PageHero';
import { whyUs } from '../data/whyUs';
import { site } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';

const pad = (n) => String(n).padStart(2, '0');

export default function WhyUs() {
  usePageMeta('Neden Biz - Samandıra Dil Kursu', whyUs.intro.slice(0, 160));

  return (
    <>
      <PageHero title="Neden Biz" subtitle={whyUs.heading} />

      <section className="bg-paper pb-24 pt-16 lg:pt-24">
        <div className="container mx-auto space-y-16 px-6">
          <p className="max-w-4xl text-xl text-navy lg:text-3xl lg:leading-snug">{whyUs.intro}</p>

          <ol className="grid gap-x-8 gap-y-0 lg:grid-cols-2">
            {whyUs.reasons.map((text, i) => (
              <li key={i} className="flex gap-6 border-t border-navy/15 py-8">
                <span className="w-14 flex-shrink-0 text-3xl font-bold text-flag lg:text-4xl">{pad(i + 1)}</span>
                <p className="text-navy/90 lg:text-lg lg:leading-relaxed">{text}</p>
              </li>
            ))}
          </ol>

          <Link
            to={site.levelTest.to}
            className="inline-flex items-center gap-3 rounded-full bg-flag px-8 py-3.5 font-medium leading-none text-white transition-opacity hover:opacity-90 lg:text-xl"
          >
            {site.levelTest.label}
            <Arrow className="h-3 w-3 fill-white" />
          </Link>
        </div>
      </section>
    </>
  );
}

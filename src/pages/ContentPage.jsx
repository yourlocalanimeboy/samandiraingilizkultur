import { Link } from 'react-router-dom';
import Blocks from '../components/Blocks';
import { Arrow } from '../components/Icons';
import PageHero from '../components/PageHero';
import SplitText from '../components/ui/SplitText';
import { pages } from '../data/pages';
import { courses, exams, site } from '../data/site';
import { usePageMeta } from '../hooks/usePageMeta';

// One template for every exam page (YDS, IELTS, ...) and English-course page.
export default function ContentPage({ slug }) {
  const page = pages[slug];
  usePageMeta(`${page.title} - Samandıra Dil Kursu`, page.description);

  const isExam = page.group === 'sinav';
  const siblings = (isExam ? exams.map((e) => ({ slug: e.slug, name: e.name })) : courses).filter(
    (s) => s.slug !== slug,
  );

  return (
    <>
      <PageHero title={page.title} subtitle={page.subtitle} />

      <section className="bg-paper pb-24 pt-16 lg:pt-24">
        <div className="container mx-auto grid gap-16 px-6 lg:grid-cols-12">
          <article className="space-y-8 lg:col-span-8">
            {page.lead.length > 0 && (
              <div className="space-y-5">
                {page.lead.map((p, i) => (
                  <p
                    key={i}
                    className={
                      i === 0
                        ? 'text-xl text-navy lg:text-3xl lg:leading-snug'
                        : 'text-navy/80 lg:text-lg lg:leading-relaxed'
                    }
                  >
                    {p}
                  </p>
                ))}
              </div>
            )}
            <Blocks blocks={page.blocks} />
          </article>

          <aside className="space-y-8 lg:col-span-4">
            <div className="space-y-4 rounded-3xl bg-white p-6 ring-1 ring-navy/10 lg:sticky lg:top-24">
              <h2 className="text-lg font-medium text-navy lg:text-xl">
                {isExam ? 'Diğer Sınav Eğitimleri' : 'Diğer İngilizce Eğitimleri'}
              </h2>
              <ul className="divide-y divide-navy/10">
                {siblings.map((s) => (
                  <li key={s.slug}>
                    <Link
                      to={`/${s.slug}`}
                      className="group flex items-center justify-between gap-4 py-3 text-navy transition-colors hover:text-flag"
                    >
                      {s.name}
                      <Arrow className="h-3 w-3 flex-shrink-0 fill-current opacity-40 transition-opacity group-hover:opacity-100" />
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="space-y-3 pt-2">
                <Link
                  to={site.levelTest.to}
                  className="block rounded-full bg-flag px-6 py-3 text-center font-medium text-white transition-opacity hover:opacity-90"
                >
                  {site.levelTest.label}
                </Link>
                <a
                  href={site.phoneHref}
                  className="block rounded-full border border-navy/20 px-6 py-3 text-center font-medium text-navy transition-colors hover:bg-navy hover:text-white"
                >
                  {site.phone}
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {page.highlights.length > 0 && (
        <section className="bg-navy pb-24 pt-24">
          <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-2 lg:gap-16">
            {page.highlights.map((h) => (
              <div key={h.title} className="space-y-6 border-t border-white/20 pt-8">
                <SplitText text={h.title} className="text-2xl font-medium text-white lg:text-4xl" />
                {h.text.map((t, i) => (
                  <p key={i} className="text-white/70 lg:text-lg lg:leading-relaxed">
                    {t}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>
      )}
    </>
  );
}

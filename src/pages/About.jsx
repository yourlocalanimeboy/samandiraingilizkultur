import PageHero from '../components/PageHero';
import SplitText from '../components/ui/SplitText';
import { about } from '../data/about';
import { usePageMeta } from '../hooks/usePageMeta';

export default function About() {
  usePageMeta('Hakkımızda - Samandıra Dil Kursu', about.paragraph.slice(0, 160));

  const blocks = [
    { title: 'Vizyonumuz', text: about.vision, tone: 'bg-royal text-white' },
    { title: 'Misyonumuz', text: about.mission, tone: 'bg-flag text-white' },
    { title: 'Eğitim Kadromuz', text: about.staff, tone: 'bg-navy text-white' },
  ];

  return (
    <>
      <PageHero title="Hakkımızda" />

      <section className="bg-paper pb-16 pt-16 lg:pt-24">
        <div className="container mx-auto grid gap-12 px-6 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <p className="text-xl text-navy lg:text-3xl lg:leading-snug">{about.paragraph}</p>
          </div>
          <div className="grid grid-cols-2 gap-4 lg:col-span-5 lg:gap-6">
            <img
              src="/images/hakkimizda-1.webp"
              alt="Samandıra İngiliz Kültür eğitim materyalleri"
              width="450"
              height="580"
              className="aspect-[450/580] w-full rounded-3xl object-cover"
            />
            <img
              src="/images/hakkimizda-2.webp"
              alt="İngilizce ders kitabı ve not defteri"
              width="450"
              height="580"
              className="mt-12 aspect-[450/580] w-full rounded-3xl object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-paper pb-24 pt-8">
        <div className="container mx-auto grid gap-4 px-6 lg:grid-cols-3 lg:gap-6">
          {blocks.map((b) => (
            <div key={b.title} className={`space-y-6 rounded-3xl p-8 lg:p-10 ${b.tone}`}>
              <SplitText text={b.title} className="text-3xl font-medium lg:text-4xl" />
              <p className="text-white/90 lg:text-lg lg:leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

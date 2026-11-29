import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import { references } from '../data/references';
import { banners } from '../data/home';
import { usePageMeta } from '../hooks/usePageMeta';

export default function References() {
  usePageMeta(
    'Referanslar - Samandıra Dil Kursu',
    'Samandıra İngiliz Kültür Yabancı Dil Kursu kurumsal referanslarımız.',
  );
  const banner = banners[1]; // "Online seviye tespiti çöz, %10 indirim kap"

  return (
    <>
      <PageHero title="Referanslar" subtitle="Kurumsal Referanslarımız" />

      <section className="bg-paper pb-16 pt-16 lg:pt-24">
        <div className="container mx-auto px-6">
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5 lg:gap-4 xl:grid-cols-6">
            {references.map((r) => (
              <li key={r.src} className="overflow-hidden rounded-2xl bg-white ring-1 ring-navy/10">
                <img
                  src={r.src}
                  alt={r.name}
                  width="187"
                  height="119"
                  loading="lazy"
                  className="aspect-[187/119] w-full object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-paper pb-24 pt-8">
        <div className="container mx-auto px-6">
          <Link to={banner.to} className="block overflow-hidden rounded-3xl">
            <img src={banner.src} alt={banner.alt} width="1920" height="600" loading="lazy" className="w-full" />
          </Link>
        </div>
      </section>
    </>
  );
}

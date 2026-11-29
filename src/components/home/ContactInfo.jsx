import { Link } from 'react-router-dom';
import { site } from '../../data/site';
import { Arrow } from '../Icons';
import SplitText from '../ui/SplitText';

export default function ContactInfo() {
  const rows = [
    { label: 'Adres', value: site.address.replace(', Türkiye', '') },
    { label: 'E-Posta', value: site.email, href: `mailto:${site.email}` },
    { label: 'İletişim', value: site.phone, href: site.phoneHref },
  ];

  return (
    <section id="iletisim-bilgileri" className="bg-royal pb-24 pt-32">
      <div className="container mx-auto flex flex-col justify-between gap-12 px-6 lg:flex-row lg:gap-8">
        <div className="w-full flex-shrink-0 space-y-10 lg:w-1/3">
          <SplitText text="Bizimle İletişime Geçin" className="text-3xl font-medium text-white lg:text-5xl" />
          <Link
            to="/iletisim"
            className="inline-flex items-center gap-3 rounded-full bg-white px-8 py-3 font-medium leading-none text-royal transition-opacity hover:opacity-90 lg:text-xl"
          >
            Mesaj Gönder
            <Arrow className="h-3 w-3 fill-royal" />
          </Link>
        </div>

        <dl className="w-full divide-y divide-white/20 border-y border-white/20 lg:w-2/3">
          {rows.map((row) => (
            <div key={row.label} className="flex flex-col gap-2 py-6 lg:flex-row lg:items-baseline lg:gap-8">
              <dt className="flex-shrink-0 text-sm text-white/70 lg:w-40 lg:text-lg">{row.label}</dt>
              <dd className="text-xl font-medium text-white lg:text-3xl">
                {row.href ? (
                  <a href={row.href} className="break-all underline-offset-4 hover:underline">
                    {row.value}
                  </a>
                ) : (
                  row.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

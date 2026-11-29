import { Link, useLocation } from 'react-router-dom';
import { footerColumns, site } from '../../data/site';
import { Arrow, Instagram, WhatsApp } from '../Icons';
import SplitText from '../ui/SplitText';

// The red call-to-action band repeats what the contact and level-test pages already say, so it is skipped there.
const NO_CTA = ['/iletisim', site.levelTest.to];

export default function Footer() {
  const { pathname } = useLocation();
  const showCta = !NO_CTA.includes(pathname);

  return (
    <footer className="relative z-10 overflow-hidden bg-navy text-white">
      {/* Call-to-action band */}
      {showCta && (
        <div className="bg-flag">
          <div className="container mx-auto flex flex-col gap-10 px-6 py-20 lg:flex-row lg:items-end lg:justify-between lg:py-28">
            <div className="max-w-3xl space-y-6">
              <SplitText
                text="Sizden haber almak için her zaman buradayız!"
                className="text-4xl font-medium text-white lg:text-7xl"
              />
              <p className="text-white/90 lg:text-xl">
                Sorularınız ve kayıt işlemleri için bize dilediğiniz zaman ulaşabilirsiniz.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Link
                to={site.levelTest.to}
                className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-8 py-3.5 text-center font-medium leading-none text-navy transition-opacity hover:opacity-90 lg:text-xl"
              >
                {site.levelTest.label}
                <Arrow className="h-3 w-3 fill-navy" />
              </Link>
              <a
                href={site.phoneHref}
                className="inline-flex items-center justify-center rounded-full border border-white px-8 py-3.5 text-center font-medium leading-none text-white transition-colors hover:bg-white hover:text-flag lg:text-xl"
              >
                {site.phone}
              </a>
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto space-y-14 px-6 pb-9 pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-4">
            <Link to="/" aria-label={`${site.name} - Anasayfa`}>
              <img
                src="/images/logo-white.png"
                alt={site.name}
                width="750"
                height="239"
                loading="lazy"
                className="h-14 w-auto"
              />
            </Link>
            <p className="max-w-sm text-sm text-white/70 lg:text-base">{site.tagline}</p>
            <div className="flex items-center gap-3">
              <a
                href={site.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-white hover:bg-white hover:text-navy"
              >
                <Instagram className="h-4 w-4 fill-current" />
                <span className="sr-only">Instagram</span>
              </a>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-colors hover:border-white hover:bg-white hover:text-navy"
              >
                <WhatsApp className="h-4 w-4 fill-current" />
                <span className="sr-only">WhatsApp</span>
              </a>
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
            {footerColumns.map((col) => (
              <div key={col.title} className="space-y-4">
                <h2 className="font-medium text-white">{col.title}</h2>
                <ul className="space-y-2">
                  {col.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="text-sm text-white/60 transition-colors hover:text-white lg:text-base">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div className="space-y-4 sm:col-span-2 lg:col-span-1">
              <h2 className="font-medium text-white">İletişim</h2>
              <ul className="space-y-3 text-sm text-white/60 lg:text-base">
                <li>
                  <strong className="font-medium text-white">Adres:</strong> {site.address}
                </li>
                <li>
                  <strong className="font-medium text-white">E-Posta:</strong>{' '}
                  <a href={`mailto:${site.email}`} className="break-all transition-colors hover:text-white">
                    {site.email}
                  </a>
                </li>
                <li>
                  <strong className="font-medium text-white">Telefon:</strong>{' '}
                  <a href={site.phoneHref} className="transition-colors hover:text-white">
                    {site.phone}
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between lg:text-base">
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
          <p>
            <span className="font-medium text-white">{site.credit.name}</span> Güvencesi İle Tasarlanmıştır.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="hidden rounded-full border border-white/20 p-4 transition-colors hover:border-white/60 lg:block"
          >
            <span className="sr-only">Sayfanın başına git</span>
            <Arrow className="h-4 w-4 -rotate-90 fill-white/60" />
          </button>
        </div>
      </div>
    </footer>
  );
}

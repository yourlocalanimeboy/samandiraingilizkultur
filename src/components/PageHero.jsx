import { Link } from 'react-router-dom';
import SplitText from './ui/SplitText';

// Dark title block at the top of every inner page: breadcrumb, big heading, optional subtitle.
export default function PageHero({ title, subtitle, crumb = title }) {
  return (
    <section className="relative overflow-hidden bg-navy pb-16 pt-32 lg:pb-24 lg:pt-48">
      {/* Banner photo from the original site, turned grey so it only adds texture to the blue */}
      <img
        src="/images/page-banner.webp"
        alt=""
        width="1920"
        height="459"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-20 mix-blend-luminosity"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1.5 bg-flag" />
      <div className="container relative mx-auto space-y-6 px-6">
        <nav aria-label="Sayfa yolu" className="text-sm text-white/70 lg:text-base">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link to="/" className="transition-colors hover:text-white">
                Anasayfa
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">
              {crumb}
            </li>
          </ol>
        </nav>
        <SplitText as="h1" text={title} className="max-w-5xl text-4xl font-medium text-white lg:text-7xl" />
        {subtitle && <p className="max-w-3xl text-lg text-white/80 lg:text-2xl">{subtitle}</p>}
      </div>
    </section>
  );
}

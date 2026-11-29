import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { site } from '../../data/site';
import { Phone, WhatsApp } from '../Icons';

// The original site keeps three buttons on screen: level test, phone and WhatsApp.
// The level-test button only appears once the visitor has scrolled a little, so it never
// covers the controls at the top of the home page.
export default function FloatingActions() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const onTest = pathname === site.levelTest.to;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {!onTest && (
        <Link
          to={site.levelTest.to}
          tabIndex={scrolled ? 0 : -1}
          aria-hidden={!scrolled}
          className={`fixed bottom-4 left-4 z-30 rounded-full bg-flag px-5 py-3 text-sm font-medium leading-none text-white shadow-lg shadow-black/25 transition-[transform,opacity] hover:scale-105 lg:bottom-6 lg:left-6 lg:text-base ${
            scrolled ? 'opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
          }`}
        >
          {site.levelTest.label}
        </Link>
      )}
      <div className="fixed bottom-4 right-4 z-30 flex flex-col gap-3 lg:bottom-6 lg:right-6">
        {/* Phone button is phone-only, and waits until the visitor scrolls so it never covers the home banner area */}
        <a
          href={site.phoneHref}
          tabIndex={scrolled ? 0 : -1}
          aria-hidden={!scrolled}
          className={`flex h-12 w-12 items-center justify-center rounded-full bg-white text-navy shadow-lg shadow-black/25 transition-[transform,opacity] hover:scale-105 lg:hidden ${
            scrolled ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <Phone className="h-5 w-5" />
          <span className="sr-only">{site.phone}</span>
        </a>
        <a
          href={site.whatsapp}
          target="_blank"
          rel="noreferrer"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-royal text-white shadow-lg shadow-black/25 transition-transform hover:scale-105 lg:h-14 lg:w-14"
        >
          <WhatsApp className="h-6 w-6 fill-white lg:h-7 lg:w-7" />
          <span className="sr-only">WhatsApp</span>
        </a>
      </div>
    </>
  );
}

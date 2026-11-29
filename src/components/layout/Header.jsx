import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { nav, site } from '../../data/site';
import { Chevron } from '../Icons';

const isActive = (item, pathname) => (item.to ? pathname === item.to : item.children.some((c) => c.to === pathname));

function Logo({ className = '' }) {
  return (
    <Link
      to="/"
      className={`relative z-10 flex flex-shrink-0 items-center ${className}`}
      aria-label={`${site.name} - Anasayfa`}
    >
      <img src="/images/logo-white.png" alt={site.name} width="750" height="239" className="h-9 w-auto lg:h-11" />
    </Link>
  );
}

// One desktop menu entry. With `children` it opens a dropdown on hover, focus or click.
function DesktopItem({ item, pathname }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const active = isActive(item, pathname);

  useEffect(() => setOpen(false), [pathname]);

  const tone = `transition-opacity ${active ? 'opacity-100' : 'opacity-70 hover:opacity-100'}`;

  if (!item.children) {
    return (
      <li>
        <NavLink to={item.to} end className={`flex items-center py-2 text-white ${tone}`}>
          {item.label}
        </NavLink>
      </li>
    );
  }

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => {
        if (!ref.current.contains(e.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center space-x-2 py-2 text-white ${tone}`}
      >
        <span>{item.label}</span>
        <Chevron className={`h-1.5 w-2.5 fill-white transition-transform ${open ? '' : 'rotate-180'}`} />
      </button>

      <div
        className={`absolute left-1/2 top-full z-10 w-max min-w-[220px] max-w-[340px] -translate-x-1/2 pt-2 transition-all duration-200 ${
          open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-1 opacity-0'
        }`}
      >
        <ul className="rounded-2xl border border-white/10 bg-navy p-2 shadow-xl shadow-black/30">
          {item.children.map((child) => (
            <li key={child.to}>
              <NavLink
                to={child.to}
                tabIndex={open ? 0 : -1}
                className={({ isActive: on }) =>
                  `block rounded-xl px-4 py-2.5 text-sm transition-colors hover:bg-white/10 ${
                    on ? 'bg-white/10 text-white' : 'text-white/80'
                  }`
                }
              >
                {child.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}

export default function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
    setExpanded(null);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <>
      {/* Desktop header */}
      <header className="fixed top-0 z-40 hidden w-full backdrop-blur lg:block">
        <div
          className={`absolute inset-0 bg-navy transition-transform duration-500 ${
            scrolled ? 'translate-y-0' : '-translate-y-full'
          }`}
        />
        <div className="container mx-auto flex items-center justify-between px-6 py-4">
          <Logo />
          <nav aria-label="Ana menü" className="relative z-10">
            <ul className="flex items-center space-x-6 text-[15px] xl:space-x-10 xl:text-base">
              {nav.map((item) => (
                <DesktopItem key={item.label} item={item} pathname={pathname} />
              ))}
              <li>
                <a
                  href={site.phoneHref}
                  className="relative inline-flex items-center justify-center whitespace-nowrap rounded-full bg-white px-5 py-2 leading-none text-navy transition-opacity hover:opacity-80"
                >
                  Hemen Ara
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      {/* Mobile header */}
      <div className="fixed top-0 z-30 w-full bg-navy lg:hidden">
        <div className="container mx-auto px-6">
          <div className="relative z-10 flex items-center justify-between py-2">
            <Logo />
            <a
              href={site.phoneHref}
              className="rounded-full border border-white px-6 py-1 text-sm text-white transition-colors"
            >
              Hemen Ara
            </a>
            <button
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen(true)}
              className="flex h-4 w-5 flex-col justify-between"
            >
              <div className="h-0.5 w-full bg-white" />
              <div className="h-0.5 w-full bg-white" />
              <div className="h-0.5 w-full bg-white" />
              <span className="sr-only">Menüyü aç</span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        aria-hidden={!open}
        className={`fixed inset-0 z-50 flex flex-col overflow-y-auto bg-navy px-6 py-4 transition-transform duration-500 ease-in-out lg:hidden ${
          open ? 'translate-y-0' : 'pointer-events-none invisible translate-y-full'
        }`}
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button type="button" onClick={() => setOpen(false)} className="p-2 text-white" tabIndex={open ? 0 : -1}>
            <span className="sr-only">Menüyü kapat</span>
            <svg width="16" height="16" viewBox="0 0 16 16" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M2 2l12 12M14 2L2 14" />
            </svg>
          </button>
        </div>

        <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
          {nav.map((item, i) => (
            <li key={item.label}>
              {item.children ? (
                <>
                  <button
                    type="button"
                    aria-expanded={expanded === i}
                    tabIndex={open ? 0 : -1}
                    onClick={() => setExpanded(expanded === i ? null : i)}
                    className="flex w-full items-center justify-between py-4 text-left text-2xl font-medium text-white"
                  >
                    {item.label}
                    <Chevron
                      className={`h-2 w-3 fill-white transition-transform ${expanded === i ? '' : 'rotate-180'}`}
                    />
                  </button>
                  {expanded === i && (
                    <ul className="space-y-1 pb-4 pl-2">
                      {item.children.map((child) => (
                        <li key={child.to}>
                          <Link to={child.to} tabIndex={open ? 0 : -1} className="block py-2 text-lg text-white/80">
                            {child.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <Link to={item.to} tabIndex={open ? 0 : -1} className="block py-4 text-2xl font-medium text-white">
                  {item.label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="mt-8 space-y-3 pb-6">
          <Link
            to={site.levelTest.to}
            tabIndex={open ? 0 : -1}
            className="block rounded-full bg-flag px-6 py-3 text-center font-medium text-white"
          >
            {site.levelTest.label}
          </Link>
          <a
            href={site.phoneHref}
            tabIndex={open ? 0 : -1}
            className="block rounded-full border border-white/40 px-6 py-3 text-center font-medium text-white"
          >
            {site.phone}
          </a>
        </div>
      </div>
    </>
  );
}

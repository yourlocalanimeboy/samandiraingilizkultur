import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import FloatingActions from './FloatingActions';
import Footer from './Footer';
import Header from './Header';
import Preloader from './Preloader';

// Scrolls to the top on every page change (or to the #anchor when the link has one).
function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      document.querySelector(hash)?.scrollIntoView();
      return;
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);
  return null;
}

export default function Layout() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <a
        href="#icerik"
        className="fixed left-4 top-4 z-[70] -translate-y-24 rounded-full bg-white px-5 py-2 font-medium text-navy focus:translate-y-0"
      >
        İçeriğe geç
      </a>
      <ScrollManager />
      {!ready && <Preloader onDone={() => setReady(true)} />}
      <Header />
      <main id="icerik" className="relative z-20 overflow-hidden">
        <Outlet context={{ ready }} />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}

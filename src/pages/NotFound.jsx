import { Link } from 'react-router-dom';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Sayfa bulunamadı - Samandıra Dil Kursu');
  return (
    <section className="flex min-h-[80vh] items-center bg-navy pb-24 pt-32">
      <div className="container mx-auto space-y-8 px-6">
        <p className="text-8xl font-bold text-flag lg:text-[10rem] lg:leading-none">404</p>
        <h1 className="text-3xl font-medium text-white lg:text-6xl">Aradığınız sayfa bulunamadı.</h1>
        <Link
          to="/"
          className="inline-flex rounded-full bg-white px-8 py-3.5 font-medium leading-none text-navy transition-opacity hover:opacity-90 lg:text-xl"
        >
          Anasayfaya dön
        </Link>
      </div>
    </section>
  );
}

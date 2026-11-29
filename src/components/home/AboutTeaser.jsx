import { Link } from 'react-router-dom';
import { about } from '../../data/about';
import { Arrow } from '../Icons';
import SplitText from '../ui/SplitText';

export default function AboutTeaser() {
  return (
    <section id="hakkimizda" className="bg-royal pb-16 pt-32">
      <div className="container mx-auto flex flex-col justify-between gap-16 px-6 lg:flex-row lg:gap-8">
        <div className="w-full max-w-xl space-y-10 lg:w-1/2">
          <div className="space-y-10">
            <SplitText text="Hakkımızda" className="text-4xl font-medium text-white lg:text-6xl" />
            <p className="text-white/80 lg:text-xl">{about.paragraph}</p>
          </div>
          <Link
            to="/hakkimizda"
            className="relative inline-flex items-center py-2.5 pr-10 transition-opacity hover:opacity-80"
          >
            <span className="relative z-10 font-medium text-white lg:text-xl">Devamını oku</span>
            <span className="absolute right-0 z-0 flex h-8 w-8 items-center justify-end rounded-full bg-white">
              <span className="mr-2.5">
                <Arrow className="h-3 w-3 fill-royal" />
              </span>
            </span>
          </Link>
        </div>

        {/* Two photos from the original "about" block, with its two labels */}
        <div className="grid w-full max-w-xl grid-cols-2 gap-4 lg:w-1/2 lg:gap-6">
          <figure className="space-y-3">
            <img
              src="/images/hakkimizda-1.webp"
              alt="Samandıra İngiliz Kültür eğitim materyalleri"
              width="450"
              height="580"
              loading="lazy"
              className="aspect-[450/580] w-full rounded-3xl object-cover"
            />
            <figcaption className="text-sm font-medium text-white/80 lg:text-base">Dil Uzmanları</figcaption>
          </figure>
          <figure className="space-y-3 pt-12 lg:pt-20">
            <img
              src="/images/hakkimizda-2.webp"
              alt="İngilizce ders kitabı ve not defteri"
              width="450"
              height="580"
              loading="lazy"
              className="aspect-[450/580] w-full rounded-3xl object-cover"
            />
            <figcaption className="text-sm font-medium text-white/80 lg:text-base">Global</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

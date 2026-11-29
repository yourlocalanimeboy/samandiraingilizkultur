import { reviewsSection } from '../../data/home';
import { reviews } from '../../data/reviews';
import { Star } from '../Icons';
import DragCarousel from '../ui/DragCarousel';
import SplitText from '../ui/SplitText';

const COLORS = ['bg-royal', 'bg-navy', 'bg-flag'];

// Long reviews get a smaller type size so every card stays readable.
const quoteSize = (text) =>
  text.length > 240 ? 'text-base lg:text-lg' : text.length > 110 ? 'text-lg lg:text-2xl' : 'text-2xl lg:text-3xl';

export default function Reviews() {
  return (
    <section id="yorumlar" className="bg-paper pb-16 pt-32">
      <div className="container mx-auto space-y-12 px-6">
        <SplitText text={reviewsSection.heading} className="text-2xl font-medium text-navy lg:text-4xl" />
        <DragCarousel tone="light" label="Öğrenci yorumları">
          {reviews.map((r, i) => (
            <div key={`${r.author}-${i}`} className="flex-shrink-0">
              <figure
                className={`relative flex h-full min-h-[440px] w-[300px] flex-shrink-0 flex-col justify-between gap-10 p-8 text-white lg:min-h-[480px] lg:w-[400px] lg:p-11 ${COLORS[i % COLORS.length]}`}
              >
                <div className="space-y-8">
                  <div className="flex items-center justify-between">
                    <div role="img" aria-label={`${r.rating} yıldız`} className="flex gap-1">
                      {Array.from({ length: r.rating }, (_, s) => (
                        <Star key={s} className="h-4 w-4 fill-white lg:h-5 lg:w-5" />
                      ))}
                    </div>
                    <div aria-hidden="true" className="text-3xl leading-none text-white/80 lg:text-5xl">
                      “”
                    </div>
                  </div>
                  <blockquote className={`${quoteSize(r.text)}`}>{r.text}</blockquote>
                </div>
                <figcaption className="text-sm text-white/80 lg:text-base">
                  <span className="block font-medium text-white">{r.author}</span>
                  Google Yorumu
                </figcaption>
              </figure>
            </div>
          ))}
        </DragCarousel>
      </div>
    </section>
  );
}

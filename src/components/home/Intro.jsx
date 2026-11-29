import { intro } from '../../data/home';
import { site } from '../../data/site';
import SplitText from '../ui/SplitText';

export default function Intro() {
  return (
    // The extra bottom space leaves room for the MEB bubble that overlaps from the next section.
    <section className="bg-navy pb-44 pt-28 lg:pb-40 lg:pt-36">
      <div className="container mx-auto space-y-16 px-6">
        <div className="space-y-6">
          <p className="font-medium text-white/60 lg:text-xl">{intro.label}</p>
          <SplitText
            text={site.tagline}
            className="text-2xl font-medium text-white sm:text-3xl lg:max-w-5xl lg:text-5xl"
          />
        </div>

        <div className="flex lg:justify-end">
          <div className="space-y-12 lg:w-1/2">
            <p className="text-white/70 lg:text-xl">{intro.paragraph}</p>
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {intro.items.map((item) => (
                <li key={item.title} className="space-y-2 py-6">
                  <h3 className="text-xl text-white lg:text-3xl">{item.title}</h3>
                  <p className="text-white/60 lg:text-lg">{item.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

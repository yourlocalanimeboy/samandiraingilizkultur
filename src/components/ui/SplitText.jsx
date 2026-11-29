import { useInView } from '../../hooks/useInView';

// Heading whose letters slide up one by one when it scrolls into view.
// The full text stays in aria-label so screen readers read it normally.
//
// Each letter sits in an overflow-hidden box to get the "slide up" effect. The box has a little
// vertical padding (cancelled by an equal negative margin, so the layout does not change) so the
// Turkish accents and tails (İ, Ş, Ğ, ç, ş, ğ, ö, ü) are not clipped.
export default function SplitText({ as: Tag = 'h2', text, className = '' }) {
  const [ref, inView] = useInView({ threshold: 0.4 });
  let letterIndex = 0;

  return (
    <Tag ref={ref} aria-label={text} className={className}>
      {text.split(' ').map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="whitespace-nowrap">
            {[...word].map((char, c) => {
              const delay = Math.min(letterIndex++ * 0.02, 0.9);
              return (
                <span
                  key={c}
                  className="inline-block overflow-hidden"
                  style={{ padding: '0.18em 0', margin: '-0.18em 0' }}
                >
                  <span
                    className={`inline-block leading-[1.1] transition-[transform,opacity] duration-[700ms] will-change-transform ${
                      inView ? 'translate-y-0 opacity-100' : 'translate-y-[130%] opacity-0'
                    }`}
                    style={{ transitionDelay: `${delay}s` }}
                  >
                    {char}
                  </span>
                </span>
              );
            })}
          </span>{' '}
        </span>
      ))}
    </Tag>
  );
}

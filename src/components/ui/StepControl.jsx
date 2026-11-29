import { Arrow } from '../Icons';

// Previous / next arrows with a segmented progress line (hero banners and "Neden Biz" slider).
const TONES = {
  dark: {
    track: 'bg-white/20',
    fill: 'bg-white/80',
    button: 'hover:bg-white',
    arrow: 'fill-white group-hover:fill-navy group-disabled:fill-white group-disabled:hover:fill-white',
  },
  light: {
    track: 'bg-navy/20',
    fill: 'bg-navy',
    button: 'hover:bg-navy',
    arrow: 'fill-navy group-hover:fill-white group-disabled:fill-navy group-disabled:hover:fill-navy',
  },
};

export default function StepControl({ count, index, onChange, label, tone = 'dark', className = '' }) {
  const t = TONES[tone];
  const arrowButton =
    'group flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-transparent transition-all disabled:opacity-20 disabled:hover:bg-transparent';

  return (
    <div
      role="group"
      aria-label={label}
      className={`inline-flex w-full items-center space-x-2 sm:w-[177px] ${className}`}
    >
      <button
        type="button"
        className={`${arrowButton} ${t.button}`}
        disabled={index === 0}
        onClick={() => onChange(index - 1)}
      >
        <Arrow className={`h-3.5 w-3.5 rotate-180 transition-colors ${t.arrow}`} />
        <span className="sr-only">Önceki</span>
      </button>

      <div className={`relative flex h-px w-full ${t.track}`}>
        <div className="absolute inset-0 z-0 overflow-hidden">
          <div
            className={`h-full w-full origin-left transition-transform duration-500 ${t.fill}`}
            style={{ transform: `scaleX(${(index + 1) / count})` }}
          />
        </div>
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            aria-current={i === index}
            className="relative z-10 -mt-2 h-full py-2"
            style={{ width: `${100 / count}%` }}
            onClick={() => onChange(i)}
          >
            <span className="sr-only">
              {i + 1} / {count}
            </span>
          </button>
        ))}
      </div>

      <button
        type="button"
        className={`${arrowButton} ${t.button}`}
        disabled={index === count - 1}
        onClick={() => onChange(index + 1)}
      >
        <Arrow className={`h-3.5 w-3.5 transition-colors ${t.arrow}`} />
        <span className="sr-only">Sonraki</span>
      </button>
    </div>
  );
}

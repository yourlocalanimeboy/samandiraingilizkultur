// Renders the content blocks produced from the original pages (see src/data/pages.js).
//   h (level 3/4/5) · p · ul · facts · scale · levels · groups · lines

const HEADINGS = {
  3: { Tag: 'h2', cls: 'mt-10 text-2xl font-medium text-navy lg:text-4xl' },
  4: { Tag: 'h3', cls: 'mt-8 text-xl font-medium text-navy lg:text-3xl' },
  5: { Tag: 'h4', cls: 'mt-6 text-lg font-medium text-royal lg:text-2xl' },
};

function Block({ block }) {
  switch (block.t) {
    case 'h': {
      const { Tag, cls } = HEADINGS[block.l] || HEADINGS[4];
      return <Tag className={cls}>{block.x}</Tag>;
    }
    case 'p':
      return <p className="text-navy/80 lg:text-lg lg:leading-relaxed">{block.x}</p>;
    case 'ul':
      return (
        <ul className="space-y-3">
          {block.items.map((item, i) => (
            <li
              key={i}
              className="relative pl-7 text-navy/80 before:absolute before:left-0 before:top-[0.6em] before:h-2.5 before:w-2.5 before:rounded-full before:bg-flag lg:text-lg lg:leading-relaxed"
            >
              {item.trim()}
            </li>
          ))}
        </ul>
      );
    case 'facts':
      return (
        <dl className="divide-y divide-navy/10 border-y border-navy/10">
          {block.rows.map((row, i) => (
            <div key={i} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-8">
              <dt className="font-medium text-navy sm:w-2/5 lg:text-lg">{row.label}</dt>
              <dd className="text-navy/80 sm:w-3/5 lg:text-lg">{row.value}</dd>
            </div>
          ))}
        </dl>
      );
    case 'scale':
      return (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {block.rows.map((row, i) => (
            <li key={i} className="rounded-2xl bg-white p-5 text-center shadow-sm ring-1 ring-navy/10">
              <div className="text-4xl font-bold text-flag lg:text-5xl">{row.grade}</div>
              <div className="mt-1 text-navy/80 lg:text-lg">{row.range}</div>
            </li>
          ))}
        </ul>
      );
    case 'levels':
      return (
        <ul className="divide-y divide-navy/10 border-y border-navy/10">
          {block.rows.map((row, i) => (
            <li key={i} className="flex flex-col gap-2 py-4 sm:flex-row sm:items-baseline sm:gap-8">
              <span className="inline-flex w-fit rounded-full bg-royal px-4 py-1 text-sm font-medium text-white sm:w-44 sm:flex-shrink-0 sm:justify-center lg:text-base">
                {row.label}
              </span>
              <span className="text-navy/80 lg:text-lg">{row.text}</span>
            </li>
          ))}
        </ul>
      );
    case 'groups':
      return (
        <div className="grid gap-4 sm:grid-cols-2">
          {block.rows.map((row, i) => (
            <div key={i} className="rounded-3xl bg-royal p-6 text-white lg:p-8">
              <h3 className="text-xl font-medium lg:text-2xl">{row.title}</h3>
              <p className="mt-3 text-white/85 lg:text-lg">{row.text}</p>
            </div>
          ))}
        </div>
      );
    case 'lines':
      return (
        <address className="space-y-1 rounded-2xl bg-white p-6 not-italic text-navy/80 ring-1 ring-navy/10 lg:text-lg">
          {block.lines.map((l, i) => (
            <div key={i}>{l}</div>
          ))}
        </address>
      );
    default:
      return null;
  }
}

export default function Blocks({ blocks }) {
  return (
    <div className="space-y-5">
      {blocks.map((b, i) => (
        <Block key={i} block={b} />
      ))}
    </div>
  );
}

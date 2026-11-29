import { Children, useCallback, useEffect, useRef, useState } from 'react';

const pad = (n) => String(n).padStart(2, '0');

// Horizontal carousel: drag with the mouse, swipe/scroll on touch, or use the arrow keys.
// Shows "01 ——— 07" style progress underneath.
export default function DragCarousel({ children, tone = 'dark', label, className = '' }) {
  const scroller = useRef(null);
  const drag = useRef(null);
  const [progress, setProgress] = useState(0);
  const [dragging, setDragging] = useState(false);
  const count = Children.count(children);

  const update = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 1);
  }, []);

  useEffect(() => {
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [update]);

  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse') return; // touch uses native scrolling
    drag.current = { x: e.clientX, left: scroller.current.scrollLeft };
    setDragging(true);
    scroller.current.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    scroller.current.scrollLeft = drag.current.left - (e.clientX - drag.current.x);
  };
  const endDrag = (e) => {
    if (!drag.current) return;
    drag.current = null;
    setDragging(false);
    scroller.current?.releasePointerCapture?.(e.pointerId);
  };

  const onKeyDown = (e) => {
    const step = scroller.current.firstElementChild?.offsetWidth || 300;
    if (e.key === 'ArrowRight') scroller.current.scrollBy({ left: step, behavior: 'smooth' });
    if (e.key === 'ArrowLeft') scroller.current.scrollBy({ left: -step, behavior: 'smooth' });
  };

  const current = Math.round(progress * (count - 1)) + 1;
  const dark = tone === 'dark';
  const textColor = dark ? 'text-white' : 'text-navy';

  return (
    <div role="region" aria-label={label} className={`container relative mx-auto ${className}`}>
      <div className="space-y-16">
        <div
          ref={scroller}
          tabIndex={0}
          onScroll={update}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onKeyDown={onKeyDown}
          onDragStart={(e) => e.preventDefault()}
          className={`no-scrollbar flex select-none overflow-x-auto ${dragging ? 'cursor-grabbing' : 'cursor-grab'}`}
        >
          {children}
        </div>

        <div
          role="progressbar"
          aria-label={`${label} ilerleme`}
          aria-valuemin={1}
          aria-valuemax={count}
          aria-valuenow={current}
          className="inline-flex w-full items-center space-x-2 sm:w-[177px]"
        >
          <span className={`text-sm font-medium leading-[0] ${textColor}`}>{pad(current)}</span>
          <div className={`relative flex h-px w-full ${dark ? 'bg-white/20' : 'bg-navy/20'}`}>
            <div className="absolute inset-0 z-0 overflow-hidden">
              <div
                className={`h-full w-full origin-left transition-transform duration-200 ${dark ? 'bg-white/80' : 'bg-navy'}`}
                style={{ transform: `scaleX(${progress})` }}
              />
            </div>
          </div>
          <span className={`text-sm font-medium leading-[0] ${textColor}`}>{pad(count)}</span>
        </div>
      </div>
    </div>
  );
}

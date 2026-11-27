import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface CustomCursorProps {
  cursorLabel: string | null;
}

export const CustomCursor: React.FC<CustomCursorProps> = ({ cursorLabel }) => {
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    setEnabled(true);
    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const xTo = gsap.quickTo(ring, 'x', { duration: 0.28, ease: 'power3.out' });
    const yTo = gsap.quickTo(ring, 'y', { duration: 0.28, ease: 'power3.out' });
    const dotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power2.out' });
    const dotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power2.out' });

    const onMove = (e: PointerEvent) => {
      if (!visible) setVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);
      dotX(e.clientX);
      dotY(e.clientY);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [visible]);

  if (!enabled) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[140] transition-[opacity,width,height,background-color] duration-200 flex items-center justify-center ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          hasLabel
            ? 'px-3 py-1.5 bg-[var(--accent)] text-[var(--accent-ink)] rounded-none border border-[var(--accent)]'
            : 'w-8 h-8 rounded-full border border-[var(--ink-secondary)]/55'
        }`}
      >
        {hasLabel && (
          <span className="font-mono text-[10px] font-semibold tracking-wider whitespace-nowrap uppercase">
            {cursorLabel}
          </span>
        )}
      </div>

      <div
        ref={dotRef}
        aria-hidden="true"
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-[141] w-1.5 h-1.5 rounded-full bg-[var(--accent)] transition-opacity duration-150 ${
          visible && !hasLabel ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </>
  );
};

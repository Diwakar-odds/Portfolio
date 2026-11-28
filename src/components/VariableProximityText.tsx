import React, { useEffect, useRef } from 'react';

interface VariableProximityTextProps {
  label: string;
  containerRef: React.RefObject<HTMLElement | null>;
  fromWeight?: number;
  toWeight?: number;
  radius?: number;
  falloff?: 'linear' | 'exponential' | 'gaussian';
  accentBlendPercent?: number;
  className?: string;
}

const computeFalloff = (distance: number, radius: number, falloff: 'linear' | 'exponential' | 'gaussian'): number => {
  if (distance >= radius) return 0;
  const norm = Math.min(Math.max(1 - distance / radius, 0), 1);
  if (falloff === 'exponential') return norm * norm;
  if (falloff === 'gaussian') return Math.exp(-((distance / (radius * 0.5)) ** 2));
  return norm;
};

/**
 * Cursor-reactive variable font proximity effect.
 * Maps Euclidean pointer-to-glyph distance into continuous font-variation-settings ('wght')
 * via requestAnimationFrame lerp without triggering React re-renders.
 */
export const VariableProximityText: React.FC<VariableProximityTextProps> = ({
  label,
  containerRef,
  fromWeight = 380,
  toWeight = 700,
  radius = 135,
  falloff = 'gaussian',
  accentBlendPercent = 36,
  className = '',
}) => {
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const currentWeightsRef = useRef<number[]>([]);
  const currentColorsRef = useRef<number[]>([]);
  const rafIdRef = useRef<number | null>(null);

  const chars = Array.from(label);

  useEffect(() => {
    currentWeightsRef.current = chars.map(() => fromWeight);
    currentColorsRef.current = chars.map(() => 0);

    const step = () => {
      let needsAnotherFrame = false;
      const { x, y, active } = pointerRef.current;

      letterRefs.current.forEach((el, idx) => {
        if (!el) return;

        let targetWeight = fromWeight;
        let targetBlend = 0;

        if (active) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(x - cx, y - cy);
          const factor = computeFalloff(dist, radius, falloff);
          targetWeight = fromWeight + (toWeight - fromWeight) * factor;
          targetBlend = factor * accentBlendPercent;
        }

        const prevWeight = currentWeightsRef.current[idx] ?? fromWeight;
        const nextWeight = prevWeight + (targetWeight - prevWeight) * 0.24;
        const settledWeight = Math.abs(targetWeight - nextWeight) < 0.5;
        const appliedWeight = settledWeight ? targetWeight : nextWeight;
        currentWeightsRef.current[idx] = appliedWeight;

        const prevBlend = currentColorsRef.current[idx] ?? 0;
        const nextBlend = prevBlend + (targetBlend - prevBlend) * 0.24;
        const settledBlend = Math.abs(targetBlend - nextBlend) < 0.25;
        const appliedBlend = settledBlend ? targetBlend : nextBlend;
        currentColorsRef.current[idx] = appliedBlend;

        el.style.fontVariationSettings = `'wght' ${Math.round(appliedWeight)}`;
        el.style.fontWeight = `${Math.round(appliedWeight)}`;
        el.style.color =
          appliedBlend > 0.5
            ? `color-mix(in srgb, var(--accent) ${appliedBlend.toFixed(1)}%, var(--ink-primary))`
            : '';

        if (!settledWeight || !settledBlend || active) {
          needsAnotherFrame = true;
        }
      });

      if (needsAnotherFrame) {
        rafIdRef.current = window.requestAnimationFrame(step);
      } else {
        rafIdRef.current = null;
      }
    };

    const ensureRunning = () => {
      if (rafIdRef.current === null) {
        rafIdRef.current = window.requestAnimationFrame(step);
      }
    };

    const targetEl = containerRef.current;
    if (!targetEl) return;

    const onPointerMove = (e: PointerEvent) => {
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
      ensureRunning();
    };

    const onPointerLeave = () => {
      pointerRef.current.active = false;
      ensureRunning();
    };

    targetEl.addEventListener('pointermove', onPointerMove);
    targetEl.addEventListener('pointerleave', onPointerLeave);

    return () => {
      targetEl.removeEventListener('pointermove', onPointerMove);
      targetEl.removeEventListener('pointerleave', onPointerLeave);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [accentBlendPercent, containerRef, falloff, fromWeight, label, radius, toWeight]);

  return (
    <span className={`inline-flex items-baseline whitespace-nowrap ${className}`}>
      <span className="visually-hidden">{label}</span>
      <span aria-hidden="true" className="inline-flex items-baseline">
        {chars.map((char, idx) => (
          <span
            key={`${idx}-${char}`}
            ref={(el) => {
              letterRefs.current[idx] = el;
            }}
            className="inline-block will-change-[font-variation-settings]"
            style={{
              fontVariationSettings: `'wght' ${fromWeight}`,
              fontWeight: fromWeight,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  );
};

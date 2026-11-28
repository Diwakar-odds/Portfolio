import React, { useEffect, useRef } from 'react';

export interface FontAxisRange {
  axis: 'wght' | 'wdth' | 'opsz' | 'slnt' | 'GRAD' | string;
  from: number;
  to: number;
}

interface VariableProximityTextProps {
  label: string;
  containerRef: React.RefObject<HTMLElement | null>;
  axes?: FontAxisRange[];
  radius?: number;
  falloff?: 'linear' | 'exponential' | 'gaussian';
  accentBlendPercent?: number;
  className?: string;
}

const DEFAULT_AXES: FontAxisRange[] = [
  { axis: 'wght', from: 700, to: 1000 },
  { axis: 'wdth', from: 102, to: 148 },
  { axis: 'opsz', from: 96, to: 144 },
];

const computeFalloff = (distance: number, radius: number, falloff: 'linear' | 'exponential' | 'gaussian'): number => {
  if (distance >= radius) return 0;
  const norm = Math.min(Math.max(1 - distance / radius, 0), 1);
  if (falloff === 'exponential') return norm * norm;
  if (falloff === 'gaussian') return Math.exp(-((distance / (radius * 0.5)) ** 2));
  return norm;
};

const formatAxes = (axes: FontAxisRange[], values?: number[]): string =>
  axes
    .map((item, idx) => `'${item.axis}' ${Math.round(values ? values[idx] : item.from)}`)
    .join(', ');

/**
 * Multi-axis cursor-reactive variable font proximity typography.
 * Maps Euclidean pointer-to-glyph distance to continuous font-variation-settings
 * (e.g. wght, wdth, opsz) at 60fps using requestAnimationFrame lerp.
 */
export const VariableProximityText: React.FC<VariableProximityTextProps> = ({
  label,
  containerRef,
  axes = DEFAULT_AXES,
  radius = 150,
  falloff = 'gaussian',
  accentBlendPercent = 42,
  className = '',
}) => {
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({ x: 0, y: 0, active: false });
  const currentAxesRef = useRef<number[][]>([]);
  const currentColorsRef = useRef<number[]>([]);
  const rafIdRef = useRef<number | null>(null);

  const chars = Array.from(label);
  const axesKey = axes.map((a) => `${a.axis}:${a.from}-${a.to}`).join('|');

  useEffect(() => {
    currentAxesRef.current = chars.map(() => axes.map((a) => a.from));
    currentColorsRef.current = chars.map(() => 0);

    const step = () => {
      let needsAnotherFrame = false;
      const { x, y, active } = pointerRef.current;

      letterRefs.current.forEach((el, idx) => {
        if (!el) return;

        let factor = 0;
        if (active) {
          const rect = el.getBoundingClientRect();
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dist = Math.hypot(x - cx, y - cy);
          factor = computeFalloff(dist, radius, falloff);
        }

        const prevAxes = currentAxesRef.current[idx] ?? axes.map((a) => a.from);
        const nextAxes = axes.map((a, axisIdx) => {
          const target = a.from + (a.to - a.from) * factor;
          const next = prevAxes[axisIdx] + (target - prevAxes[axisIdx]) * 0.24;
          const settled = Math.abs(target - next) < 0.4;
          if (!settled) needsAnotherFrame = true;
          return settled ? target : next;
        });
        currentAxesRef.current[idx] = nextAxes;

        const targetBlend = factor * accentBlendPercent;
        const prevBlend = currentColorsRef.current[idx] ?? 0;
        const nextBlend = prevBlend + (targetBlend - prevBlend) * 0.24;
        const settledBlend = Math.abs(targetBlend - nextBlend) < 0.25;
        const appliedBlend = settledBlend ? targetBlend : nextBlend;
        currentColorsRef.current[idx] = appliedBlend;
        if (!settledBlend) needsAnotherFrame = true;

        el.style.fontVariationSettings = formatAxes(axes, nextAxes);
        el.style.color =
          appliedBlend > 0.5
            ? `color-mix(in srgb, var(--accent) ${appliedBlend.toFixed(1)}%, var(--ink-primary))`
            : '';

        if (active) needsAnotherFrame = true;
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
  }, [accentBlendPercent, axesKey, containerRef, falloff, label, radius]);

  const initialVariation = formatAxes(axes);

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
              fontVariationSettings: initialVariation,
            }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </span>
    </span>
  );
};

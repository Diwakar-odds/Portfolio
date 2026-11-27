import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { PROFILE } from '../data/portfolioData';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      setDone(true);
      onComplete();
      return;
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setDone(true);
        onComplete();
      },
    });

    tl.to(counter, {
      val: 100,
      duration: 0.72,
      ease: 'power2.out',
      onUpdate: () => setCount(Math.round(counter.val)),
    }).to('.preloader-curtain', {
      yPercent: -100,
      duration: 0.55,
      ease: 'expo.inOut',
      delay: 0.08,
    });

    return () => {
      tl.kill();
    };
  }, [onComplete]);

  if (done) return null;

  return (
    <div className="preloader-curtain" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-[var(--border-hairline)] pb-4">
        <span className="font-mono-label text-[var(--ink-secondary)]">
          {PROFILE.monogram} // SYSTEMS INDEX v2.0
        </span>
        <button
          type="button"
          onClick={() => {
            setDone(true);
            onComplete();
          }}
          className="font-mono-label px-3 py-1 border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
        >
          SKIP [ESC]
        </button>
      </div>

      <div className="my-auto flex flex-col gap-2">
        <div className="font-mono-label text-[var(--accent)]">INITIALIZING PORTFOLIO ARCHITECTURE</div>
        <div className="text-[clamp(3.2rem,9vw,7.5rem)] font-bold tracking-tighter leading-none font-[var(--font-display)] tabular-nums">
          {String(count).padStart(3, '0')}
          <span className="text-[var(--accent)]">%</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs font-mono text-[var(--ink-muted)] pt-4 border-t border-[var(--border-hairline)]">
        <span>PYTHON · AGENTIC AI · SYSTEMS</span>
        <span>KANPUR / INDIA</span>
      </div>
    </div>
  );
};

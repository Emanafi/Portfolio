import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const BOOT = [
  'mounting vector store',
  'warming 31 agent tools',
  'validating schemas',
  'calibrating particle field',
  'signal acquired',
];

export const Preloader = ({ onDone }) => {
  const root = useRef(null);
  const [pct, setPct] = useState(0);
  const [line, setLine] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const state = { v: 0 };
    const tl = gsap.timeline();
    tl.to(state, {
      v: 100,
      duration: reduced ? 0.4 : 2.1,
      ease: 'power2.inOut',
      onUpdate: () => {
        const v = Math.round(state.v);
        setPct(v);
        setLine(Math.min(BOOT.length - 1, Math.floor((v / 100) * BOOT.length)));
      },
    })
      .to('.pl-bar', { scaleX: 1, duration: 0.3, ease: 'power2.out' }, '<85%')
      .to('.pl-num', { yPercent: -110, duration: 0.6, ease: 'power3.in' }, '+=0.15')
      .to('.pl-meta', { opacity: 0, duration: 0.3 }, '<')
      .to(root.current, {
        clipPath: 'inset(0 0 100% 0)',
        duration: 1,
        ease: 'expo.inOut',
        onStart: onDone,
      }, '-=0.2')
      .set(root.current, { display: 'none' });
    return () => tl.kill();
  }, [onDone]);

  return (
    <div
      ref={root}
      className="fixed inset-0 z-[200] flex flex-col justify-between bg-[#050507] p-[var(--gutter)]"
      style={{ clipPath: 'inset(0 0 0 0)' }}
      role="status"
      aria-label="Loading"
    >
      <div className="pl-meta flex justify-between eyebrow">
        <span>EM / Portfolio — 2026</span>
        <span>San Jose, CA</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <div className="pl-meta font-mono text-xs text-ink-dim">
          {BOOT.slice(0, line + 1).map((b, i) => (
            <div key={b} className={i === line ? 'text-acid' : ''}>
              <span className="text-ink-faint">[{String(i).padStart(2, '0')}]</span> {b}
              {i === line && pct < 100 ? '…' : i < line || pct === 100 ? ' ✓' : ''}
            </div>
          ))}
        </div>
        <div className="overflow-hidden">
          <div className="pl-num font-display text-[clamp(96px,22vw,320px)] font-extrabold leading-[0.8] tracking-tighter tabular-nums">
            {pct}
            <span className="text-acid">%</span>
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 h-[2px] w-full origin-left bg-acid pl-bar" style={{ transform: `scaleX(${pct / 100})` }} />
    </div>
  );
};

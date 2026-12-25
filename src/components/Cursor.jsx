import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { isTouch } from '../lib/field';

/** Blend-mode ring that grows over interactive elements and shows a label from data-cursor-label. */
export const Cursor = () => {
  const dot = useRef(null);
  const ring = useRef(null);
  const [label, setLabel] = useState('');

  useEffect(() => {
    if (isTouch()) return undefined;
    const dx = gsap.quickTo(dot.current, 'x', { duration: 0.08 });
    const dy = gsap.quickTo(dot.current, 'y', { duration: 0.08 });
    const rx = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' });
    const ry = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' });

    const move = (e) => { dx(e.clientX); dy(e.clientY); rx(e.clientX); ry(e.clientY); };
    const over = (e) => {
      const t = e.target.closest('a, button, input, textarea, [data-cursor]');
      const l = t?.closest('[data-cursor-label]')?.dataset.cursorLabel || '';
      setLabel(l);
      gsap.to(ring.current, {
        scale: t ? (l ? 3.2 : 1.9) : 1,
        backgroundColor: t ? 'rgba(237,236,230,1)' : 'rgba(237,236,230,0)',
        duration: 0.35, ease: 'power3',
      });
      gsap.to(dot.current, { scale: t ? 0 : 1, duration: 0.2 });
    };
    const down = () => gsap.to(ring.current, { scale: '*=0.75', duration: 0.15, yoyo: true, repeat: 1 });
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerover', over);
    window.addEventListener('pointerdown', down);
    return () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerover', over);
      window.removeEventListener('pointerdown', down);
    };
  }, []);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] hidden [@media(hover:hover)]:block" style={{ mixBlendMode: 'difference' }}>
      <div ref={dot} className="absolute left-0 top-0 -ml-[3px] -mt-[3px] h-[6px] w-[6px] rounded-full bg-[#edece6]" />
      <div
        ref={ring}
        className="absolute left-0 top-0 -ml-5 -mt-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#edece6]"
      >
        <span className="font-mono text-[4px] font-semibold uppercase tracking-widest text-black">{label}</span>
      </div>
    </div>
  );
};

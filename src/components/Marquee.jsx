import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { isTouch, prefersReducedMotion } from '../lib/field';

const LOOP_MS = 38000;

// Drawn rather than typed: iOS turns the ✳ character into a green emoji tile.
const Star = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[clamp(20px,2.4vw,36px)] w-[clamp(20px,2.4vw,36px)] shrink-0 text-acid" fill="none" stroke="currentColor" strokeWidth="2.6">
    <path d="M12 1v22M1 12h22M4.2 4.2l15.6 15.6M19.8 4.2L4.2 19.8" />
  </svg>
);

/**
 * Loops a row by moving each word on its own. The whole row is ~10,800px wide on a phone (32,400
 * device px), more than a GPU texture holds, and iOS Safari leaves a layer that size blank.
 */
const loopRow = (track, reverse) => {
  const [group, copy] = track.children;
  let anims = [];
  let width = 0;
  let view = 0;
  const build = () => {
    const w = group.getBoundingClientRect().width;
    const v = track.parentElement.clientWidth;
    if (!w || (w === width && v === view)) return;
    const at = anims[0]?.currentTime ?? 0;
    width = w; view = v;
    anims.forEach((a) => a.cancel());
    const words = [...group.children, ...copy.children];
    // the copy only has to cover one screen past the loop point; the rest would be wasted layers
    words.forEach((el) => { el.style.visibility = ''; });
    const start = track.getBoundingClientRect().left;
    const used = words.filter((el) => {
      const on = el.getBoundingClientRect().left - start < w + v;
      if (!on) el.style.visibility = 'hidden';
      return on;
    });
    const frames = [{ transform: 'translate3d(0,0,0)' }, { transform: `translate3d(${-w}px,0,0)` }];
    anims = used.map((el) => el.animate(frames, { duration: LOOP_MS, iterations: Infinity, direction: reverse ? 'reverse' : 'normal' }));
    anims.forEach((a) => { a.currentTime = at; });
  };
  const ro = new ResizeObserver(build); // fires on mount, on font load and on resize
  ro.observe(group);
  ro.observe(track.parentElement);
  return () => { ro.disconnect(); anims.forEach((a) => a.cancel()); };
};

/** Two counter-scrolling bands that skew with scroll velocity. */
export const Marquee = ({ items, outline = false }) => {
  const root = useRef(null);
  useEffect(() => {
    const max = isTouch() ? 2.5 : 6; // flicks are fast: a full tilt would swing the band into the text below
    const skew = gsap.quickTo(root.current, 'skewY', { duration: 0.5, ease: 'power3' });
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => skew(gsap.utils.clamp(-max, max, self.getVelocity() / -300)),
    });
    // the last velocity reading is rarely 0, so straighten up once scrolling ends
    const rest = () => skew(0);
    ScrollTrigger.addEventListener('scrollEnd', rest);
    return () => { st.kill(); ScrollTrigger.removeEventListener('scrollEnd', rest); };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const stops = [...root.current.querySelectorAll('.marquee-track')].map((t, i) => loopRow(t, i === 1));
    return () => stops.forEach((stop) => stop());
  }, []);

  const row = (reverse) => (
    <div className="marquee-track">
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
          {items.map((w) => (
            <span key={w + k} className="flex shrink-0 items-center">
              <span className={`px-6 font-display text-[clamp(44px,8vw,120px)] font-extrabold uppercase leading-none tracking-tight ${outline || reverse ? 'outline-text' : ''}`}>
                {w}
              </span>
              <Star />
            </span>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <div ref={root} className="marquee relative z-10 overflow-hidden border-y border-line bg-bg/70 py-6 backdrop-blur-[2px]">
      {row(false)}
      <div className="mt-2">{row(true)}</div>
    </div>
  );
};

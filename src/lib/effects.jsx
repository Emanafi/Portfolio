import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { isTouch, prefersReducedMotion } from './field';

const GLYPHS = '!<>-_\\/[]{}—=+*^?#ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';

/** Decodes text from random glyphs into the real string. Re-runs whenever `text` changes. */
export function useScramble(text, { duration = 900, delay = 0, start = true } = {}) {
  const [out, setOut] = useState(start ? '' : text);
  useEffect(() => {
    if (!start) return undefined;
    let raf;
    let t0;
    const len = text.length;
    const step = (now) => {
      if (!t0) t0 = now + delay;
      const p = Math.max(0, (now - t0) / duration);
      let s = '';
      for (let i = 0; i < len; i++) {
        const reveal = i / len;
        if (p >= reveal + 0.25 || text[i] === ' ') s += text[i];
        else if (p >= reveal - 0.1) s += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        else s += ' ';
      }
      setOut(s);
      if (p < 1.25) raf = requestAnimationFrame(step);
      else setOut(text);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [text, duration, delay, start]);
  return out;
}

export const Scramble = ({ text, className, ...opts }) => {
  const out = useScramble(text, opts);
  return (
    <span className={className} role="img" aria-label={text}>
      <span aria-hidden="true">{out || '\u00a0'}</span>
    </span>
  );
};

/**
 * Entrance animations for touch screens. ScrollTrigger works from cached positions and waits for
 * scroll events, so on phones a reveal could fire late or never and leave text invisible. These
 * observe the real elements instead, and anything a fast flick has already carried well into view
 * is shown at once. Returns a cleanup function.
 */
export function onEnter(targets, play) {
  const io = new IntersectionObserver((entries) => {
    const seen = entries.filter((e) => e.isIntersecting);
    seen.forEach((e, i) => {
      io.unobserve(e.target);
      play(e.target, i, e.boundingClientRect.top < window.innerHeight * 0.5);
    });
  }, { rootMargin: '100000px 0px 0px 0px' }); // everything above the fold line counts, even if jumped past
  gsap.utils.toArray(targets).forEach((el) => io.observe(el));
  return () => io.disconnect();
}

export function revealOnTouch(targets, from = { y: 28 }) {
  if (prefersReducedMotion()) return () => {};
  const els = gsap.utils.toArray(targets);
  gsap.set(els, { ...from, opacity: 0 });
  const stop = onEnter(els, (el, i, late) => gsap.to(el, {
    x: 0, y: 0, scale: 1, opacity: 1, ease: 'power3.out', clearProps: 'transform,opacity',
    duration: late ? 0.2 : 0.8, delay: late ? 0 : Math.min(i, 4) * 0.07,
  }));
  return () => { stop(); gsap.killTweensOf(els); gsap.set(els, { clearProps: 'transform,opacity' }); };
}

/** Splits a string into per-character spans for GSAP. */
export const SplitChars = ({ text, className = '', charClass = '' }) => {
  // Group characters by word so lines only ever break between words.
  const words = text.split(/(\s+)/);
  let k = 0;
  return (
    <span className={className} role="img" aria-label={text}>
      {words.map((w, wi) =>
        /^\s+$/.test(w) ? (
          <span key={wi} aria-hidden="true" className={`split-char ${charClass}`}>{'\u00a0'}</span>
        ) : (
          <span key={wi} aria-hidden="true" className="inline-block whitespace-nowrap">
            {Array.from(w).map((c) => (
              <span key={k++} className={`split-char ${charClass}`}>{c}</span>
            ))}
          </span>
        ),
      )}
    </span>
  );
};

/** Element drifts toward the cursor while hovered. */
export function useMagnetic(strength = 0.35) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || isTouch()) return undefined;
    const xTo = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const move = (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    };
    const leave = () => { xTo(0); yTo(0); };
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
    };
  }, [strength]);
  return ref;
}

export const Magnetic = ({ as: Tag = 'a', strength, className, children, ...rest }) => {
  const ref = useMagnetic(strength);
  return (
    <Tag ref={ref} className={className} data-cursor="hover" {...rest}>
      {children}
    </Tag>
  );
};

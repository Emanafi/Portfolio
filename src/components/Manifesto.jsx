import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { manifesto, stats } from '../data/content';
import { revealOnTouch } from '../lib/effects';
import { isTouch } from '../lib/field';

gsap.registerPlugin(ScrollTrigger);

const Stat = ({ s, i }) => {
  const num = useRef(null);
  useEffect(() => {
    const o = { v: 0 };
    const tw = gsap.to(o, {
      v: s.value,
      duration: 2,
      ease: 'power3.out',
      scrollTrigger: { trigger: num.current, start: 'top bottom' },
      onUpdate: () => { if (num.current) num.current.textContent = Math.round(o.v); },
    });
    return () => tw.kill();
  }, [s.value]);

  return (
    <div className="stat group relative border-t border-line pt-5">
      <span className="eyebrow !text-[10px]">{String(i + 1).padStart(2, '0')}</span>
      <div className="mt-3 font-display text-[clamp(52px,7vw,104px)] font-extrabold leading-none tracking-tighter tabular-nums">
        <span className="text-ink-dim">{s.prefix}</span>
        <span ref={num}>{s.value}</span>
        <span className="text-acid">{s.suffix}</span>
      </div>
      <p className="mt-3 max-w-[22ch] text-sm leading-snug text-ink-dim">{s.label}</p>
      <span className="absolute left-0 top-0 h-px w-0 bg-acid transition-all duration-700 group-hover:w-full" />
    </div>
  );
};

export const Manifesto = () => {
  const root = useRef(null);
  const words = manifesto.split(' ');
  // words to give the accent treatment
  const accent = new Set(['real', 'data', 'approval', 'gates.', 'schema', 'cites', 'sources.', 'measured,']);

  useEffect(() => {
    const stopReveal = isTouch() ? revealOnTouch(root.current.querySelectorAll('.stat')) : undefined;
    const ctx = gsap.context(() => {
      if (isTouch()) {
        // still lights up word by word, but legible throughout and done before mid-screen
        gsap.fromTo('.mword', { opacity: 0.4 }, {
          opacity: 1, stagger: 0.1, ease: 'none',
          scrollTrigger: { trigger: '.mtext', start: 'top 90%', end: 'bottom 90%', scrub: 0.3 },
        });
        return;
      }
      gsap.fromTo(
        '.mword',
        { opacity: 0.1, filter: 'blur(4px)' },
        {
          opacity: 1, filter: 'blur(0px)', stagger: 0.1, ease: 'none',
          scrollTrigger: { trigger: '.mtext', start: 'top 80%', end: 'bottom 45%', scrub: true },
        },
      );
      gsap.from('.stat', {
        y: 60, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.08,
        scrollTrigger: { trigger: '.stats', start: 'top 85%' },
      });
    }, root);
    return () => { stopReveal?.(); ctx.revert(); };
  }, []);

  return (
    <section ref={root} id="manifesto" data-shape="1" className="relative z-10 px-[var(--gutter)] py-24 md:py-[18vh]">
      <div className="mb-10 flex items-center gap-4">
        <span className="eyebrow">(01) Manifesto</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <p className="mtext max-w-[22ch] font-display text-[clamp(34px,5.6vw,92px)] font-bold leading-[1.02] tracking-[-0.03em] sm:max-w-none">
        {words.map((w, i) => (
          <span key={i} className={`mword inline-block mr-[0.25em] ${accent.has(w) ? 'font-serif font-normal italic text-acid tracking-normal' : ''}`}>
            {w + ' ' /* keeps the words apart when read as plain text */}
          </span>
        ))}
      </p>

      <div className="stats mt-16 md:mt-[14vh] grid grid-cols-1 gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((s, i) => <Stat key={s.label} s={s} i={i} />)}
      </div>
    </section>
  );
};

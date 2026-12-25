import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { experience } from '../data/content';
import { revealOnTouch } from '../lib/effects';
import { isTouch } from '../lib/field';

gsap.registerPlugin(ScrollTrigger);

const chapters = [...experience].reverse(); // tell it as a story: 2018 → now

const Panel = ({ e, i }) => (
  <article className="xp-panel relative flex w-full shrink-0 flex-col justify-center px-[var(--gutter)] py-20 lg:min-h-[100svh] lg:w-[78vw] lg:py-0">
    <span
      aria-hidden="true"
      className="xp-year pointer-events-none absolute -top-[0.08em] right-[var(--gutter)] select-none font-display text-[clamp(64px,21vw,440px)] font-extrabold leading-none tracking-tighter outline-text lg:top-auto lg:bottom-[4vh] lg:text-[clamp(140px,26vw,440px)]"
    >
      {e.year}
    </span>

    <div className="relative max-w-3xl">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <span className="font-mono text-xs text-acid">CH.{String(i + 1).padStart(2, '0')}</span>
        <span className="chip">{e.period}</span>
        {i === chapters.length - 1 && <span className="chip !border-acid/40 !text-acid">● current</span>}
      </div>
      <h3 className="font-display text-[clamp(32px,9.5vw,96px)] lg:text-[clamp(40px,6vw,96px)] font-extrabold leading-[0.9] tracking-[-0.035em]">{e.company}</h3>
      <p className="mt-3 font-serif text-[clamp(22px,2.4vw,36px)] italic text-ink-dim">{e.role}</p>
      <p className="mt-6 max-w-2xl text-[15px] leading-relaxed text-ink">{e.blurb}</p>
      <ul className="mt-8 grid gap-4 md:grid-cols-2">
        {e.highlights.map((h, k) => (
          <li key={k} className="xp-hl group relative border-l border-line pl-4 text-sm leading-relaxed text-ink-dim transition-colors hover:text-ink">
            <span className="absolute -left-px top-0 h-0 w-px bg-acid transition-all duration-500 group-hover:h-full" />
            {h}
          </li>
        ))}
      </ul>
      <div className="mt-8 flex flex-wrap gap-2">
        {e.tags.map((t) => <span key={t} className="chip">{t + ' '}</span>)}
      </div>
    </div>
  </article>
);

export const Experience = () => {
  const root = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const distance = () => track.current.scrollWidth - window.innerWidth;
      const tween = gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (self) => gsap.set(bar.current, { scaleX: self.progress }),
        },
      });
      gsap.utils.toArray('.xp-panel').forEach((p) => {
        gsap.fromTo(p.querySelector('.xp-year'), { xPercent: 30 }, {
          xPercent: -30, ease: 'none',
          scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left right', end: 'right left', scrub: true },
        });
        gsap.from(p.querySelectorAll('.xp-hl'), {
          y: 40, opacity: 0, stagger: 0.08, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: p, containerAnimation: tween, start: 'left 60%' },
        });
      });
    });
    mm.add('(max-width: 1023px)', () => {
      if (isTouch()) return revealOnTouch(root.current.querySelectorAll('.xp-hl'));
      gsap.utils.toArray('.xp-panel').forEach((p) => {
        gsap.from(p.querySelectorAll('.xp-hl'), {
          y: 30, opacity: 0, stagger: 0.06, duration: 0.8, ease: 'power3.out',
          scrollTrigger: { trigger: p, start: 'top 70%' },
        });
      });
      return undefined;
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} id="experience" data-shape="2" className="relative z-10 overflow-hidden bg-bg/40">
      <div className="absolute left-[var(--gutter)] right-[var(--gutter)] top-24 z-10 flex items-center gap-4">
        <span className="eyebrow">(03) Experience — 2018 → now</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <div ref={track} className="flex flex-col lg:h-[100svh] lg:flex-row">
        <div className="flex min-h-[60svh] w-full shrink-0 flex-col justify-center px-[var(--gutter)] pt-32 lg:w-[72vw] lg:pt-0 lg:pr-[6vw]">
          <h2 className="font-display text-[clamp(32px,9.6vw,150px)] lg:text-[clamp(48px,7.4vw,150px)] font-extrabold uppercase leading-[0.85] tracking-[-0.04em]">
            Support desk<br />
            <span className="font-serif font-normal normal-case italic text-ink-dim">to</span>{' '}
            <span className="iridescent">Principal.</span>
          </h2>
          <p className="mt-8 max-w-md text-[15px] leading-relaxed text-ink-dim">
            Eight years, three companies and one through-line: making messy data useful, then teaching machines to act on it.
            <span className="hidden lg:inline"> Keep scrolling, it moves sideways →</span>
          </p>
        </div>
        {chapters.map((e, i) => <Panel key={e.id} e={e} i={i} />)}
      </div>

      <div className="absolute bottom-8 left-[var(--gutter)] right-[var(--gutter)] hidden h-px bg-line lg:block">
        <div ref={bar} className="h-px origin-left bg-acid" style={{ transform: 'scaleX(0)' }} />
        <div className="mt-3 flex justify-between font-mono text-[10px] text-ink-dim">
          {chapters.map((c) => <span key={c.id}>{c.year + ' '}</span>)}
        </div>
      </div>
    </section>
  );
};

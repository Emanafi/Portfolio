import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { profile } from '../data/content';
import { Scramble, SplitChars } from '../lib/effects';
import { isTouch } from '../lib/field';

gsap.registerPlugin(ScrollTrigger);

const RoleCycler = ({ start }) => {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!start) return undefined;
    const id = setInterval(() => setI((v) => (v + 1) % profile.roles.length), 2800);
    return () => clearInterval(id);
  }, [start]);
  return <Scramble text={profile.roles[i]} start={start} duration={700} />;
};

export const Hero = ({ started }) => {
  const root = useRef(null);

  useEffect(() => {
    if (!started) return undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
      tl.from('.hero-line-1 .split-char', { yPercent: 120, rotate: 12, duration: 1.4, stagger: 0.06, clearProps: 'transform' }, 0.15)
        .from('.hero-line-2 .split-char', { yPercent: 120, rotate: -12, duration: 1.4, stagger: 0.05, clearProps: 'transform' }, 0.3)
        .from('.hero-fade', { y: 24, opacity: 0, duration: 1.2, stagger: 0.08 }, 0.7)
        .from('.hero-rule', { scaleX: 0, duration: 1.6, ease: 'expo.inOut' }, 0.4);

      // scroll: letters drift apart and dissolve into the field
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      if (isTouch()) {
        // same drift and dissolve, minus blur and letter-spacing (they repaint on every scroll
        // frame). The fade is back-loaded so the copy stays readable while it is on screen.
        const soft = { ...st, scrub: 0.4 };
        gsap.to('.hero-line-1', { xPercent: -18, scrollTrigger: soft });
        gsap.to('.hero-line-2', { xPercent: 14, scrollTrigger: soft });
        gsap.to('.hero-line-1, .hero-line-2, .hero-bottom', { opacity: 0, ease: 'power3.in', scrollTrigger: soft });
        return;
      }
      gsap.to('.hero-line-1', { xPercent: -18, letterSpacing: '0.08em', filter: 'blur(6px)', opacity: 0, scrollTrigger: st });
      gsap.to('.hero-line-2', { xPercent: 14, letterSpacing: '0.08em', filter: 'blur(6px)', opacity: 0, scrollTrigger: st });
      gsap.to('.hero-bottom', { yPercent: -60, opacity: 0, scrollTrigger: { ...st, end: '60% top' } });
    }, root);
    return () => ctx.revert();
  }, [started]);

  return (
    <section ref={root} id="top" data-shape="0" className="relative flex min-h-[100svh] flex-col justify-between px-[var(--gutter)] pb-8 pt-24">
      <div className="hero-fade flex items-start justify-between eyebrow">
        <span>Portfolio ’26 <span className="text-ink-faint">/</span> v3.0</span>
        <span className="hidden sm:inline text-right">37.3382° N<br />121.8863° W</span>
      </div>

      <h1 className="relative select-none font-display font-extrabold uppercase leading-[0.82] tracking-[-0.04em]" aria-label={profile.name}>
        <span className="split-line hero-line-1 text-[clamp(72px,min(21vw,40svh),360px)]">
          <SplitChars text={profile.first} />
        </span>{' '}
        <span className="split-line hero-line-2 -mt-[0.04em] text-right text-[clamp(40px,13.2vw,270px)] sm:text-[clamp(64px,min(12.4vw,30svh),270px)]">
          <span className="font-serif text-[0.5em] font-normal normal-case italic tracking-normal text-ink-dim align-top mr-[0.2em] hidden sm:inline-block translate-y-[0.35em]">
            {/* drawn in CSS so the heading's text stays "Elpi Manafi" */}
            <span className="split-char before:content-['&']" />
          </span>
          <SplitChars text={profile.last} charClass="iridescent" />
        </span>
      </h1>

      <div className="hero-bottom">
        <div className="hero-rule mb-6 h-px w-full origin-left bg-line" />
        <div className="grid gap-6 md:grid-cols-12 md:items-end">
          <div className="hero-fade md:col-span-5">
            <div className="mb-3 flex items-center gap-2 font-mono text-[13px] text-acid">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-acid shadow-[0_0_12px_var(--acid)]" />
              <span className="min-h-[1.2em]"><RoleCycler start={started} /></span>
            </div>
            <p className="max-w-md text-[15px] leading-relaxed text-ink md:text-ink-dim">{profile.summary}</p>
          </div>

          <div className="hero-fade md:col-span-4 md:col-start-7">
            <div className="glass inline-flex items-center gap-3 rounded-full px-4 py-2.5">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-acid opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-acid" />
              </span>
              <span className="font-mono text-[11px] uppercase tracking-[0.15em]">{profile.status}</span>
            </div>
          </div>

          <div className="hero-fade hidden md:col-span-2 md:col-start-11 md:flex md:flex-col md:items-end">
            <span className="eyebrow mb-3">Scroll</span>
            <span className="relative block h-16 w-px overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-acid animate-[scrollcue_1.8s_var(--ease-io)_infinite]" />
            </span>
          </div>
        </div>
      </div>
      <style>{`@keyframes scrollcue{0%{transform:translateY(-100%)}100%{transform:translateY(200%)}}`}</style>
    </section>
  );
};

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Copy } from 'lucide-react';
import { profile } from '../data/content';
import { Magnetic, onEnter, revealOnTouch, SplitChars } from '../lib/effects';
import { isTouch } from '../lib/field';

gsap.registerPlugin(ScrollTrigger);

const links = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
  { label: 'Resume.pdf', href: profile.resume },
  { label: profile.phone, href: `tel:${profile.phone.replace(/[^0-9]/g, '')}` },
];

export const Contact = ({ onCopy, scrollTo }) => {
  const root = useRef(null);

  useEffect(() => {
    const stops = [];
    const ctx = gsap.context(() => {
      const headline = gsap.from('.cta-line .split-char', {
        yPercent: 120, rotate: 8, stagger: 0.025, duration: 1.2, ease: 'expo.out', clearProps: 'transform',
        ...(isTouch() ? { paused: true } : { scrollTrigger: { trigger: '.cta', start: 'top 80%' } }),
      });
      if (isTouch()) {
        stops.push(onEnter('.cta', () => headline.play()), revealOnTouch('.cta-foot', { y: 20 }));
        return;
      }
      gsap.from('.cta-foot', { y: 28, opacity: 0, duration: 1, stagger: 0.08, ease: 'expo.out', scrollTrigger: { trigger: '.cta-foot', start: 'top bottom' } });
    }, root);
    return () => { stops.forEach((stop) => stop()); ctx.revert(); };
  }, []);

  return (
    <section ref={root} id="contact" data-shape="4" className="relative z-10 flex min-h-[100svh] flex-col justify-between px-[var(--gutter)] pb-8 pt-24 md:pt-[16vh]">
      <div className="flex items-center gap-4">
        <span className="eyebrow">(07) Contact</span>
        <span className="h-px flex-1 bg-line" />
      </div>

      <div className="cta py-12 md:py-0">
        <p className="mb-6 font-mono text-[13px] text-acid">● Open to conversations about agents, data platforms and hard problems</p>
        <h2 className="font-display font-extrabold uppercase leading-[0.82] tracking-[-0.05em]">
          <span className="cta-line split-line text-[clamp(52px,12vw,230px)]"><SplitChars text="Let’s build" /></span>
          <span className="cta-line split-line text-[clamp(52px,12vw,230px)]">
            <SplitChars text="the " charClass="font-serif font-normal normal-case italic tracking-normal text-ink-dim" />
            <SplitChars text="next" charClass="iridescent" />
            <SplitChars text="." charClass="text-acid" />
          </span>
        </h2>

        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Magnetic
            as="a"
            strength={0.25}
            href={`mailto:${profile.email}`}
            className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-line px-7 py-5 sm:px-10 sm:py-7"
            data-cursor-label="mail"
          >
            <span className="absolute inset-0 translate-y-full rounded-full bg-acid transition-transform duration-500 ease-[var(--ease-out)] group-hover:translate-y-0" />
            <span className="relative font-display text-[clamp(18px,3vw,40px)] font-bold tracking-tight transition-colors duration-500 group-hover:text-black">
              {profile.email}
            </span>
            <ArrowUpRight className="relative h-7 w-7 transition-all duration-500 group-hover:rotate-45 group-hover:text-black" />
          </Magnetic>
          <button onClick={onCopy} className="chip self-start md:self-auto" data-cursor="hover">
            <Copy className="h-3 w-3" /> copy email
          </button>
        </div>
      </div>

      <div>
        <div className="cta-foot grid grid-cols-2 gap-4 border-t border-line pt-6 md:grid-cols-4">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              target={l.href.startsWith('http') || l.href.endsWith('.pdf') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className="group flex items-center justify-between font-mono text-xs uppercase tracking-widest text-ink-dim transition-colors hover:text-ink"
            >
              <span className="relative">
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-acid transition-all duration-500 group-hover:w-full" />
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 opacity-40 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
            </a>
          ))}
        </div>
        <div className="cta-foot mt-10 flex flex-col gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-ink-faint sm:flex-row sm:items-center sm:justify-between">
          <span suppressHydrationWarning>© {new Date().getFullYear()} {profile.name} · {profile.location}</span>
          <span className="hidden md:inline">React · Three.js · GSAP · an unreasonable number of particles</span>
          <button onClick={() => scrollTo('top')} className="self-start text-ink-dim hover:text-acid sm:self-auto">Back to top ↑</button>
        </div>
      </div>
    </section>
  );
};

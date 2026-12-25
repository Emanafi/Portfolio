import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Lock } from 'lucide-react';
import { projects } from '../data/content';
import { ProjectVisual } from './ProjectVisual';
import { onEnter } from '../lib/effects';
import { isTouch } from '../lib/field';

gsap.registerPlugin(ScrollTrigger);

const Card = ({ p, i }) => {
  const ref = useRef(null);

  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return; // a swipe is not a hover: don't tilt the card under the finger
    const el = ref.current;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty('--mx', `${x * 100}%`);
    el.style.setProperty('--my', `${y * 100}%`);
    el.style.setProperty('--bx', `${x * 100}%`);
    el.style.setProperty('--by', `${y * 100}%`);
    gsap.to(el.querySelector('.card-inner'), { rotateY: (x - 0.5) * 6, rotateX: (0.5 - y) * 6, duration: 0.6, ease: 'power3' });
  };
  const onLeave = (e) => e.pointerType === 'mouse' && gsap.to(ref.current.querySelector('.card-inner'), { rotateY: 0, rotateX: 0, duration: 0.8, ease: 'elastic.out(1,0.5)' });

  return (
    <div className="proj-wrap relative flex items-start justify-center lg:sticky lg:top-[9vh] lg:h-[82vh] lg:min-h-[560px]" style={{ zIndex: i + 1 }}>
      <article
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="card proj-card relative h-full w-full [perspective:1400px]"
        data-cursor="hover"
      >
        <div
          className="card-inner relative grid h-full w-full overflow-hidden rounded-[28px] border border-line bg-[#0a0a0f] [transform-style:preserve-3d] grid-cols-1 lg:grid-cols-12"
          style={{ boxShadow: `0 40px 120px -40px hsla(${p.hue},100%,60%,0.35)` }}
        >
          <div className="relative z-10 flex min-w-0 flex-col justify-between p-5 sm:p-10 lg:col-span-6">
            <div>
              <div className="flex items-center gap-3">
                <span className="font-mono text-xs" style={{ color: `hsl(${p.hue},100%,68%)` }}>{p.index}</span>
                <span className="h-px w-8 shrink-0 bg-line" />
                <span className="eyebrow !text-[10px] min-w-0">{p.kicker}</span>
              </div>
              <h3 className="mt-5 font-display text-[clamp(28px,8vw,92px)] lg:text-[clamp(40px,5.5vw,92px)] font-extrabold leading-[0.88] tracking-[-0.04em]">{p.name}</h3>
              <p className="mt-5 max-w-lg text-[14px] leading-relaxed text-ink-dim sm:text-[15px]">{p.description}</p>
            </div>
            <div className="mt-6">
              <div className="mb-5 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl" style={{ color: `hsl(${p.hue},100%,68%)` }}>{p.metric.value}</span>
                <span className="font-mono text-[11px] uppercase tracking-widest text-ink-dim">{p.metric.label}</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {p.stack.map((s) => <span key={s} className="chip !text-[10px]">{s + ' '}</span>)}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                {p.links.length ? p.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-ink hover:text-acid">
                    {l.label} <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                )) : (
                  <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-widest text-ink-faint">
                    <Lock className="h-3 w-3" /> private repo · demo on request
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="relative h-[260px] border-t lg:h-auto border-line lg:col-span-6 lg:border-l lg:border-t-0">
            <div className="absolute inset-0" style={{ background: `radial-gradient(ellipse at 70% 30%, hsla(${p.hue},100%,55%,0.18), transparent 60%)` }} />
            <ProjectVisual type={p.visual} hue={p.hue} />
            <span className="absolute bottom-4 right-5 font-display text-[clamp(80px,12vw,180px)] font-extrabold leading-none outline-text">{p.index}</span>
          </div>
          <div className="holo" />
          <div className="proj-dim pointer-events-none absolute inset-0 rounded-[28px] bg-black opacity-0" />
        </div>
      </article>
    </div>
  );
};

export const Projects = () => {
  const root = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1024px)', () => {
      const cards = gsap.utils.toArray('.proj-wrap');
      cards.forEach((wrap, i) => {
        if (i === cards.length - 1) return;
        const card = wrap.querySelector('.proj-card');
        gsap.to(card, {
          scale: 0.9 - (cards.length - i) * 0.005,
          y: -30,
          ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 9%', scrub: true },
        });
        gsap.to(wrap.querySelector('.proj-dim'), {
          opacity: 0.65, ease: 'none',
          scrollTrigger: { trigger: cards[i + 1], start: 'top bottom', end: 'top 9%', scrub: true },
        });
      });
    }, root);
    let stopReveal;
    const ctx = gsap.context(() => {
      const title = gsap.from('.work-title .split-char', {
        yPercent: 110, stagger: 0.03, duration: 1.1, ease: 'expo.out', clearProps: 'transform',
        ...(isTouch() ? { paused: true } : { scrollTrigger: { trigger: '.work-title', start: 'top 80%' } }),
      });
      if (isTouch()) stopReveal = onEnter('.work-title', () => title.play());
    }, root);
    return () => { stopReveal?.(); ctx.revert(); mm.revert(); };
  }, []);

  const title = 'Selected work';
  return (
    <section ref={root} id="work" data-shape="3" className="relative z-10 px-[var(--gutter)] pb-[10vh] pt-24 md:pt-[16vh]">
      <div className="mb-10 flex items-center gap-4">
        <span className="eyebrow">(04) Selected work</span>
        <span className="h-px flex-1 bg-line" />
        <span className="eyebrow">{String(projects.length).padStart(2, '0')} builds</span>
      </div>
      <h2 className="work-title mb-[8vh] font-display text-[clamp(30px,8.6vw,190px)] font-extrabold uppercase leading-[0.85] tracking-[-0.045em] md:text-[clamp(56px,11vw,190px)]">
        <span className="split-line">
          {title.split(' ').map((word, w) => (
            <span key={w}>
              {w > 0 && ' '}
              <span className="inline-block whitespace-nowrap">
                {Array.from(word).map((c, i) => <span key={i} className="split-char">{c}</span>)}
              </span>
            </span>
          ))}
        </span>
        <span className="mt-2 block font-serif text-[17px] font-normal normal-case italic tracking-normal text-ink-dim md:mt-0 md:text-[0.28em]">
          — things I built after hours, because I couldn’t not.
        </span>
      </h2>
      <div className="space-y-[6vh]">
        {projects.map((p, i) => <Card key={p.id} p={p} i={i} />)}
      </div>
    </section>
  );
};

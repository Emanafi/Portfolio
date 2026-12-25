import { useEffect, useMemo, useRef, useState } from 'react';
import gsap from 'gsap';
import { skills } from '../data/content';
import { revealOnTouch } from '../lib/effects';
import { isTouch } from '../lib/field';

/** Drag-to-spin sphere of skill tags, rendered as DOM so it stays crisp and selectable. */
export const SkillSphere = () => {
  const stage = useRef(null);
  const tags = useRef([]);
  const [focus, setFocus] = useState(null);
  const focusRef = useRef(null);
  focusRef.current = focus;

  const items = useMemo(() => skills.flatMap((g) => g.items.map((name) => ({ name, group: g.group, color: g.color }))), []);

  useEffect(() => {
    const n = items.length;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const base = items.map((_, i) => {
      const y = 1 - (i / (n - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      return [Math.cos(golden * i) * r, y, Math.sin(golden * i) * r];
    });
    let rx = 0.3, ry = 0, vx = 0.0015, vy = 0.004, drag = false, lx = 0, ly = 0, raf = 0;
    const touch = isTouch();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const down = (e) => { drag = true; lx = e.clientX; ly = e.clientY; stage.current.setPointerCapture(e.pointerId); };
    const move = (e) => {
      if (!drag) return;
      vy = (e.clientX - lx) * 0.0008; vx = (e.clientY - ly) * -0.0008;
      lx = e.clientX; ly = e.clientY;
    };
    const up = () => { drag = false; };
    const el = stage.current;
    el.addEventListener('pointerdown', down);
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerup', up);
    el.addEventListener('pointercancel', up);

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const narrow = el.clientWidth < 520;
      const R = Math.min(el.clientWidth, el.clientHeight) * (narrow ? 0.32 : 0.42);
      const grow = narrow ? 0.45 : 0.65;
      if (!drag) { vx += (0.0012 - vx) * 0.02; vy += (0.0035 - vy) * 0.02; }
      if (!reduced) { rx += vx; ry += vy; }
      const cx = Math.cos(rx), sx = Math.sin(rx), cy = Math.cos(ry), sy = Math.sin(ry);
      base.forEach(([x, y, z], i) => {
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const y2 = y * cx - z1 * sx;
        const z2 = y * sx + z1 * cx;
        const tEl = tags.current[i];
        if (!tEl) return;
        const depth = (z2 + 1) / 2; // 0 back → 1 front
        const dim = focusRef.current && focusRef.current !== items[i].group;
        tEl.style.transform = `translate3d(${x1 * R}px, ${y2 * R}px, 0) translate(-50%, -50%) scale(${0.55 + depth * grow})`;
        tEl.style.opacity = dim ? 0.08 : 0.18 + depth * 0.82;
        tEl.style.zIndex = Math.round(depth * 100);
        if (!touch) tEl.style.filter = depth < 0.35 ? `blur(${(0.35 - depth) * 5}px)` : 'none';
      });
    };
    // only spin while on screen
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (e.isIntersecting) loop();
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      el.removeEventListener('pointerdown', down);
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerup', up);
      el.removeEventListener('pointercancel', up);
    };
  }, [items]);

  useEffect(() => {
    if (isTouch()) return revealOnTouch(stage.current, { scale: 0.75 });
    const ctx = gsap.context(() => {
      gsap.from(stage.current, {
        scale: 0.6, opacity: 0, duration: 1.6, ease: 'expo.out',
        scrollTrigger: { trigger: stage.current, start: 'top 80%' },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="stack" data-shape="1" className="relative z-10 px-[var(--gutter)] py-24 md:py-[16vh]">
      <div className="mb-10 flex items-center gap-4">
        <span className="eyebrow">(05) Stack</span>
        <span className="h-px flex-1 bg-line" />
        <span className="eyebrow">drag to spin</span>
      </div>
      <div className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-display text-[clamp(44px,6vw,96px)] font-extrabold leading-[0.9] tracking-[-0.04em]">
            {items.length} tools,<br />
            <span className="font-serif font-normal italic text-ink-dim">one</span> habit:
          </h2>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-ink-dim">
            pick the boring, proven thing, then make it measurable. <span className="[@media(hover:none)]:hidden">Hover</span><span className="hidden [@media(hover:none)]:inline">Tap</span> a group to light it up.
          </p>
          <ul className="mt-8 space-y-1 md:mt-10">
            {skills.map((g) => (
              <li key={g.group}>
                <button
                  onMouseEnter={() => setFocus(g.group)}
                  onMouseLeave={() => setFocus(null)}
                  onFocus={() => setFocus(g.group)}
                  onBlur={() => setFocus(null)}
                  onClick={() => setFocus((f) => (f === g.group ? null : g.group))}
                  className="group flex w-full items-center gap-4 border-b border-line py-3 text-left"
                >
                  <span className="h-2.5 w-2.5 rounded-full transition-transform group-hover:scale-150" style={{ background: g.color, boxShadow: `0 0 14px ${g.color}` }} />
                  <span className="font-display text-2xl font-bold tracking-tight transition-colors group-hover:text-white">{g.group}</span>
                  <span className="ml-auto font-mono text-xs text-ink-dim">{String(g.items.length).padStart(2, '0')}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div
          ref={stage}
          className="relative mx-auto aspect-square w-full max-w-[min(100%,80vh)] touch-pan-y select-none lg:col-span-8"
          data-cursor-label="drag"
          data-cursor="hover"
          role="img"
          aria-label={`Skills: ${items.map((i) => i.name).join(', ')}`}
        >
          <div className="absolute left-1/2 top-1/2 h-0 w-0">
            {items.map((it, i) => (
              <span
                key={it.name}
                ref={(el) => { tags.current[i] = el; }}
                className="absolute left-0 top-0 whitespace-nowrap rounded-full border px-3 py-1 font-mono text-[11px] sm:text-[14px] will-change-transform"
                style={{ borderColor: `${it.color}55`, color: it.color, background: 'rgba(5,5,7,0.6)' }}
              >
                {it.name + ' '}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

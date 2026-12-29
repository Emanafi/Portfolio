import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { AnimatePresence, motion } from 'framer-motion';
import { ParticleField } from './components/ParticleField';
import { Preloader } from './components/Preloader';
import { Cursor } from './components/Cursor';
import { Nav } from './components/Nav';
import { CommandPalette } from './components/CommandPalette';
import { Hero } from './components/Hero';
import { Marquee } from './components/Marquee';
import { Manifesto } from './components/Manifesto';
import { PipelineLab } from './components/PipelineLab';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { SkillSphere } from './components/SkillSphere';
import { AgentTerminal } from './components/AgentTerminal';
import { Contact } from './components/Contact';
import { field, isTouch, prefersReducedMotion } from './lib/field';
import { marquee, profile } from './data/content';

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
const ACIDS = ['212 255 58', '94 242 255', '255 106 213', '169 139 255', '255 177 58'];

export default function App() {
  const [started, setStarted] = useState(false);
  const [active, setActive] = useState('top');
  const [palette, setPalette] = useState(false);
  const [toast, setToast] = useState('');
  const lenis = useRef(null);
  const rail = useRef(null); // nav progress bar, written directly so scrolling never re-renders the page
  const prism = useRef(null);

  const say = useCallback((msg) => {
    setToast(msg);
    clearTimeout(say.t);
    say.t = setTimeout(() => setToast(''), 2400);
  }, []);

  // Smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync.
  // Touch devices keep native scrolling: Lenis would only add blocking touch listeners there.
  useEffect(() => {
    if (prefersReducedMotion() || isTouch()) return undefined;
    const l = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenis.current = l;
    if (import.meta.env.DEV) window.__lenis = l;
    l.stop();
    l.on('scroll', ScrollTrigger.update);
    const tick = (t) => l.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); l.destroy(); };
  }, []);

  // Each section tells the particle field which shape to become.
  useEffect(() => {
    // The active section is the last one whose top has crossed 55% of the viewport.
    // A pinned section is measured by its pin-spacer, which holds the full scroll length.
    const sections = gsap.utils.toArray('[data-shape]');
    let last = '';
    const update = () => {
      const line = window.innerHeight * 0.55;
      let cur = sections[0];
      for (const el of sections) {
        const box = el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : el;
        if (box.getBoundingClientRect().top <= line) cur = el;
      }
      if (cur.id !== last) {
        last = cur.id;
        field.target = Number(cur.dataset.shape);
        setActive(cur.id);
      }
    };
    const prog = ScrollTrigger.create({
      start: 0,
      end: 'max',
      onUpdate: (s) => { if (rail.current) rail.current.style.height = `${s.progress * 100}%`; update(); },
      onRefresh: update,
    });
    document.fonts?.ready.then(() => ScrollTrigger.refresh(true));
    return () => prog.kill();
  }, []);

  const onLoaded = useCallback(() => {
    setStarted(true);
    lenis.current?.start();
    window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, []);

  const scrollTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenis.current) lenis.current.scrollTo(el, { duration: 1.8, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else if (prefersReducedMotion()) el.scrollIntoView();
    else {
      // the same glide as Lenis on desktop; a finger on the screen takes over straight away
      const glide = gsap.to(window, { scrollTo: { y: el, autoKill: false }, duration: 1.8, ease: 'power3.out' });
      window.addEventListener('touchstart', () => glide.kill(), { passive: true, once: true });
    }
  }, []);

  const actions = useMemo(() => ({
    copyEmail: async () => {
      try { await navigator.clipboard.writeText(profile.email); say('Email copied to clipboard ✓'); }
      catch { say(profile.email); }
    },
    explode: () => {
      field.chaos = 1;
      say('💥 field detonated. It’ll pull itself back together.');
      setTimeout(() => { field.chaos = 0; }, 2200);
    },
    prismMode: () => {
      const root = document.documentElement;
      if (prism.current) {
        clearInterval(prism.current); prism.current = null;
        field.hue = 0; root.style.removeProperty('--acid'); root.style.removeProperty('--acid-rgb');
        say('Prism mode off.');
        return;
      }
      let k = 0;
      prism.current = setInterval(() => {
        k++;
        field.hue = k * 0.6;
        root.style.setProperty('--acid-rgb', ACIDS[k % ACIDS.length]);
        root.style.setProperty('--acid', `rgb(${ACIDS[k % ACIDS.length]})`);
      }, 600);
      say('Prism mode on. Everything is a gradient now.');
    },
  }), [say]);

  // Konami code
  useEffect(() => {
    let pos = 0;
    const onKey = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      pos = key === KONAMI[pos] ? pos + 1 : key === KONAMI[0] ? 1 : 0;
      if (pos === KONAMI.length) {
        pos = 0;
        actions.explode();
        if (!prism.current) actions.prismMode();
        say('↑↑↓↓←→←→BA: cheat code accepted. Prism mode on.');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [actions, say]);

  // Lock scroll under the palette
  useEffect(() => {
    if (palette) lenis.current?.stop(); else if (started) lenis.current?.start();
    if (!lenis.current) document.documentElement.classList.toggle('scroll-locked', palette);
  }, [palette, started]);

  return (
    <>
      <ParticleField />
      <div className="scanlines" aria-hidden="true" />
      <div className="grain" aria-hidden="true" />
      <Cursor />
      <Nav active={active} railRef={rail} onPalette={() => setPalette(true)} scrollTo={scrollTo} />
      <CommandPalette open={palette} setOpen={setPalette} scrollTo={scrollTo} actions={actions} />

      <main className="relative z-[2] overflow-x-clip">
        <Hero started={started} />
        <Marquee items={marquee} />
        <Manifesto />
        <PipelineLab />
        <Experience />
        <Projects />
        <SkillSphere />
        <AgentTerminal />
        <Contact onCopy={actions.copyEmail} scrollTo={scrollTo} />
      </main>

      <Preloader onDone={onLoaded} />

      <AnimatePresence>
        {toast && (
          <motion.div
            role="status"
            className="glass fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-1/2 z-[160] w-max max-w-[calc(100vw-32px)] -translate-x-1/2 rounded-full px-5 py-3 text-center font-mono text-xs text-ink"
            initial={{ y: 30, opacity: 0, x: '-50%' }}
            animate={{ y: 0, opacity: 1, x: '-50%' }}
            exit={{ y: 20, opacity: 0, x: '-50%' }}
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

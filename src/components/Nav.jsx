import { useEffect, useState } from 'react';
import { profile } from '../data/content';
import { Magnetic } from '../lib/effects';

export const SECTIONS = [
  { id: 'top', label: 'Index' },
  { id: 'manifesto', label: 'Manifesto' },
  { id: 'lab', label: 'Pipeline lab' },
  { id: 'experience', label: 'Experience' },
  { id: 'work', label: 'Selected work' },
  { id: 'stack', label: 'Stack' },
  { id: 'agent', label: 'Ask the agent' },
  { id: 'contact', label: 'Contact' },
];

const useClock = (tz) => {
  const [now, setNow] = useState(null); // set on mount: prerendered HTML can't know the time
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  return now?.toLocaleTimeString('en-US', { timeZone: tz, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
};

export const Nav = ({ active, progress, onPalette, scrollTo }) => {
  const time = useClock(profile.timezone);
  const idx = Math.max(0, SECTIONS.findIndex((s) => s.id === active));

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between px-[var(--gutter)] py-5 mix-blend-difference">
        <button onClick={() => scrollTo('top')} className="group flex items-center gap-3" aria-label="Back to top" data-cursor="hover">
          <span className="font-display text-xl font-extrabold tracking-tight text-[#edece6]">
            EM<span className="inline-block transition-transform duration-500 group-hover:rotate-[360deg] text-acid">*</span>
          </span>
        </button>

        <div className="hidden items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-[#edece6] md:flex" aria-live="polite">
          <span className="tabular-nums">{String(idx).padStart(2, '0')}</span>
          <span className="h-px w-10 bg-[#edece6]/40" />
          <span className="tabular-nums text-[#edece6]/50">{String(SECTIONS.length - 1).padStart(2, '0')}</span>
          <span className="ml-2">{SECTIONS[idx].label}</span>
        </div>

        <div className="flex items-center gap-2 sm:gap-4 text-[#edece6]">
          <span className="hidden font-mono text-[11px] tabular-nums tracking-widest lg:inline">
            SJC {time ?? '--:--:--'}
          </span>
          <button
            onClick={onPalette}
            className="chip !text-[#edece6] !border-[#edece6]/30"
            aria-label="Open menu"
            data-cursor="hover"
          >
            <kbd className="font-mono [@media(hover:none)]:hidden">⌘K</kbd>
            <span className="hidden font-mono uppercase tracking-widest [@media(hover:none)]:inline">Menu</span>
          </button>
          <Magnetic
            as="button"
            onClick={() => scrollTo('contact')}
            className="rounded-full bg-[#edece6] px-4 py-2 font-mono text-[11px] font-semibold uppercase tracking-widest text-black"
          >
            Let’s talk
          </Magnetic>
        </div>
      </header>

      {/* vertical progress rail */}
      <div className="fixed right-3 top-1/2 z-50 hidden h-[40vh] w-px -translate-y-1/2 bg-white/10 md:block" aria-hidden="true">
        <div className="absolute left-0 top-0 w-px bg-acid" style={{ height: `${progress * 100}%` }} />
        {SECTIONS.map((s, i) => (
          <button
            key={s.id}
            onClick={() => scrollTo(s.id)}
            tabIndex={-1}
            className={`absolute left-1/2 h-[7px] w-[7px] -translate-x-1/2 rounded-full border transition-all duration-300 ${
              i <= idx ? 'border-acid bg-acid' : 'border-white/30 bg-bg'
            } ${i === idx ? 'scale-150' : ''}`}
            style={{ top: `${(i / (SECTIONS.length - 1)) * 100}%`, marginTop: -3 }}
            data-cursor="hover"
          />
        ))}
      </div>
    </>
  );
};

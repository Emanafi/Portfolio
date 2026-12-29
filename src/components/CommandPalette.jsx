import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Copy, Download, Github, Linkedin, Sparkles, Zap, Bot, CornerDownLeft, Hash } from 'lucide-react';
import { profile } from '../data/content';
import { SECTIONS } from './Nav';
import { isTouch } from '../lib/field';

export const CommandPalette = ({ open, setOpen, scrollTo, actions }) => {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const input = useRef(null);

  const commands = useMemo(
    () => [
      ...SECTIONS.map((s) => ({ id: `go-${s.id}`, group: 'Navigate', label: `Go to ${s.label}`, icon: Hash, run: () => scrollTo(s.id) })),
      { id: 'ask', group: 'Do', label: 'Ask the agent a question', icon: Bot, run: () => scrollTo('agent') },
      { id: 'copy', group: 'Do', label: `Copy email: ${profile.email}`, icon: Copy, run: actions.copyEmail },
      { id: 'resume', group: 'Do', label: 'Download resume (PDF)', icon: Download, run: () => window.open(profile.resume, '_blank') },
      { id: 'gh', group: 'Links', label: 'Open GitHub', icon: Github, run: () => window.open(profile.github, '_blank', 'noopener') },
      { id: 'li', group: 'Links', label: 'Open LinkedIn', icon: Linkedin, run: () => window.open(profile.linkedin, '_blank', 'noopener') },
      { id: 'boom', group: 'Fun', label: 'Detonate the particle field', icon: Zap, run: actions.explode },
      { id: 'prism', group: 'Fun', label: 'Toggle prism mode', icon: Sparkles, run: actions.prismMode },
    ],
    [scrollTo, actions],
  );

  const list = commands.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setOpen]);

  useEffect(() => {
    if (!open) return;
    setQ(''); setSel(0);
    // On touch screens this is a menu: don't pop the keyboard over it.
    if (!isTouch()) setTimeout(() => input.current?.focus(), 30);
  }, [open]);
  useEffect(() => setSel(0), [q]);

  const run = (c) => { setOpen(false); setTimeout(c.run, 120); };
  const onKeyDown = (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setSel((s) => Math.min(list.length - 1, s + 1)); }
    if (e.key === 'ArrowUp') { e.preventDefault(); setSel((s) => Math.max(0, s - 1)); }
    if (e.key === 'Enter' && list[sel]) run(list[sel]);
  };

  let lastGroup = '';
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[150] flex touch-none items-start justify-center bg-black/60 px-4 pt-[10svh] backdrop-blur-sm sm:pt-[14vh]"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
          data-lenis-prevent
        >
          <motion.div
            role="dialog" aria-modal="true" aria-label="Command palette"
            className="glass w-full max-w-xl overflow-hidden rounded-2xl shadow-[0_40px_120px_-20px_rgba(169,139,255,0.35)]"
            initial={{ y: -20, scale: 0.96, opacity: 0 }} animate={{ y: 0, scale: 1, opacity: 1 }} exit={{ y: -10, scale: 0.98, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <span className="font-mono text-acid">❯</span>
              <input
                ref={input}
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Search commands…"
                className="w-full min-w-0 bg-transparent font-mono text-base text-ink placeholder:text-ink-dim focus:outline-none sm:text-sm"
                aria-label="Search commands"
              />
              <kbd className="chip !py-0.5 [@media(hover:none)]:hidden">esc</kbd>
              <button onClick={() => setOpen(false)} className="chip hidden !py-0.5 [@media(hover:none)]:inline-flex">close</button>
            </div>
            <ul className="max-h-[60svh] touch-pan-y overflow-y-auto overscroll-contain p-2 no-scrollbar sm:max-h-[50vh]">
              {list.length === 0 && <li className="px-4 py-6 text-center font-mono text-xs text-ink-dim">No matches. Try “agent”.</li>}
              {list.map((c, i) => {
                const Icon = c.icon;
                const header = c.group !== lastGroup ? (lastGroup = c.group) : null;
                return (
                  <li key={c.id}>
                    {header && <div className="px-3 pb-1 pt-3 eyebrow !text-[10px]">{header}</div>}
                    <button
                      onMouseEnter={() => setSel(i)}
                      onClick={() => run(c)}
                      className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                        i === sel ? 'bg-white/[0.07] text-ink' : 'text-ink-dim'
                      }`}
                    >
                      <Icon className={`h-4 w-4 ${i === sel ? 'text-acid' : ''}`} />
                      <span className="flex-1">{c.label}</span>
                      {i === sel ? <CornerDownLeft className="h-3.5 w-3.5 text-ink-dim" /> : <ArrowRight className="h-3.5 w-3.5 opacity-0" />}
                    </button>
                  </li>
                );
              })}
            </ul>
            <div className="flex justify-between border-t border-line px-5 py-2.5 font-mono text-[10px] text-ink-dim [@media(hover:none)]:hidden">
              <span>↑↓ navigate · ↵ run</span>
              <span>psst: ↑↑↓↓←→←→BA</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

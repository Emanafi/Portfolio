import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { knowledge } from '../data/content';
import { retrieve } from '../lib/retrieve';
import { revealOnTouch } from '../lib/effects';
import { field, isTouch } from '../lib/field';

const SUGGEST = [
  'What is he building right now?',
  'Tell me about the RAG system',
  'How does the agent handle writes?',
  'What happened at iCIMS?',
  'How do I contact him?',
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const EASTER = {
  help: 'Ask anything about Elpi’s work in plain English. Built-ins: help, clear, whoami, sudo hire elpi',
  whoami: 'visitor@portfolio: curious, clearly has good taste.',
  'sudo hire elpi': 'Permission granted. Opening a draft to elpi.manafi@gmail.com…',
  ls: 'manifesto.md  pipeline-lab/  experience/  work/  stack.json  agent.sh  contact.txt',
};

export const AgentTerminal = () => {
  const root = useRef(null);
  const scroller = useRef(null);
  const [log, setLog] = useState([
    { kind: 'sys', text: 'elpi-agent v3 · retrieval over Elpi’s record · runs in your browser · answers only what it can cite · type “help” for commands' },
  ]);
  const [q, setQ] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [log]);

  useEffect(() => {
    if (isTouch()) return revealOnTouch(root.current.querySelectorAll('.term'), { y: 48 });
    const ctx = gsap.context(() => {
      gsap.from('.term', { y: 100, rotateX: 14, opacity: 0, duration: 1.4, ease: 'expo.out', scrollTrigger: { trigger: root.current, start: 'top 70%' } });
    }, root);
    return () => ctx.revert();
  }, []);

  const push = (entry) => setLog((l) => [...l, entry]);
  const patchLast = (fn) => setLog((l) => [...l.slice(0, -1), fn(l[l.length - 1])]);

  const ask = async (question) => {
    const text = question.trim();
    if (!text || busy) return;
    setQ('');
    push({ kind: 'user', text });
    const cmd = text.toLowerCase();
    if (cmd === 'clear') { setLog([]); return; }
    if (EASTER[cmd]) {
      push({ kind: 'sys', text: EASTER[cmd] });
      if (cmd === 'sudo hire elpi') {
        field.pulseAt = field.time;
        setTimeout(() => { window.location.href = 'mailto:elpi.manafi@gmail.com?subject=We%20should%20talk'; }, 900);
      }
      return;
    }

    setBusy(true);
    await sleep(250);
    push({ kind: 'tool', text: `retrieve(query="${text.slice(0, 48)}${text.length > 48 ? '…' : ''}", k=3)` });
    await sleep(500);
    const hits = retrieve(text);
    const good = hits.filter((h) => h.score >= 0.28);
    push({ kind: 'hits', hits });
    await sleep(450);

    if (!good.length) {
      push({ kind: 'bot', text: 'I can’t find that in Elpi’s record, so I won’t guess. Try asking about his current role, agents, RAG, iCIMS or how to reach him.', cites: [] });
      setBusy(false);
      return;
    }
    const use = good.filter((h, i) => i === 0 || h.score >= good[0].score * 0.75).slice(0, 2);
    push({ kind: 'tool', text: `ground(sources=[${use.map((u) => u.id).join(', ')}])  ✓ every claim traced to a source` });
    await sleep(350);
    const answer = use.map((u) => u.text).join(' ');
    push({ kind: 'bot', text: '', cites: use.map((u) => u.title), streaming: true });
    const words = answer.split(' ');
    for (let i = 0; i < words.length; i++) {
      await sleep(18 + Math.random() * 26);
      patchLast((e) => ({ ...e, text: words.slice(0, i + 1).join(' ') }));
    }
    patchLast((e) => ({ ...e, streaming: false }));
    setBusy(false);
  };

  return (
    <section ref={root} id="agent" data-shape="4" className="relative z-10 px-[var(--gutter)] py-24 md:py-[16vh] [perspective:1600px]">
      <div className="mb-10 flex items-center gap-4">
        <span className="eyebrow">(06) Ask the agent</span>
        <span className="h-px flex-1 bg-line" />
      </div>
      <div className="mx-auto mb-10 max-w-4xl text-center md:mb-12">
        <h2 className="font-display text-[clamp(36px,10vw,120px)] md:text-[clamp(44px,7vw,120px)] font-extrabold leading-[0.88] tracking-[-0.045em]">
          Don’t read the resume.<br />
          <span className="font-serif font-normal italic text-acid">Interrogate</span> it.
        </h2>
      </div>

      <div className="term glass mx-auto max-w-4xl overflow-hidden rounded-3xl shadow-[0_60px_160px_-40px_rgba(94,242,255,0.25)]">
        <div className="flex items-center gap-3 border-b border-line px-4 py-3 sm:px-5">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          </div>
          <span className="min-w-0 flex-1 truncate text-center font-mono text-[11px] text-ink-dim">~/elpi — agent<span className="hidden sm:inline"> — 80×24</span></span>
          <span className={`shrink-0 font-mono text-[10px] ${busy ? 'text-acid' : 'text-ink-faint'}`}>{busy ? '● thinking' : '○ idle'}</span>
        </div>

        <div ref={scroller} className="h-[min(380px,55svh)] overflow-y-auto px-4 py-4 font-mono text-[12px] leading-relaxed no-scrollbar sm:h-[420px] sm:px-7 sm:py-5 sm:text-[12.5px]" data-lenis-prevent aria-live="polite">
          {log.map((e, i) => {
            if (e.kind === 'user') return <div key={i} className="mt-4 text-ink"><span className="text-acid">visitor ❯</span> {e.text}</div>;
            if (e.kind === 'sys') return <div key={i} className="mt-2 text-ink-dim">{e.text}</div>;
            if (e.kind === 'tool') return <div key={i} className="mt-2 text-violet">{'⚙\uFE0E'} {e.text}</div>;
            if (e.kind === 'hits') return (
              <div key={i} className="mt-1 space-y-0.5 pl-4">
                {e.hits.length === 0 && <div className="text-ink-faint">↳ 0 chunks matched</div>}
                {e.hits.map((h) => (
                  <div key={h.id} className="flex min-w-0 items-center gap-2 text-ink-dim">
                    <span>↳</span>
                    <span className="inline-block h-1 w-10 shrink-0 overflow-hidden rounded bg-white/10 sm:w-16">
                      <span className="block h-full bg-cyan" style={{ width: `${h.score * 100}%` }} />
                    </span>
                    <span className="tabular-nums text-cyan">{h.score.toFixed(2)}</span>
                    <span className="truncate">{h.title}</span>
                  </div>
                ))}
              </div>
            );
            return (
              <div key={i} className="mt-3 rounded-xl border border-line bg-white/[0.02] p-3 text-[12.5px] text-ink sm:p-4 sm:text-[13px]">
                <span className={e.streaming ? 'caret' : ''}>{e.text}</span>
                {!e.streaming && e.cites.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {e.cites.map((c, k) => <span key={c} className="chip !py-0.5 !text-[10px] !text-cyan">[{k + 1}] {c}</span>)}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="border-t border-line px-4 py-4 sm:px-7">
          <div data-lenis-prevent className="no-scrollbar -mx-4 mb-3 flex gap-1.5 overflow-x-auto overflow-y-hidden px-4 sm:mx-0 sm:flex-wrap sm:px-0">
            {SUGGEST.map((s) => (
              <button key={s} disabled={busy} onClick={() => ask(s)} className="chip shrink-0 whitespace-nowrap !text-[10.5px] disabled:opacity-40">{s}</button>
            ))}
          </div>
          <form onSubmit={(e) => { e.preventDefault(); ask(q); }} className="flex items-center gap-3">
            <span className="font-mono text-acid">❯</span>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ask about Elpi…"
              className="w-full min-w-0 bg-transparent font-mono text-base text-ink placeholder:text-ink-faint focus:outline-none sm:text-sm"
              aria-label="Ask the agent"
              maxLength={160}
            />
            <button type="submit" disabled={busy || !q.trim()} className="shrink-0 rounded-full bg-ink px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-widest text-black disabled:opacity-30">
              Send
            </button>
          </form>
        </div>
      </div>

      {/* The same facts without the typing, for people in a hurry and for search engines. */}
      <details className="group mx-auto mt-6 max-w-4xl" onToggle={() => ScrollTrigger.refresh()}>
        <summary className="chip list-none [&::-webkit-details-marker]:hidden" data-cursor="hover">
          <span className="text-acid transition-transform group-open:rotate-45">+</span> read everything the agent knows
        </summary>
        <dl className="glass mt-6 grid gap-x-10 gap-y-6 rounded-3xl p-5 sm:p-8 md:grid-cols-2">
          {knowledge.map((k) => (
            <div key={k.id} className="border-t border-line pt-4">
              <dt className="eyebrow !text-[10px]">{k.title}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-ink-dim">{k.text}</dd>
            </div>
          ))}
        </dl>
      </details>
    </section>
  );
};

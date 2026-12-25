import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Play, RotateCcw } from 'lucide-react';
import { enrich, SAMPLES } from '../lib/enrich';
import { revealOnTouch } from '../lib/effects';
import { isTouch } from '../lib/field';

gsap.registerPlugin(ScrollTrigger);

const STAGES = [
  { id: 'in', label: 'Inbound', sub: 'SMS · RCS · WhatsApp · email · Slack' },
  { id: 'llm', label: 'One structured call', sub: 'was 4 passes → now 1' },
  { id: 'v1', label: 'Schema layer 1', sub: 'types & shape' },
  { id: 'v2', label: 'Schema layer 2', sub: 'canonical vocab' },
  { id: 'out', label: 'Standard record', sub: 'intent · mood · entities · topics' },
];

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/** Colorizes a JSON string for the output panel. */
const JsonView = ({ text }) => {
  const parts = text.split(/("(?:\\.|[^"\\])*"\s*:?|-?\d+\.?\d*|true|false|null)/g);
  return (
    <code className="whitespace-pre-wrap break-words">
      {parts.map((p, i) => {
        if (!p) return null;
        let c = 'text-ink-dim';
        if (/^".*":$/.test(p.trim())) c = 'text-cyan';
        else if (/^"/.test(p)) c = 'text-acid';
        else if (/^-?\d/.test(p)) c = 'text-pink';
        else if (/true|false|null/.test(p)) c = 'text-violet';
        return <span key={i} className={c}>{p}</span>;
      })}
    </code>
  );
};

export const PipelineLab = () => {
  const root = useRef(null);
  const [text, setText] = useState(SAMPLES[0]);
  const [stage, setStage] = useState(-1);
  const [repair, setRepair] = useState(null); // { error, fixed }
  const [out, setOut] = useState('');
  const [busy, setBusy] = useState(false);
  const [ms, setMs] = useState(null);
  const runId = useRef(0);

  useEffect(() => {
    if (isTouch()) return revealOnTouch(root.current.querySelectorAll('.lab-in'));
    const ctx = gsap.context(() => {
      gsap.from('.lab-in', {
        y: 80, opacity: 0, duration: 1.2, ease: 'expo.out', stagger: 0.1,
        scrollTrigger: { trigger: root.current, start: 'top 70%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // On phones the output grows with its content, which moves every trigger below it.
  useEffect(() => { ScrollTrigger.refresh(true); }, [ms]);

  const run = useCallback(async () => {
    if (!text.trim()) return;
    const id = ++runId.current;
    const alive = () => id === runId.current;
    setBusy(true); setOut(''); setRepair(null); setMs(null);
    const t0 = performance.now();
    const { record, firstPassError } = enrich(text);

    for (let s = 0; s < STAGES.length; s++) {
      if (!alive()) return;
      setStage(s);
      await sleep(s === 1 ? 900 : 520);
      if (s === 3 && firstPassError) {
        setRepair({ error: firstPassError, fixed: false });
        await sleep(1100);
        if (!alive()) return;
        setRepair({ error: firstPassError, fixed: true });
        await sleep(500);
      }
    }
    // keep each entity on one line so the record reads like a log line, not a novel
    const json = JSON.stringify(record, null, 2).replace(/\{\s+"type": ("[^"]+"),\s+"value": ("[^"]*")\s+\}/g, '{ "type": $1, "value": $2 }')
      .replace(/"topics": \[([^\]]*)\]/, (_, inner) => `"topics": [${inner.replace(/\s+/g, ' ').trim()}]`);
    for (let i = 0; i <= json.length; i += 6) {
      if (!alive()) return;
      setOut(json.slice(0, i));
      await sleep(8);
    }
    setOut(json);
    setMs(Math.round(performance.now() - t0));
    setBusy(false);
  }, [text]);

  const reset = () => { runId.current++; setStage(-1); setOut(''); setRepair(null); setBusy(false); setMs(null); };

  return (
    <section ref={root} id="lab" data-shape="2" className="relative z-10 px-[var(--gutter)] py-24 md:py-[16vh]">
      <div className="mb-10 flex items-center gap-4">
        <span className="eyebrow">(02) Pipeline lab</span>
        <span className="h-px flex-1 bg-line" />
        <span className="eyebrow hidden sm:inline">interactive</span>
      </div>

      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lab-in lg:col-span-5">
          <h2 className="font-display text-[clamp(40px,5.5vw,84px)] font-extrabold leading-[0.92] tracking-[-0.035em]">
            Four LLM passes<br />
            became <span className="font-serif font-normal italic text-acid">one.</span>
          </h2>
          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ink-dim">
            Every inbound message on the platform I work on goes through an enrichment pipeline I designed: one structured-output call,
            two layers of schema validation, and a repair re-prompt that heals bad output before anyone sees it.
            Type a message and run a toy version of it right here.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {SAMPLES.map((s, i) => (
              <button key={i} onClick={() => { reset(); setText(s); }} className={`chip ${text === s ? '!text-acid !border-acid/50' : ''}`}>
                sample_{i + 1}
              </button>
            ))}
          </div>
        </div>

        <div className="lab-in glass relative overflow-hidden rounded-3xl lg:col-span-7">
          <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
            <div className="flex shrink-0 gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            </div>
            <span className="min-w-0 truncate font-mono text-[11px] text-ink-dim">enrichment.pipeline<span className="hidden sm:inline"> — toy build, runs in your browser</span></span>
            <span className="shrink-0 font-mono text-[11px] tabular-nums text-acid">{ms != null ? `${ms}ms` : ''}</span>
          </div>

          <div className="p-4 sm:p-7">
            <label htmlFor="lab-input" className="eyebrow !text-[10px]">inbound.message</label>
            <textarea
              id="lab-input"
              value={text}
              onChange={(e) => { setText(e.target.value); }}
              rows={3}
              maxLength={280}
              className="mt-2 min-h-[10.5rem] w-full resize-none max-sm:[field-sizing:content] sm:min-h-0 rounded-xl border border-line bg-black/40 p-3 font-mono text-base leading-relaxed text-ink sm:p-4 sm:text-[13px] focus:border-acid/50 focus:outline-none"
            />
            <div className="mt-3 flex items-center gap-3">
              <button
                onClick={run}
                disabled={busy}
                className="group inline-flex items-center gap-2 rounded-full bg-acid px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-widest text-black transition-transform hover:scale-[1.03] disabled:opacity-50"
                data-cursor="hover"
              >
                <Play className="h-3.5 w-3.5 fill-black" /> {busy ? 'Enriching…' : 'Run pipeline'}
              </button>
              {stage >= 0 && !busy && (
                <button onClick={reset} className="chip"><RotateCcw className="h-3 w-3" /> reset</button>
              )}
              <span className="ml-auto font-mono text-[10px] text-ink-faint">{text.length}/280</span>
            </div>

            {/* stage rail */}
            <ol className="relative mt-8 grid grid-cols-5 gap-1 sm:gap-2">
              <div className="absolute left-[10%] right-[10%] top-[11px] h-px bg-line" />
              <div
                className="absolute left-[10%] top-[11px] h-px bg-acid shadow-[0_0_12px_var(--acid)] transition-all duration-500"
                style={{ width: `${Math.max(0, stage) * 20}%` }}
              />
              {STAGES.map((s, i) => {
                const state = stage > i || (stage === i && !busy && out) ? 'done' : stage === i ? 'live' : 'idle';
                const isRepair = s.id === 'v2' && repair && stage === i;
                return (
                  <li key={s.id} className="relative flex flex-col items-center text-center">
                    <span
                      className={`relative z-10 flex h-[22px] w-[22px] items-center justify-center rounded-full border font-mono text-[9px] transition-all duration-300 ${
                        state === 'done' ? 'border-acid bg-acid text-black'
                          : state === 'live' ? (isRepair && !repair.fixed ? 'border-pink bg-pink/20 text-pink' : 'border-acid bg-acid/15 text-acid')
                          : 'border-white/20 bg-bg text-ink-faint'
                      }`}
                    >
                      {state === 'done' ? '✓' : i + 1}
                      {state === 'live' && <span className={`absolute inset-0 animate-ping rounded-full ${isRepair && !repair.fixed ? 'bg-pink/40' : 'bg-acid/30'}`} />}
                    </span>
                    <span className={`mt-2 text-[10px] font-semibold leading-tight sm:text-xs ${state === 'idle' ? 'text-ink-faint' : 'text-ink'}`}>{s.label}</span>
                    <span className="mt-0.5 hidden font-mono text-[9px] leading-tight text-ink-dim sm:block">{s.sub}</span>
                  </li>
                );
              })}
            </ol>

            {repair && (
              <div className={`mt-6 rounded-xl border px-4 py-3 font-mono text-[11px] transition-colors ${repair.fixed ? 'border-acid/30 bg-acid/5 text-acid' : 'border-pink/40 bg-pink/5 text-pink'}`}>
                {repair.fixed ? '↻ repair re-prompt → output re-validated ✓' : `✗ validation failed: ${repair.error}`}
              </div>
            )}

            <div data-lenis-prevent className="mt-6 min-h-[300px] no-scrollbar sm:h-[300px] sm:overflow-y-auto rounded-xl border border-line bg-black/50 p-3 font-mono text-[11px] leading-relaxed sm:p-4 sm:text-[12px]">
              {out ? <JsonView text={out} /> : (
                <span className="text-ink-faint">{busy ? 'awaiting structured output…' : '// the standardized record shows up here'}</span>
              )}
              {busy && out && <span className="caret" />}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

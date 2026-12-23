import { useEffect, useRef } from 'react';

// Small generative canvases, one per project. Each draws a metaphor for what the project does.
const scenes = {
  // Resume Runner: agents streaming toward job targets; targets flip to "applied"
  swarm(ctx, w, h, t, s) {
    if (!s.init) {
      s.init = true;
      s.jobs = Array.from({ length: 14 }, () => ({ x: w * (0.55 + Math.random() * 0.4), y: h * (0.1 + Math.random() * 0.8), done: 0 }));
      s.ag = Array.from({ length: 90 }, () => ({ x: Math.random() * w * 0.3, y: Math.random() * h, j: Math.floor(Math.random() * 14), v: 0.6 + Math.random() }));
    }
    ctx.fillStyle = 'rgba(5,5,7,0.18)'; ctx.fillRect(0, 0, w, h);
    s.jobs.forEach((j) => {
      j.done = Math.max(0, j.done - 0.004);
      ctx.strokeStyle = j.done > 0.05 ? `hsla(72,100%,62%,${0.4 + j.done})` : 'rgba(237,236,230,0.25)';
      ctx.lineWidth = 1;
      ctx.strokeRect(j.x - 9, j.y - 6, 18, 12);
      if (j.done > 0.05) { ctx.fillStyle = `hsla(72,100%,62%,${j.done * 0.5})`; ctx.fillRect(j.x - 9, j.y - 6, 18, 12); }
    });
    s.ag.forEach((a) => {
      const j = s.jobs[a.j];
      const dx = j.x - a.x, dy = j.y - a.y, d = Math.hypot(dx, dy);
      a.x += (dx / d) * a.v * 2 + Math.sin(t * 2 + a.y * 0.02) * 0.6;
      a.y += (dy / d) * a.v * 2 + Math.cos(t * 2 + a.x * 0.02) * 0.6;
      if (d < 8) { j.done = 1; a.x = Math.random() * w * 0.15; a.y = Math.random() * h; a.j = Math.floor(Math.random() * s.jobs.length); }
      ctx.fillStyle = `hsla(${s.hue},100%,65%,0.9)`;
      ctx.fillRect(a.x, a.y, 2, 2);
    });
  },
  // Instructo: a voice waveform
  wave(ctx, w, h, t, s) {
    ctx.clearRect(0, 0, w, h);
    const bars = 64, bw = w / bars;
    for (let i = 0; i < bars; i++) {
      const x = i / bars;
      const env = Math.sin(x * Math.PI);
      const a = (Math.sin(x * 12 + t * 3) * 0.5 + Math.sin(x * 27 - t * 5) * 0.3 + Math.sin(x * 5 + t * 1.3) * 0.4) * env;
      const bh = Math.abs(a) * h * 0.42 + 2;
      ctx.fillStyle = `hsla(${s.hue + x * 60},95%,${55 + env * 15}%,${0.35 + env * 0.6})`;
      ctx.fillRect(i * bw + bw * 0.25, h / 2 - bh, bw * 0.5, bh * 2);
    }
    ctx.strokeStyle = 'rgba(237,236,230,0.15)';
    ctx.beginPath(); ctx.moveTo(0, h / 2); ctx.lineTo(w, h / 2); ctx.stroke();
  },
  // Claude Workflow: gated stages with packets moving through
  graph(ctx, w, h, t, s) {
    ctx.clearRect(0, 0, w, h);
    const names = ['idea', 'design', 'implement', 'review', 'release'];
    const pts = names.map((n, i) => ({ x: w * (0.1 + i * 0.2), y: h * 0.5 + Math.sin(i * 1.7) * h * 0.18, n }));
    ctx.strokeStyle = 'rgba(237,236,230,0.18)'; ctx.lineWidth = 1;
    ctx.beginPath(); pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y))); ctx.stroke();
    // subagents orbiting the implement + review nodes
    [2, 3].forEach((k) => {
      for (let m = 0; m < 5; m++) {
        const a = t * (0.8 + m * 0.15) + m * 1.3;
        const r = 26 + m * 7;
        ctx.fillStyle = `hsla(${s.hue + m * 18},90%,70%,0.8)`;
        ctx.beginPath(); ctx.arc(pts[k].x + Math.cos(a) * r, pts[k].y + Math.sin(a) * r, 1.8, 0, 7); ctx.fill();
      }
    });
    for (let k = 0; k < 4; k++) {
      const u = ((t * 0.25 + k * 0.25) % 1) * (pts.length - 1);
      const i = Math.floor(u), f = u - i;
      const gate = f > 0.85; // packets pause at each gate for human approval
      const ff = gate ? 0.85 : f;
      const x = pts[i].x + (pts[i + 1].x - pts[i].x) * ff;
      const y = pts[i].y + (pts[i + 1].y - pts[i].y) * ff;
      ctx.fillStyle = gate ? '#d4ff3a' : `hsl(${s.hue},90%,72%)`;
      ctx.shadowColor = ctx.fillStyle; ctx.shadowBlur = 14;
      ctx.beginPath(); ctx.arc(x, y, 4, 0, 7); ctx.fill(); ctx.shadowBlur = 0;
    }
    ctx.font = '10px "JetBrains Mono Variable", monospace'; ctx.textAlign = 'center';
    pts.forEach((p) => {
      ctx.fillStyle = '#050507'; ctx.strokeStyle = 'rgba(237,236,230,0.5)';
      ctx.beginPath(); ctx.arc(p.x, p.y, 8, 0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(237,236,230,0.6)'; ctx.fillText(p.n, p.x, p.y + 24);
    });
  },
  // Reference Finder: radar sweep over a corpus; verified quotes lock in, fabricated ones get rejected
  rings(ctx, w, h, t, s) {
    if (!s.init) {
      s.init = true;
      s.docs = Array.from({ length: 70 }, () => ({ a: Math.random() * 7, r: 0.15 + Math.random() * 0.8, ok: Math.random() > 0.2, hit: 0 }));
    }
    ctx.fillStyle = 'rgba(5,5,7,0.22)'; ctx.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.44;
    ctx.strokeStyle = 'rgba(237,236,230,0.1)';
    for (let i = 1; i <= 4; i++) { ctx.beginPath(); ctx.arc(cx, cy, (R * i) / 4, 0, 7); ctx.stroke(); }
    const sweep = (t * 1.1) % (Math.PI * 2);
    const g = ctx.createConicGradient ? ctx.createConicGradient(sweep - 0.6, cx, cy) : null;
    if (g) {
      g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(0.09, `hsla(${s.hue},100%,65%,0.25)`); g.addColorStop(0.1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill();
    }
    s.docs.forEach((d) => {
      const diff = Math.abs(((sweep - d.a + 7 * Math.PI) % (2 * Math.PI)) - Math.PI);
      if (diff > Math.PI - 0.05) d.hit = 1;
      d.hit *= 0.985;
      const x = cx + Math.cos(d.a) * d.r * R, y = cy + Math.sin(d.a) * d.r * R;
      ctx.fillStyle = d.hit > 0.1 ? (d.ok ? `rgba(212,255,58,${d.hit})` : `rgba(255,106,213,${d.hit})`) : 'rgba(237,236,230,0.25)';
      if (!d.ok && d.hit > 0.1) {
        ctx.strokeStyle = ctx.fillStyle; ctx.beginPath(); ctx.moveTo(x - 4, y - 4); ctx.lineTo(x + 4, y + 4); ctx.moveTo(x + 4, y - 4); ctx.lineTo(x - 4, y + 4); ctx.stroke();
      } else { ctx.beginPath(); ctx.arc(x, y, d.hit > 0.1 ? 3 : 1.5, 0, 7); ctx.fill(); }
    });
  },
  // Highlight Extractor: a scan line sweeps video frames and boxes the action
  scan(ctx, w, h, t, s) {
    ctx.clearRect(0, 0, w, h);
    const cols = 5, rows = 3, pad = 8;
    const fw = (w - pad * (cols + 1)) / cols, fh = (h - pad * (rows + 1)) / rows;
    const scanX = ((t * 0.18) % 1) * w;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const x = pad + c * (fw + pad), y = pad + r * (fh + pad);
      const seed = r * 7 + c * 3;
      ctx.fillStyle = `hsla(${s.hue + seed * 9},30%,${10 + (seed % 4) * 2}%,1)`;
      ctx.fillRect(x, y, fw, fh);
      const isHl = (seed * 13) % 5 === 0;
      if (scanX > x) {
        const bx = x + fw * (0.2 + ((seed * 37) % 40) / 100), by = y + fh * (0.25 + ((seed * 17) % 30) / 100);
        ctx.strokeStyle = isHl ? '#d4ff3a' : 'rgba(237,236,230,0.35)';
        ctx.strokeRect(bx + Math.sin(t * 3 + seed) * 3, by, fw * 0.3, fh * 0.4);
        if (isHl) {
          ctx.fillStyle = '#d4ff3a'; ctx.font = '9px "JetBrains Mono Variable", monospace';
          ctx.fillText(`HIGHLIGHT ${(0.9 + (seed % 9) / 100).toFixed(2)}`, x + 6, y + 14);
        }
      }
    }
    ctx.fillStyle = `hsla(${s.hue},100%,60%,0.9)`; ctx.fillRect(scanX, 0, 2, h);
    ctx.fillStyle = `hsla(${s.hue},100%,60%,0.08)`; ctx.fillRect(scanX - 60, 0, 60, h);
  },
  // Conference Q&A: questions orbit a knowledge core and get answered
  orbit(ctx, w, h, t, s) {
    ctx.fillStyle = 'rgba(5,5,7,0.25)'; ctx.fillRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;
    const core = 18 + Math.sin(t * 2) * 3;
    const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, core * 3);
    grd.addColorStop(0, `hsla(${s.hue},100%,65%,0.9)`); grd.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(cx, cy, core * 3, 0, 7); ctx.fill();
    for (let i = 0; i < 26; i++) {
      const a = t * (0.3 + (i % 5) * 0.08) + i * 2.4;
      const rx = Math.min(w, h) * (0.2 + (i % 4) * 0.08), ry = rx * 0.55;
      const x = cx + Math.cos(a) * rx * 1.4, y = cy + Math.sin(a) * ry;
      const ask = Math.sin(t * 1.5 + i) > 0.85;
      if (ask) {
        ctx.strokeStyle = `hsla(${s.hue},100%,70%,0.6)`; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(cx, cy); ctx.stroke();
      }
      ctx.fillStyle = ask ? '#d4ff3a' : 'rgba(237,236,230,0.6)';
      ctx.beginPath(); ctx.arc(x, y, ask ? 3.5 : 2, 0, 7); ctx.fill();
    }
  },
};

export const ProjectVisual = ({ type, hue }) => {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const state = { hue };
    let raf = 0, running = false, w = 0, h = 0;
    const t0 = performance.now();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const size = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio, 2);
      w = r.width; h = r.height;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      state.init = false;
    };
    const frame = () => {
      if (!running) return;
      scenes[type](ctx, w, h, (performance.now() - t0) / 1000, state);
      if (!reduced) raf = requestAnimationFrame(frame);
    };
    size();
    const io = new IntersectionObserver(([e]) => {
      running = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (running) frame();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
    return () => { running = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); };
  }, [type, hue]);

  return <canvas ref={ref} className="h-full w-full" aria-hidden="true" />;
};

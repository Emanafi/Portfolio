import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/** Two counter-scrolling bands that skew with scroll velocity. */
export const Marquee = ({ items, outline = false }) => {
  const root = useRef(null);
  useEffect(() => {
    const skew = gsap.quickTo(root.current, 'skewY', { duration: 0.5, ease: 'power3' });
    const st = ScrollTrigger.create({
      trigger: root.current,
      start: 'top bottom',
      end: 'bottom top',
      onUpdate: (self) => skew(gsap.utils.clamp(-6, 6, self.getVelocity() / -300)),
    });
    return () => st.kill();
  }, []);

  const row = (reverse) => (
    <div className={`marquee-track ${reverse ? 'reverse' : ''}`}>
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
          {items.map((w) => (
            <span key={w + k} className="flex items-center">
              <span className={`px-6 font-display text-[clamp(44px,8vw,120px)] font-extrabold uppercase leading-none tracking-tight ${outline || reverse ? 'outline-text' : ''}`}>
                {w}
              </span>
              <span className="text-acid text-[clamp(24px,3vw,44px)]">✳</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  );

  return (
    <div ref={root} className="relative z-10 overflow-hidden border-y border-line bg-bg/70 py-6 backdrop-blur-[2px]">
      {row(false)}
      <div className="mt-2">{row(true)}</div>
    </div>
  );
};

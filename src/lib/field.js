// Shared, mutable state between the DOM world and the WebGL particle field.
// Components write to it; the render loop reads it every frame.
export const field = {
  target: 0, // which shape the particles morph toward (0..4)
  chaos: 0, // konami / easter-egg explosion amount
  pulseAt: -100, // time of the last click shockwave
  hue: 0, // global hue offset in radians (prism mode)
  ready: false,
  time: 0, // render-loop clock, so DOM code can trigger a pulse 'now'
};

export const SHAPES = { sphere: 0, galaxy: 1, helix: 2, wave: 3, knot: 4 };

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Keep in sync with the touch media query in styles/index.css.
export const isTouch = () =>
  typeof window !== 'undefined' && window.matchMedia('(hover: none), (pointer: coarse)').matches;

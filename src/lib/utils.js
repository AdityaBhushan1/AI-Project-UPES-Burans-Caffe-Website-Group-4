export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v)
export const lerp = (a, b, t) => a + (b - a) * t

export const prefersReduced = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isFinePointer = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(hover: hover) and (pointer: fine)').matches

export const rupees = (n) => `₹${n}`

/** Split a string into per-character spans for staggered hover. */
export const splitChars = (text) =>
  [...text].map((c, i) => ({ c: c === ' ' ? ' ' : c, d: i * 18 }))

import { useEffect, useRef, useState } from 'react'
import { prefersReduced } from '../lib/utils'

/** Adds .pre on mount and swaps to .in when the node enters view. */
export function useReveal(selector, deps = []) {
  useEffect(() => {
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      document.querySelectorAll('.rev').forEach((el) => el.classList.add('shown'))
      return
    }
    const nodes = Array.from(document.querySelectorAll(selector))
    nodes.forEach((el, i) => {
      if (el.dataset.revealed) return
      el.classList.add('pre')
      el.style.transitionDelay = `${(i % 5) * 55}ms`
    })
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.remove('pre')
          e.target.classList.add('in')
          e.target.dataset.revealed = '1'
          io.unobserve(e.target)
        })
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.06 }
    )
    nodes.forEach((el) => io.observe(el))

    const io2 = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.classList.add('shown')
          io2.unobserve(e.target)
        })
      },
      { threshold: 0.25 }
    )
    document.querySelectorAll('.rev').forEach((el) => io2.observe(el))

    return () => {
      io.disconnect()
      io2.disconnect()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}

/** Count a number up when the element enters view. */
export function useCountUp(to, { suffix = '', plain = false } = {}) {
  const ref = useRef(null)
  const [text, setText] = useState('0' + suffix)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      setText((plain ? String(to) : to.toLocaleString('en-IN')) + suffix)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          io.unobserve(e.target)
          const t0 = performance.now()
          const dur = 1250
          const step = (now) => {
            const p = Math.min((now - t0) / dur, 1)
            const v = Math.round(to * (1 - Math.pow(1 - p, 3)))
            setText((plain ? String(v) : v.toLocaleString('en-IN')) + suffix)
            if (p < 1) requestAnimationFrame(step)
          }
          requestAnimationFrame(step)
        })
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [to, suffix, plain])

  return [ref, text]
}

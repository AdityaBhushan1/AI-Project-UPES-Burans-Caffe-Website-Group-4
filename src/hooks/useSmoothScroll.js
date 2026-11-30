import { useEffect } from 'react'
import { clamp, lerp, isFinePointer, prefersReduced } from '../lib/utils'

/**
 * Lerped wheel scrolling that still drives the REAL scroll position,
 * so position:sticky, keyboard nav and touch all keep working.
 * Returns nothing — it installs itself and exposes window.__scrollToY.
 */
export function useSmoothScroll(enabled = true) {
  useEffect(() => {
    if (!enabled) return
    const reduce = prefersReduced()
    const smooth = isFinePointer() && !reduce

    let target = window.scrollY
    let eased = window.scrollY
    let driving = false
    let raf = 0

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

    const onWheel = (e) => {
      if (e.ctrlKey || e.metaKey) return
      if (document.documentElement.classList.contains('locked')) {
        e.preventDefault()
        return
      }
      if (e.target.closest && e.target.closest('[data-native-scroll]')) return
      e.preventDefault()
      const unit = e.deltaMode === 1 ? 18 : e.deltaMode === 2 ? window.innerHeight : 1
      target = clamp(target + e.deltaY * unit, 0, maxScroll())
      driving = true
    }

    const onScroll = () => {
      if (!driving) {
        target = window.scrollY
        eased = window.scrollY
      }
    }

    const frame = () => {
      if (smooth && driving) {
        eased = lerp(eased, target, 0.115)
        if (Math.abs(target - eased) < 0.4) {
          eased = target
          driving = false
        }
        window.scrollTo(0, eased)
      }
      raf = requestAnimationFrame(frame)
    }

    window.__scrollToY = (y) => {
      y = clamp(y, 0, maxScroll())
      if (smooth) {
        target = y
        driving = true
      } else {
        window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' })
      }
    }

    if (smooth) window.addEventListener('wheel', onWheel, { passive: false })
    window.addEventListener('scroll', onScroll, { passive: true })
    raf = requestAnimationFrame(frame)

    return () => {
      if (smooth) window.removeEventListener('wheel', onWheel)
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
      delete window.__scrollToY
    }
  }, [enabled])
}

export const scrollToId = (id) => {
  const el = document.querySelector(id)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY
  if (window.__scrollToY) window.__scrollToY(y)
  else window.scrollTo({ top: y, behavior: 'smooth' })
}

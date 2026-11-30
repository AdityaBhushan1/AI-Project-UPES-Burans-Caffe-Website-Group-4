import { useEffect, useRef, useState } from 'react'
import { prefersReduced } from '../lib/utils'
import '../styles/transition.css'

/**
 * Section-to-section curtain. As each major section crosses the middle of
 * the viewport it becomes "current", and a thin buransh-coloured curtain
 * sweeps up over the fold — a soft page-transition between chapters rather
 * than a hard cut. Respects reduced-motion (renders nothing).
 */
export default function SectionTransition({ ids }) {
  const [flash, setFlash] = useState(false)
  const [label, setLabel] = useState('')
  const current = useRef(-1)
  const timer = useRef(0)

  useEffect(() => {
    if (prefersReduced()) return
    let raf = 0
    const frame = () => {
      const mid = window.innerHeight * 0.5
      let now = current.current
      ids.forEach((id, i) => {
        const el = document.getElementById(id.id)
        if (!el) return
        const r = el.getBoundingClientRect()
        if (r.top <= mid && r.bottom >= mid) now = i
      })
      if (now !== current.current && now >= 0) {
        current.current = now
        setLabel(ids[now].label)
        setFlash(true)
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setFlash(false), 900)
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timer.current)
    }
  }, [ids])

  return (
    <div className={`xt${flash ? ' go' : ''}`} aria-hidden="true">
      <div className="xt-sheet" />
      <span className="xt-label">{label}</span>
    </div>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { clamp, lerp, prefersReduced } from '../lib/utils'

const MARKS = [
  ['top', 'Top'],
  ['menu', 'Board'],
  ['method', 'Buransh'],
  ['estates', 'Hills'],
  ['ethos', 'Ethos'],
  ['room', 'Room'],
  ['faq', 'Q&A'],
  ['visit', 'Visit'],
]

export default function ScrollRail({ onActive }) {
  const railRef = useRef(null)
  const [prog, setProg] = useState(0)
  const [pct, setPct] = useState(0)
  const [active, setActive] = useState(0)
  const eased = useRef(0)

  const [positions, setPositions] = useState(() => MARKS.map(() => 0))

  const maxScroll = () =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

  const place = useMemo(
    () => () => {
      const max = maxScroll() || 1
      setPositions(
        MARKS.map(([id]) => {
          const el = document.getElementById(id)
          if (!el) return 0
          return clamp((el.getBoundingClientRect().top + window.scrollY) / max, 0, 1) * 100
        })
      )
    },
    []
  )

  useEffect(() => {
    const reduce = prefersReduced()
    let raf = 0
    place()
    const onResize = () => place()
    window.addEventListener('resize', onResize, { passive: true })
    window.addEventListener('load', onResize)

    const frame = () => {
      const max = maxScroll() || 1
      const p = clamp(window.scrollY / max, 0, 1)
      eased.current = reduce ? p : lerp(eased.current, p, 0.14)
      setProg(eased.current)
      setPct(Math.round(p * 100))

      let act = 0
      MARKS.forEach(([id], i) => {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.42) act = i
      })
      setActive(act)
      onActive?.(MARKS[act][0])

      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('load', onResize)
    }
  }, [place, onActive])

  return (
    <div
      className={`rail${prog > 0.02 ? ' up' : ''}`}
      ref={railRef}
      role="presentation"
      onClick={(e) => {
        const r = railRef.current.getBoundingClientRect()
        const y = clamp((e.clientY - r.top) / r.height, 0, 1) * maxScroll()
        window.__scrollToY ? window.__scrollToY(y) : window.scrollTo({ top: y })
      }}
    >
      <div className="rail-line" />
      <div className="rail-fill" style={{ height: `${prog * 100}%` }} />
      {MARKS.map(([id, label], i) => (
        <span
          key={id}
          className={`rail-tick${i === active ? ' on' : ''}`}
          style={{ insetBlockStart: `${positions[i]}%` }}
        />
      ))}
      {MARKS.map(([id, label], i) => (
        <span
          key={`l-${id}`}
          className={`rail-lab${i === active ? ' on' : ''}`}
          style={{ insetBlockStart: `${positions[i]}%` }}
        >
          {label}
        </span>
      ))}
      <span className="rail-bean" style={{ insetBlockStart: `${prog * 100}%` }} />
      <span className="rail-pct mono" style={{ insetBlockStart: `${prog * 100}%` }}>
        {pct}%
      </span>
    </div>
  )
}

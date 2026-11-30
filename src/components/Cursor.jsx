import { useEffect, useRef } from 'react'
import { lerp, isFinePointer, prefersReduced } from '../lib/utils'
import '../styles/cursor.css'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  const label = useRef(null)

  useEffect(() => {
    if (!isFinePointer() || prefersReduced()) return
    const html = document.documentElement
    html.classList.add('hascursor')

    const p = { x: innerWidth / 2, y: innerHeight / 2, rx: innerWidth / 2, ry: innerHeight / 2 }
    let raf = 0

    const onMove = (e) => {
      p.x = e.clientX
      p.y = e.clientY
      if (dot.current) dot.current.style.transform = `translate(${e.clientX}px,${e.clientY}px)`
    }
    const onOver = (e) => {
      const t = e.target.closest('[data-cursor],a,button,summary')
      if (!ring.current || !label.current) return
      if (!t) {
        ring.current.classList.remove('big')
        label.current.textContent = ''
        return
      }
      label.current.textContent =
        t.dataset.cursor ||
        (t.tagName === 'SUMMARY' ? 'open' : t.tagName === 'BUTTON' ? 'go' : 'open')
      ring.current.classList.add('big')
    }
    const onOut = (e) => {
      if (e.relatedTarget || !ring.current) return
      ring.current.classList.remove('big')
      if (label.current) label.current.textContent = ''
    }
    const frame = () => {
      p.rx = lerp(p.rx, p.x, 0.16)
      p.ry = lerp(p.ry, p.y, 0.16)
      if (ring.current)
        ring.current.style.transform = `translate(${p.rx.toFixed(2)}px,${p.ry.toFixed(2)}px)`
      raf = requestAnimationFrame(frame)
    }

    addEventListener('pointermove', onMove, { passive: true })
    addEventListener('pointerover', onOver, { passive: true })
    addEventListener('pointerout', onOut, { passive: true })
    raf = requestAnimationFrame(frame)

    return () => {
      html.classList.remove('hascursor')
      removeEventListener('pointermove', onMove)
      removeEventListener('pointerover', onOver)
      removeEventListener('pointerout', onOut)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      <div className="cur" ref={dot} />
      <div className="cur-ring" ref={ring}>
        <span ref={label} />
      </div>
    </>
  )
}
